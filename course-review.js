/* Credit projections for the review cards. The caller supplies the planner's
 * counted and degree-eligible entries so the two views use the same rules. */
const PlannerCourseReview = (() => {
  "use strict";

  const shortfall = (required, planned) => Math.max(0, required - planned);
  const categoryKey = name => `category:${name}`;
  const groupKey = name => `group:${name}`;

  function requirementTree(categories, groups) {
    const roots = categories.map(c => ({ key: c.key, req: c.req || 0, members: [c.key] }));
    // Built-in groups are disjoint or nested. Combine identical member sets for
    // allocation, while still reporting each declared group separately.
    for (const group of [...groups].sort((a, b) => a.members.length - b.members.length)) {
      const members = [...new Set(group.members)];
      const children = roots.filter(node => node.members.some(key => members.includes(key)));
      if (children.some(node => node.members.some(key => !members.includes(key))) ||
          children.reduce((n, node) => n + node.members.length, 0) !== members.length) return null;
      for (const node of children) roots.splice(roots.indexOf(node), 1);
      roots.push({ req: group.req, members, children });
    }
    return roots;
  }

  function reserveCredits(node, credits, remainderCategories) {
    if (!node.children) {
      const surplus = Math.max(0, credits.get(node.key) - node.req);
      const eligible = remainderCategories.has(node.key);
      return { required: node.req, eligible: eligible ? surplus : 0, restricted: eligible ? 0 : surplus };
    }
    let required = 0, eligible = 0, restricted = 0;
    for (const child of node.children) {
      const part = reserveCredits(child, credits, remainderCategories);
      required += part.required;
      eligible += part.eligible;
      restricted += part.restricted;
    }
    // Individual minima, including credits still missing there, also satisfy
    // their parent group. Reserve only the parent minimum beyond those minima.
    const extra = shortfall(node.req, required);
    eligible = shortfall(eligible, shortfall(extra, restricted));
    restricted = shortfall(restricted, extra);
    return { required: required + extra, eligible, restricted };
  }

  function analyze(programme, planned) {
    const categories = programme.categories.filter(c => c.key !== "(not counted)");
    const groups = programme.groups || [];
    const totals = new Map(categories.map(c => [c.key, 0]));
    const counts = new Map();
    for (const e of planned) {
      totals.set(e.category, (totals.get(e.category) || 0) + e.ects);
      counts.set(e.category, (counts.get(e.category) || 0) + 1);
    }
    const total = planned.reduce((sum, e) => sum + e.ects, 0);
    const remainder = programme.remainder;
    const roots = remainder ? requirementTree(categories, groups) : [];
    const allowed = new Set(remainder?.allowedCategories);
    const oneCourse = new Set((programme.rules?.atMostOne || []).map(rule => rule.category));

    function snapshot(category, change = 0) {
      const used = new Map(totals);
      if (category !== undefined) used.set(category, used.get(category) + change);
      const gaps = categories.filter(c => c.req > 0).map(c => ({
        key: categoryKey(c.key), label: c.key, kind: "category", missing: shortfall(c.req, used.get(c.key)),
      }));
      for (const group of groups) {
        const amount = group.members.reduce((sum, key) => sum + (used.get(key) || 0), 0);
        gaps.push({ key: groupKey(group.key), label: group.key, kind: "group", missing: shortfall(group.req, amount) });
      }
      if (remainder && roots) {
        const available = roots.reduce((sum, node) => sum + reserveCredits(node, used, allowed).eligible, 0);
        gaps.push({ key: "remainder", label: "Remaining eligible credits", kind: "remainder",
          missing: shortfall(remainder.credits, available) });
      }
      gaps.push({ key: "total", label: "Degree total", kind: "total", missing: shortfall(programme.totalRequired, total + change) });
      return gaps;
    }

    const gaps = snapshot();
    const before = new Map(gaps.map(gap => [gap.key, gap]));
    function additions(course, eligible, focus) {
      if (!Number.isFinite(course.ects) || course.ects <= 0 ||
          (programme.maxAccreditable && total + course.ects > programme.maxAccreditable)) return [];
      return eligible.flatMap(category => {
        const rule = categories.find(c => c.key === category);
        if (!rule || category === programme.finalProject?.category ||
            (Number.isFinite(rule.max) && totals.get(category) + course.ects > rule.max) ||
            (oneCourse.has(category) && counts.get(category))) return [];
        const impact = snapshot(category, course.ects).flatMap(gap => {
          const from = before.get(gap.key).missing;
          return from > gap.missing ? [{ ...gap, from, gain: from - gap.missing }] : [];
        });
        const eligibleImpact = impact.filter(gap => !remainder || gap.kind !== "total");
        const focused = eligibleImpact.some(gap => gap.key === focus) ||
          (focus === "total" && eligibleImpact.length > 0 && impact.some(gap => gap.key === "total"));
        return [{ category, impact: eligibleImpact, focused, rank: [
          focused ? 1 : 0,
          ...["category", "group", "remainder", "total"].map(kind => Math.max(0,
            ...eligibleImpact.filter(gap => gap.kind === kind).map(gap => gap.gain))),
          -Math.max(0, course.ects - Math.max(0, ...eligibleImpact.map(gap => gap.gain))),
        ] }];
      }).sort(compareRank);
    }

    function removal(entry, grade) {
      const statusPriority = { Open: 4, Waitlist: 3, Fixed: 2, Registered: 1 };
      if (!roots || !Object.hasOwn(statusPriority, entry.status) || grade != null ||
          total <= programme.totalRequired || !(entry.ects > 0) || entry.course.mandatory ||
          entry.category === programme.finalProject?.category) return null;
      const category = categories.find(c => c.key === entry.category);
      const categoryTotal = totals.get(entry.category);
      if (!category || categoryTotal <= (category.req || 0)) return null;
      const reduced = entry.status === "Waitlist" ? 0 : entry.ects;
      const after = snapshot(entry.category, -reduced);
      if (after.some(gap => gap.missing > before.get(gap.key).missing)) return null;
      const final = programme.finalProject;
      if (final && reduced) {
        const beforeFinal = total - (totals.get(final.category) || 0);
        const threshold = programme.totalRequired - final.credits - (final.maxMissingAtStart || 0);
        if (beforeFinal - reduced < threshold) return null;
      }
      const overCap = Number.isFinite(category.max) && categoryTotal > category.max;
      return { entry, reduced, total, categoryTotal,
        rank: [statusPriority[entry.status], overCap ? 1 : 0, reduced] };
    }

    return { gaps, additions, removal, uncertainRemainder: !roots };
  }

  function compareRank(a, b) {
    for (const [i, value] of a.rank.entries()) {
      if (value !== b.rank[i]) return b.rank[i] - value;
    }
    return 0;
  }

  return { analyze, compareRank, categoryKey, groupKey };
})();
