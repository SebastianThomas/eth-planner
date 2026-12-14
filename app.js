/* Study planner - generic engine.
 *
 * Holds no programme data and no personal data. Programmes come from
 * programmes/*.js (or an uploaded JSON); everything about you lives in your
 * own plan, kept in localStorage and exported by you.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "study-planner.v1";
  const SCHEMA = 2;

  // Three-way accounting.
  //   earned      credits actually awarded - status Completed
  //   provisional committed but not yet graded - Registered and Fixed
  //   outstanding still to arrange - Open
  // Considering, Waitlist, Dropped and Not taken count for nothing.
  const EARNED = ["Completed"];
  const PROVISIONAL = ["Registered", "Fixed"];
  const OUTSTANDING = ["Open"];
  const SETTLED = EARNED.concat(PROVISIONAL);
  const COUNTED = SETTLED.concat(OUTSTANDING);
  const TIER = { done: EARNED, fixed: SETTLED, live: COUNTED };

  // Grades: ETH scale, 1.0-6.0 in quarter steps, 4.0 passes.
  const GRADE_MIN = 1, GRADE_MAX = 6, GRADE_STEP = 0.25;
  const STATUSES = ["Completed", "Registered", "Fixed", "Open", "Considering", "Waitlist", "Dropped", "Not taken"];
  // Shown in the plan table by default. Considering and Waitlist are visible but
  // contribute no credits - they are things you are weighing, not commitments.
  const SHOWN = ["Completed", "Registered", "Fixed", "Open", "Considering", "Waitlist"];
  const TIER_OF = { Completed: "done", Registered: "fixed", Fixed: "fixed", Open: "open",
                    Considering: "considering", Waitlist: "considering" };
  const UNDECIDED = "(undecided)";
  const DEFAULT_SEMESTERS = ["HS26", "FS27", "HS27", "FS28"];

  /* Which semester are we in right now?
   * ETH: the autumn semester (HS) runs Sept-Dec with its exam session in Jan, so January
   * still belongs to the PREVIOUS calendar year's HS. Feb-Jul is the spring semester (FS).
   * August is treated as the start of the new HS.                                      */
  function semesterForDate(d) {
    const y = d.getFullYear(), m = d.getMonth() + 1;      // 1-12
    if (m === 1) return "HS" + String((y - 1) % 100).padStart(2, "0");
    if (m >= 8)  return "HS" + String(y % 100).padStart(2, "0");
    return "FS" + String(y % 100).padStart(2, "0");
  }

  /* An override for "which semester is it", for looking ahead. Deliberately session-only:
   * it lives in memory, never in localStorage and never in the downloaded JSON, so it
   * cannot freeze a date into a saved plan. A reload returns to following the clock. */
  let semesterLens = null;

  /** What the clock says, clamped to the semesters the user actually plans. */
  function currentSemesterAuto() {
    const list = state.profile.semesters;
    const today = semesterForDate(new Date());
    if (list.includes(today)) return today;
    return list[0] || UNDECIDED;
  }

  /** The semester the user is in. A set lens wins, otherwise the clock decides. */
  function currentSemester() {
    const list = state.profile.semesters;
    if (semesterLens && list.includes(semesterLens)) return semesterLens;
    return currentSemesterAuto();
  }

  /** Position of a semester in the user's ordered list; -1 if unknown/undecided. */
  function semIndex(sem) { return state.profile.semesters.indexOf(sem); }

  /** Is this entry in a semester later than the current one? */
  function isLater(e) {
    const cur = semIndex(currentSemester()), own = semIndex(e.semester);
    return cur >= 0 && own >= 0 && own > cur;
  }

  /* ------------------------------------------------------------ state */

  let programmes = (window.PLANNER_PROGRAMMES || []).slice();
  let prog = null;                 // active programme definition
  let state = null;                // { programmeId, workspaces: { [programmeId]: { profile, preferences, plan } } }
  let showInactive = false;

  function blankWorkspace() {
    return {
      profile: { name: "", studentId: "", major: "", minor: "", semesters: DEFAULT_SEMESTERS.slice() },
      preferences: { maxEctsPerSemester: null, maxOralsPerSemester: null },
      plan: {},
      acknowledgedWarnings: [],
      reviewSkips: [],
    };
  }

  function attachWorkspaceAccessors(s) {
    for (const key of ["profile", "preferences", "plan", "acknowledgedWarnings", "reviewSkips"]) {
      Object.defineProperty(s, key, { configurable: true,
        get() { return s.workspaces[s.programmeId][key]; },
        set(value) { s.workspaces[s.programmeId][key] = value; } });
    }
    return s;
  }

  function blankState() {
    const programmeId = programmes.length ? programmes[0].id : null;
    return attachWorkspaceAccessors({
      schema: SCHEMA,
      programmeId,
      workspaces: programmeId ? { [programmeId]: blankWorkspace() } : {},
      customProgrammes: [],
    });
  }

  function load() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (raw) {
      try {
        const p = JSON.parse(raw);
        if (p && typeof p === "object") { state = normaliseState(p); return; }
      } catch (e) { console.warn("stored plan unreadable", e); }
    }
    state = blankState();
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function normaliseState(p) {
    const s = blankState();
    s.programmeId = p.programmeId || s.programmeId;
    s.workspaces = (p.workspaces && typeof p.workspaces === "object") ? p.workspaces : {};
    // Schema 1 migration: preserve the old single plan under its active programme.
    if (!p.workspaces && s.programmeId) s.workspaces[s.programmeId] = {
      profile: p.profile || {}, preferences: p.preferences || {},
      plan: (p.plan && typeof p.plan === "object") ? p.plan : {},
    };
    s.customProgrammes = Array.isArray(p.customProgrammes) ? p.customProgrammes : [];
    for (const def of s.customProgrammes) registerCustom(def);
    for (const id of Object.keys(s.workspaces)) {
      const raw = s.workspaces[id] || {}, clean = blankWorkspace();
      const def = programmes.find(p => p.id === id);
      Object.assign(clean.profile, raw.profile || {});
      if (!Array.isArray(clean.profile.semesters) || !clean.profile.semesters.length) clean.profile.semesters = DEFAULT_SEMESTERS.slice();
      // The "current semester" lens is a view setting, not part of the plan, so it is
      // never saved. A stored value would go stale in silence: a plan written in HS26
      // would still claim HS26 next spring. Drop it if an older file carries one.
      delete clean.profile.currentSemester;
      Object.assign(clean.preferences, raw.preferences || {});
      clean.plan = (raw.plan && typeof raw.plan === "object") ? raw.plan : {};
      if (Array.isArray(raw.acknowledgedWarnings)) {
        clean.acknowledgedWarnings = [...new Set(raw.acknowledgedWarnings.filter(key => typeof key === "string"))];
      }
      if (Array.isArray(raw.reviewSkips)) {
        clean.reviewSkips = [...new Set(raw.reviewSkips.filter(key => typeof key === "string"))];
      }
      // Keep progress when a catalogue replaces a placeholder with an official course code.
      for (const [oldId, newId] of Object.entries(def?.courseAliases || {})) {
        for (const [from, to] of [[oldId, newId], [retakeId(oldId), retakeId(newId)]]) {
          if (!Object.hasOwn(clean.plan, from)) continue;
          if (!Object.hasOwn(clean.plan, to)) clean.plan[to] = clean.plan[from];
          delete clean.plan[from];
        }
      }
      const minorAliases = def?.minorAliases || {};
      if (Object.hasOwn(minorAliases, clean.profile.minor)) {
        clean.profile.minor = minorAliases[clean.profile.minor];
      }
      s.workspaces[id] = clean;
    }
    return attachWorkspaceAccessors(s);
  }

  function registerCustom(def) {
    if (!def || !def.id) return;
    const i = programmes.findIndex(x => x.id === def.id);
    if (i >= 0) programmes[i] = def; else programmes.push(def);
  }

  function activate() {
    prog = programmes.find(p => p.id === state.programmeId) || programmes[0] || null;
    if (prog) {
      state.programmeId = prog.id;
      if (!state.workspaces[prog.id]) state.workspaces[prog.id] = blankWorkspace();
    }
  }

  /* ------------------------------------------------------------ helpers */

  // Courses already in the plan but not on the active programme's own catalogue: a
  // cross-programme addition (see addForeignCourse). Backfilled from whichever other
  // programme they came from, so the plan table keeps rendering them across reloads.
  const NOT_COUNTED = "(not counted)";
  const RETAKE_SUFFIX = "::retake";
  const retakeId = id => id + RETAKE_SUFFIX;

  function byId() {
    const own = (prog ? prog.catalogue : []).map(c => [c.id, c]);
    const ownIds = new Set(own.map(([id]) => id));
    const planIds = Object.keys((state && state.plan) || {});
    const foreign = [];
    for (const id of planIds) {
      if (ownIds.has(id) || id.endsWith(RETAKE_SUFFIX)) continue;
      for (const p of programmes) {
        if (p === prog) continue;
        const c = (p.catalogue || []).find(x => x.id === id);
        if (c) {
          foreign.push([id, Object.assign({}, c, {
            foreignFrom: p.name,
            counts: (prog && (prog.categories || []).some(x => x.key === NOT_COUNTED)) ? [{ cat: NOT_COUNTED }] : [],
          })]);
          break;
        }
      }
    }
    const courses = Object.fromEntries(own.concat(foreign));
    for (const id of Object.keys(courses)) {
      if (Object.hasOwn(state.plan, retakeId(id)) && failedAttempt(id, courses[id])) {
        courses[retakeId(id)] = courses[id];
      }
    }
    return courses;
  }
  let CAT = {};

  const FUZZY_MIN_LEN = 2;
  const ALNUM = /[a-z0-9]/;
  function normFuzzy(s) { return (s || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function isWordStart(t, i) { return i === 0 || !ALNUM.test(t[i - 1]); }
  /** Full-text substring match anywhere, or - failing that - an abbreviation match where
   *  each matched title character must either continue the previous match contiguously or
   *  start a new word. This is what makes "ASL" find "Advanced Systems Lab" and "NetSec"
   *  find "Network Security" without every short query matching almost everything (a plain
   *  in-order subsequence match is too loose: "ASL" is also a subsequence of "Algorithms Lab"). */
  function fuzzyMatch(query, text) {
    const q = normFuzzy(query);
    if (!q) return true;
    if (normFuzzy(text).includes(q)) return true;
    if (q.length < FUZZY_MIN_LEN) return false;
    const t = (text || "").toLowerCase();
    let qi = 0, lastTi = -1;
    for (let ti = 0; ti < t.length && qi < q.length; ti++) {
      if (t[ti] !== q[qi] || !ALNUM.test(t[ti])) continue;
      if (ti !== lastTi + 1 && !isWordStart(t, ti)) continue;
      qi++; lastTi = ti;
    }
    return qi === q.length;
  }
  function courseMatches(c, q) { return fuzzyMatch(q, c.title) || fuzzyMatch(q, c.id); }

  // Below this many own-programme matches, and only while actively searching, also
  // offer matches from OTHER programmes' catalogues - useful for cross-registering a
  // course your own programme doesn't list, which ETH generally allows only with the
  // studies administration office's sign-off.
  const FEW_RESULTS = 5;
  const FOREIGN_WARNING = "Not on this programme's own course list — found on another programme's "
    + "catalogue instead. Counting it towards your degree normally needs prior approval from your "
    + "studies administration office.";

  function semesters() { return state.profile.semesters.concat([UNDECIDED]); }

  function categoryList() { return prog ? prog.categories : []; }

  /** Categories this course may count in, given the chosen major/minor. */
  function eligibleCats(course) {
    const { major, minor } = state.profile;
    const out = [];
    for (const c of course.counts || []) {
      if (c.major && c.major !== major) continue;
      if (c.minor && c.minor !== minor) continue;
      if (!out.includes(c.cat)) out.push(c.cat);
    }
    return out;
  }

  function isEligible(course) { return eligibleCats(course).length > 0; }

  function ensureMandatory() {
    if (!prog) return;
    for (const c of prog.catalogue.filter(x => x.mandatory && isEligible(x))) {
      const category = eligibleCats(c)[0];
      const guess = c.sem === "HS" ? state.profile.semesters.find(s => /^HS/i.test(s))
                  : c.sem === "FS" ? state.profile.semesters.find(s => /^FS/i.test(s)) : null;
      if (!state.plan[c.id]) state.plan[c.id] = { status: "Open", category, semester: guess || UNDECIDED };
      state.plan[c.id].category = category;
      if (["Considering", "Waitlist"].includes(state.plan[c.id].status)) state.plan[c.id].status = "Open";
    }
  }

  function ectsOf(id) {
    const e = state.plan[id] && state.plan[id].ects;
    if (typeof e === "number") return e;
    return CAT[id] ? CAT[id].ects : 0;
  }

  function entries(statuses) {
    return Object.keys(state.plan)
      .filter(id => CAT[id] && statuses.includes(state.plan[id].status) && !failedAttempt(id))
      .map(id => ({ id, ...state.plan[id], course: CAT[id], ects: ectsOf(id) }));
  }

  function countsTowardDegree(e) {
    return e.category !== NOT_COUNTED && eligibleCats(e.course).includes(e.category);
  }

  function sumBy(statuses, cat) {
    return entries(statuses).filter(e => e.category === cat && countsTowardDegree(e)).reduce((a, e) => a + e.ects, 0);
  }

  /** Provisional credits in a category, split by time against the current semester. */
  function provLater(cat) {
    return entries(PROVISIONAL).filter(e => e.category === cat && countsTowardDegree(e) && isLater(e))
      .reduce((a, e) => a + e.ects, 0);
  }
  function provNow(cat) { return sumBy(PROVISIONAL, cat) - provLater(cat); }

  function groupSum(statuses, g) {
    return g.members.reduce((a, m) => a + sumBy(statuses, m), 0);
  }

  function totals({ includeWorkload = false } = {}) {
    const inScope = sts => entries(sts).filter(e => includeWorkload || countsTowardDegree(e));
    const sum = sts => inScope(sts).reduce((a, e) => a + e.ects, 0);
    const t = {
      earned: sum(EARNED), provisional: sum(PROVISIONAL), outstanding: sum(OUTSTANDING),
    };
    // "This semester" vs "Later" is a question about TIME, not status: a course registered
    // for next spring is provisional but it is not this semester's workload.
    const prov = inScope(PROVISIONAL);
    t.later = prov.filter(isLater).reduce((a, e) => a + e.ects, 0);
    t.now = t.provisional - t.later;
    t.settled = t.earned + t.provisional;
    t.live = t.settled + t.outstanding;
    // kept for the older call sites
    t.done = t.earned; t.fixed = t.settled; t.open = t.outstanding; t.registeredFixed = t.provisional;
    const fpCat = prog && prog.finalProject ? prog.finalProject.category : null;
    t.beforeFinal = inScope(COUNTED).filter(e => e.category !== fpCat).reduce((a, e) => a + e.ects, 0);
    t.beforeFinalEarned = inScope(EARNED).filter(e => e.category !== fpCat).reduce((a, e) => a + e.ects, 0);
    return t;
  }

  /* ------------------------------------------------------------ grades */

  function gradeOf(id) {
    const g = state.plan[id] && state.plan[id].grade;
    return typeof g === "number" && Number.isFinite(g) ? g : null;
  }

  function failedAttempt(id, course = CAT[id]) {
    const grade = gradeOf(id);
    const inBlock = !course.individualAssessment &&
      prog.examBlockCategories?.includes(course.counts?.[0]?.cat);
    // Block results are recorded via the course status after the block is assessed.
    return grade !== null && grade < 4 && !course.passFail && !inBlock;
  }

  /** Categories the final grade averages over. null = every category. */
  function gradeScope() {
    const g = prog && prog.gradeAverage;
    return g && Array.isArray(g.categories) && g.categories.length ? g.categories : null;
  }

  /** Credit-weighted average, the way the regulations compute the final grade. */
  function gpa(filter) {
    let num = 0, den = 0, counted = 0;
    const ungradedIds = [];
    const scope = gradeScope();
    for (const e of entries(COUNTED)) {
      if (!countsTowardDegree(e)) continue;
      if (filter && !filter(e)) continue;
      if (scope && !scope.includes(e.category)) continue;   // outside the graded categories
      if (e.course.passFail) continue;          // pass/fail never enters an average
      const g = gradeOf(e.id);
      if (g === null) { if (EARNED.includes(e.status)) ungradedIds.push(e.id); continue; }
      num += g * e.ects; den += e.ects; counted++;
    }
    return { value: den ? num / den : null, credits: den, courses: counted, ungraded: ungradedIds.length, ungradedIds };
  }

  function fmtGrade(v) { return v === null ? "\u2013" : v.toFixed(2); }

  function beforeFinalRequired() {
    if (!prog || !prog.finalProject) return null;
    return prog.totalRequired - prog.finalProject.credits;
  }

  function pref(key) {
    const v = state.preferences[key];
    if (typeof v === "number" && Number.isFinite(v)) return v;
    return prog && prog.rules ? prog.rules[key] : null;
  }

  const $ = s => document.querySelector(s);
  const uniq = (v, i, a) => a.indexOf(v) === i;
  function esc(s) {
    return String(s).replace(/[&<>"']/g, m =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function catalogueLink(course) {
    const term = /^\d{4}[SW]$/.test(course.vvzSem) ? course.vvzSem : (course.sem === "FS" ? "2026S" : "2026W");
    return /^\d+$/.test(course.vvz)
      ? `<a href="https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=${course.vvz}&semkez=${term}&lang=en" target="_blank" rel="noopener">VVZ</a>`
      : "";
  }

  /* ------------------------------------------------------------ alerts */

  function buildAlerts() {
    const out = [];
    if (!prog) return [{ level: "bad", title: "No programme", text: "No programme definition is loaded." }];
    const t = totals();
    // Use the facts behind a warning as its key so an acknowledgement only covers
    // the condition the user saw. Sorting course IDs keeps plan order irrelevant.
    const warn = (key, title, text) => out.push({ key: JSON.stringify(key), level: "warn", title, text });
    const ids = courses => courses.map(e => e.id).sort();

    for (const c of categoryList()) {
      if (c.key === "(not counted)") continue;
      const fixed = sumBy(TIER.fixed, c.key), live = sumBy(TIER.live, c.key);
      if (c.req && live < c.req) {
        out.push({ level: "bad", title: c.key, text: `${live} of ${c.req} ECTS even counting open items. Short by ${c.req - live}.` });
      } else if (c.req && fixed < c.req) {
        warn(["category", c.key, c.req, fixed, live], c.key,
             `${fixed} of ${c.req} settled; reaches ${live} once the open items land.`);
      }
      if (Number.isFinite(c.max) && live > c.max) {
        out.push({ level: "bad", title: c.key, text: `${live} ECTS assigned but at most ${c.max} may be accredited.` });
      }
    }

    for (const g of prog.groups || []) {
      const live = groupSum(TIER.live, g), fixed = groupSum(TIER.fixed, g);
      if (live < g.req) out.push({ level: "bad", title: g.key, text: `${live} of ${g.req} ECTS, even counting open items.` });
      else if (fixed < g.req) warn(["group", g.key, g.req, fixed, live], g.key,
                                  `${fixed} of ${g.req} settled; reaches ${live} with the open items.`);
    }

    if (t.live < prog.totalRequired) {
      out.push({ level: "bad", title: "Total credits", text: `${t.live} of ${prog.totalRequired}. Short by ${prog.totalRequired - t.live}.` });
    } else if (prog.maxAccreditable && t.live > prog.maxAccreditable) {
      out.push({ level: "bad", title: "Accreditation ceiling", text: `${t.live} assigned but at most ${prog.maxAccreditable} may be accredited.` });
    }

    const need = beforeFinalRequired();
    if (need !== null && t.beforeFinal < need) {
      const gap = need - t.beforeFinal;
      const allow = prog.finalProject.maxMissingAtStart || 0;
      const title = `Before the ${prog.finalProject.category.toLowerCase()}`;
      const progress = `${t.beforeFinal} of ${need} ECTS outside it. `;
      if (gap > allow) {
        out.push({ level: "bad", title,
          text: progress + `${gap} missing - more than the ${allow} the regulations allow at registration.` });
      } else {
        warn(["final-project", prog.finalProject.category, need, allow, gap, prog.totalRequired], title,
             progress + `${gap} missing, inside the ${allow}-ECTS allowance, but you still need ${prog.totalRequired} to graduate.`);
      }
    }

    for (const r of (prog.rules && prog.rules.atMostOne) || []) {
      const n = entries(TIER.live).filter(e => e.category === r.category && countsTowardDegree(e)).length;
      if (n > 1) out.push({ level: "bad", title: r.category, text: `${n} assigned. ${r.note || "Only one may be accredited."}` });
    }

    const maxE = pref("maxEctsPerSemester"), maxO = pref("maxOralsPerSemester");
    for (const s of state.profile.semesters) {
      const inS = entries(TIER.live).filter(e => e.semester === s);
      const load = inS.reduce((a, e) => a + e.ects, 0);
      const orals = inS.filter(e => e.course.exam === "oral").length;
      if (maxE && load > maxE) {
        warn(["semester-ects", s, load, maxE], s, `${load} ECTS - above your ${maxE} limit.`);
      }
      if (maxO !== null && maxO !== undefined && orals > maxO) {
        warn(["semester-orals", s, orals, maxO], s, `${orals} oral exams - above your limit of ${maxO}.`);
      }
    }

    const undec = entries(TIER.live).filter(e => e.semester === UNDECIDED);
    if (undec.length) warn(["unscheduled", ids(undec)], "Unscheduled", `${undec.length} item(s) have no semester yet.`);

    if (prog.remainder && Array.isArray(prog.remainder.allowedCategories)) {
      const allowed = prog.remainder.allowedCategories;
      const stray = [];
      for (const c of categoryList()) {
        if (c.key === "(not counted)" || allowed.includes(c.key)) continue;
        const surplus = sumBy(COUNTED, c.key) - (c.req || 0);
        if (surplus > 0) stray.push(`${surplus} in ${c.key}`);
      }
      if (stray.length) {
        warn(["remainder", prog.remainder.credits, prog.totalRequired, [...allowed].sort(), stray.slice().sort()],
             "Credits that may not count",
             `The ${prog.remainder.credits} credits topping you up to ${prog.totalRequired} may only be `
             + `earned in: ${allowed.join(", ")}. You have surplus outside that — ${stray.join("; ")} — `
             + `which the regulations may not count toward the total.`);
      }
    }

    const cur = currentSemester(), curIdx = semIndex(cur);
    const stale = entries(PROVISIONAL).filter(e => {
      const i = semIndex(e.semester);
      return curIdx >= 0 && i >= 0 && i < curIdx;
    });
    if (stale.length) {
      warn(["past-semesters", cur, stale.map(e => JSON.stringify([e.id, e.semester])).sort()],
           "Past semesters still open",
           `${stale.length} course(s) are still marked Registered or Fixed in a semester before `
           + `${cur}: ${stale.map(e => `${e.course.title} (${e.semester})`).join(", ")}. `
           + `Set them to Completed and add the grade, or to Dropped.`);
    }

    const parked = Object.keys(state.plan).filter(id =>
      CAT[id] && ["Considering", "Waitlist"].includes(state.plan[id].status));
    if (parked.length) {
      warn(["parked", parked.sort()], "Not counted yet",
           `${parked.length} course(s) are Considering or Waitlist, so they add no credits. ` +
           `Set them to Open once you commit.`);
    }

    const misplaced = entries(TIER.live).filter(e => e.category !== NOT_COUNTED && !countsTowardDegree(e));
    if (misplaced.length) {
      out.push({ level: "bad", title: "Category not allowed",
        text: misplaced.map(e => `${e.course.title} cannot count as "${e.category}" for your current selection`).join("; ") + "." });
    }

    const g = gpa();
    if (g.ungraded) {
      warn(["missing-grades", g.ungradedIds.sort()], "Missing grades",
           `${g.ungraded} completed course(s) have no grade, so they are outside the average.`);
    }

    // Only courses still ahead of you: once a rare course is passed there is nothing left
    // to defer, so the warning would be noise.
    const rare = entries(PROVISIONAL.concat(OUTSTANDING)).filter(e => {
      const d = PERIODICITY[e.course.periodicity];
      return d && d.risk;
    });
    for (const e of rare) {
      const { periodicity, title, vvz, vvzSem } = e.course;
      const detail = periodicity === "non-recurring" ? "is a one-off course." : "is offered every two years.";
      warn(["course-offering", e.id, periodicity, vvz, vvzSem, e.semester], "Cannot be deferred a year", `${title} ${detail}`);
    }

    const unk = entries(TIER.live).filter(e => e.course.exam === "?");
    if (unk.length) {
      warn(["unverified-assessments", ids(unk)], "Unverified assessment",
           `${unk.length} course(s) have no confirmed assessment mode: ` + unk.map(e => e.course.title).join(", ") + ".");
    }

    if (!Object.keys(state.plan).length) {
      return [{ level: "warn", title: "Empty plan", text: "Add courses from the catalogue below to get started." }];
    }
    if (!out.length) out.push({ level: "ok", title: "All clear", text: "Every requirement is met and no constraint is broken." });
    return out;
  }

  /* ------------------------------------------------------------ render */

  function render({ persist = true } = {}) {
    if (!prog) return;
    CAT = byId();
    ensureMandatory();
    renderSetup();
    renderCards();
    renderAlerts();
    renderCategories();
    renderSemesters();
    renderPlan();
    renderCatalogue();
    renderFoot();
    if (reviewDialog.open) renderCourseReview();
    if (persist) save();
  }

  function renderSetup() {
    $("#f-programme").innerHTML = programmes.map(p =>
      `<option value="${esc(p.id)}"${p.id === prog.id ? " selected" : ""}>${esc(p.name)} &mdash; ${esc(p.institution || "")}</option>`).join("");
    $("#f-name").value = state.profile.name || "";
    $("#f-sid").value = state.profile.studentId || "";
    $("#f-semesters").value = state.profile.semesters.join(", ");
    const derived = semesterForDate(new Date()), auto = currentSemesterAuto();
    const autoLabel = derived === auto ? `Auto \u2014 ${derived} (today)`
                                       : `Auto \u2014 ${auto} (today is ${derived}, not in your list)`;
    $("#f-current").innerHTML =
      `<option value=""${semesterLens ? "" : " selected"}>${esc(autoLabel)}</option>` +
      state.profile.semesters.map(x =>
        `<option value="${esc(x)}"${x === semesterLens ? " selected" : ""}>${esc(x)}</option>`).join("");
    $("#f-maxects").value = pref("maxEctsPerSemester") ?? "";
    $("#f-maxorals").value = pref("maxOralsPerSemester") ?? "";
    const opt = (list, val) => `<option value=""${!val ? " selected" : ""}>&mdash; none &mdash;</option>` +
      list.map(x => `<option${x === val ? " selected" : ""}>${esc(x)}</option>`).join("");
    $("#f-major-label").textContent = prog.majorLabel || "Major";
    $("#f-major").innerHTML = opt(prog.majors || [], state.profile.major);
    $("#f-minor").innerHTML = opt(prog.minors || [], state.profile.minor);

    const bad = (prog.forbiddenCombinations || []).some(
      ([a, b]) => a === state.profile.major && b === state.profile.minor);
    const w = $("#combo-warning");
    w.hidden = !bad;
    if (bad) w.textContent = `${state.profile.major} with ${state.profile.minor} is not a permitted major/minor combination in this programme.`;

    $("#brandsub").textContent = [
      state.profile.name, prog.name, prog.institution, prog.regulations,
      state.profile.major && `${(prog.majorLabel || "Major").toLowerCase()} ${state.profile.major}`,
      state.profile.minor && `minor ${state.profile.minor}`,
    ].filter(Boolean).join(" · ");
  }

  function renderCards() {
    const t = totals(), need = beforeFinalRequired();
    const g = gpa();
    const orals = entries(COUNTED).filter(e => e.course.exam === "oral").length;
    const cards = [
      { lbl: "Earned", val: t.earned, sub: "credits awarded", cls: "" },
      { lbl: "Provisional", val: t.provisional, sub: "registered or fixed, ungraded", cls: "" },
      { lbl: "Still to arrange", val: t.outstanding, sub: "still to arrange", cls: t.outstanding ? "warn" : "" },
      { lbl: "Planned total", val: t.live, sub: `of ${prog.totalRequired} required`,
        cls: t.live >= prog.totalRequired && (!prog.maxAccreditable || t.live <= prog.maxAccreditable) ? "ok" : "bad" },
      { lbl: "Grade average", val: fmtGrade(g.value),
        sub: g.value === null ? "no grades entered yet" : `over ${g.credits} graded ECTS`, cls: "" },
      { lbl: "Oral exams", val: orals, sub: "across the degree", cls: "" },
    ];
    if (need !== null) cards.splice(3, 0, {
      lbl: `Before ${prog.finalProject.category.toLowerCase()}`, val: t.beforeFinal, sub: `of ${need} to start`,
      cls: t.beforeFinal >= need ? "ok" : (need - t.beforeFinal <= (prog.finalProject.maxMissingAtStart || 0) ? "warn" : "bad") });
    $("#cards").innerHTML = cards.map(c =>
      `<div class="card ${c.cls}"><div class="lbl">${esc(c.lbl)}</div><div class="val">${esc(c.val)}</div>
       <div class="sub">${esc(c.sub)}</div></div>`).join("");
  }

  function renderAlerts() {
    const el = $("#alerts"), expanded = el.querySelector("details")?.open;
    const saved = new Set(state.acknowledgedWarnings);
    const active = [], acknowledged = [];
    for (const alert of buildAlerts()) {
      const isAcknowledged = saved.has(alert.key);
      const label = isAcknowledged ? "Restore" : "Acknowledge";
      const action = alert.key ? `<button type="button" class="btn ghost sm alert-action"
        data-warning-key="${esc(alert.key)}" aria-label="${esc(`${label} ${alert.title}. ${alert.text}`)}">${label}</button>` : "";
      const row = `<div class="alert ${isAcknowledged ? "acknowledged" : alert.level}">
        <div><b>${esc(alert.title)}</b> <span>${esc(alert.text)}</span></div>${action}</div>`;
      (isAcknowledged ? acknowledged : active).push(row);
    }
    el.innerHTML = active.join("") + (acknowledged.length
      ? `<details class="acknowledged-warnings"${expanded ? " open" : ""}>
           <summary>Acknowledged warnings (${acknowledged.length})</summary>${acknowledged.join("")}
         </details>` : "");
  }

  function renderCategories() {
    const rows = [];
    const push = (key, req, done, now, later, live, note, indent, reviewKey) => {
      const fixed = done + now + later;
      const mf = Math.max(0, req - fixed), ml = Math.max(0, req - live);
      const me = Math.max(0, req - done);
      const pill = !req ? `<span class="pill unk">no minimum</span>`
        : me === 0 ? `<span class="pill ok">met</span>`
        : mf === 0 ? `<span class="pill prov">covered, awaiting grades</span>`
        : ml === 0 ? `<span class="pill later">${mf} ECTS still to arrange</span>`
        : `<span class="pill short">${mf} ECTS needed · ${ml} unplanned</span>`;
      const review = ml > 0 ? ` <button type="button" class="btn ghost sm" data-review-gap="${esc(reviewKey)}"
        aria-label="${esc(`Find courses for ${key}`)}">Find courses</button>` : "";
      rows.push(`<tr><td${indent ? ' style="padding-left:22px"' : ""}>${indent ? `<em>${esc(key)}</em>` : `<strong>${esc(key)}</strong>`}</td>
        <td class="num">${done || "&ndash;"}</td>
        <td class="num">${now || "&ndash;"}</td>
        <td class="num">${later || "&ndash;"}</td>
        <td class="num${req && mf > 0 ? (ml > 0 ? " credit-short" : " credit-pending") : ""}">${req || "&ndash;"}</td>
        <td>${pill}${review}</td><td class="cnote">${esc(note || "")}</td></tr>`);
    };
    for (const c of categoryList()) {
      if (c.key === "(not counted)") continue;
      push(c.key, c.req, sumBy(EARNED, c.key), provNow(c.key), provLater(c.key),
           sumBy(TIER.live, c.key), c.note, false, PlannerCourseReview.categoryKey(c.key));
      for (const g of prog.groups || []) {
        if (g.members[g.members.length - 1] === c.key) {
          push(g.key, g.req, groupSum(EARNED, g),
               g.members.reduce((a, m) => a + provNow(m), 0),
               g.members.reduce((a, m) => a + provLater(m), 0),
               groupSum(TIER.live, g), g.note, true, PlannerCourseReview.groupKey(g.key));
        }
      }
    }
    const t = totals();
    push("TOTAL", prog.totalRequired, t.earned, t.now, t.later, t.live,
      prog.maxAccreditable ? `At most ${prog.maxAccreditable} ECTS may be accredited.` : "", false, "total");
    $("#cat-table tbody").innerHTML = rows.join("");
  }

  function renderSemesters() {
    const maxE = pref("maxEctsPerSemester"), maxO = pref("maxOralsPerSemester");
    $("#sem-table tbody").innerHTML = semesters().map(s => {
      const inS = entries(COUNTED).filter(e => e.semester === s);
      if (!inS.length) return "";
      const sum = sts => inS.filter(e => sts.includes(e.status)).reduce((a, e) => a + e.ects, 0);
      const earned = sum(EARNED), provisional = sum(PROVISIONAL), outstanding = sum(OUTSTANDING);
      const live = earned + provisional + outstanding;
      const n = k => inS.filter(e => e.course.exam === k).length;
      const g = gpa(e => e.semester === s);
      const heavy = maxE && live > maxE, manyOral = maxO !== null && n("oral") > maxO;
      return `<tr><td><strong>${esc(s)}</strong></td>
        <td class="num">${earned || "&ndash;"}</td>
        <td class="num">${provisional || "&ndash;"}</td>
        <td class="num${outstanding ? " credit-pending" : ""}">${outstanding || "&ndash;"}</td>
        <td class="num"><strong>${live}</strong>${heavy ? ' <span class="pill short">heavy</span>' : ""}</td>
        <td class="num"><strong>${fmtGrade(g.value)}</strong></td>
        <td class="num">${n("oral") ? `<span class="pill ${manyOral ? "oral" : "written"}">${n("oral")}</span>` : "&ndash;"}</td>
        <td class="num">${n("written") || "&ndash;"}</td><td class="num">${n("none") || "&ndash;"}</td>
        <td class="cnote">${inS.map(e => `<button type="button" class="semester-course" data-course="${esc(e.id)}">${esc(e.course.title)}</button>`).join(" &middot; ")}</td></tr>`;
    }).join("");
    // Keep the course list stable while previewing only its row's numbers.
    $("#sem-table tbody").querySelectorAll("tr").forEach(row => {
      const cells = Array.from(row.cells).slice(1, 9);
      const original = cells.map(cell => ({ html: cell.innerHTML, cls: cell.className }));
      let hovered = null, focused = null;
      const preview = () => {
        const button = hovered || focused;
        row.querySelectorAll(".semester-course").forEach(b => b.classList.toggle("previewing", b === button));
        cells.forEach((cell, i) => {
          cell.innerHTML = original[i].html;
          cell.className = original[i].cls;
        });
        if (!button) return;
        const id = button.dataset.course, course = CAT[id], plan = state.plan[id];
        const credits = ectsOf(id);
        const values = [
          EARNED.includes(plan.status) ? credits : 0,
          PROVISIONAL.includes(plan.status) ? credits : 0,
          OUTSTANDING.includes(plan.status) ? credits : 0,
          credits, fmtGrade(course.passFail ? null : gradeOf(id)),
          course.exam === "oral" ? 1 : 0,
          course.exam === "written" ? 1 : 0,
          course.exam === "none" ? 1 : 0,
        ];
        cells.forEach((cell, i) => {
          cell.textContent = values[i] || "–";
          cell.className = "num course-preview" + (i === 2 && values[i] ? " credit-pending" : "");
          if (i >= 5 && values[i]) cell.classList.add("exam-preview");
        });
      };
      row.querySelectorAll(".semester-course").forEach(button => {
        button.addEventListener("mouseenter", () => { hovered = button; preview(); });
        button.addEventListener("mouseleave", () => { hovered = null; preview(); });
        button.addEventListener("focus", () => { focused = button; preview(); });
        button.addEventListener("blur", () => { focused = null; preview(); });
      });
    });
    const t = totals({ includeWorkload: true }), g = gpa();
    $("#sem-total").innerHTML = `<tr><td><strong>All semesters</strong></td>
      <td class="num"><strong>${t.earned}</strong></td><td class="num"><strong>${t.provisional}</strong></td>
      <td class="num${t.outstanding ? " credit-pending" : ""}"><strong>${t.outstanding}</strong></td><td class="num"><strong>${t.live}</strong></td>
      <td class="num"><strong>${fmtGrade(g.value)}</strong></td>
      <td class="num" colspan="4">${g.value === null ? "no grades entered"
        : `weighted over ${g.credits} ECTS from ${g.courses} course(s)` +
          (g.ungraded ? ` &middot; ${g.ungraded} completed course(s) still have no grade` : "")}</td></tr>`;
  }

  function renderPlan() {
    $("#review-excess-open").hidden = totals().live <= prog.totalRequired;
    const ids = Object.keys(state.plan).filter(id => CAT[id]);
    const so = Object.fromEntries(semesters().map((s, i) => [s, i]));
    const to = Object.fromEntries(STATUSES.map((s, i) => [s, i]));
    ids.sort((a, b) => (so[state.plan[a].semester] ?? 99) - (so[state.plan[b].semester] ?? 99)
      || (to[state.plan[a].status] ?? 9) - (to[state.plan[b].status] ?? 9));
    const visible = ids.filter(id => showInactive || SHOWN.includes(state.plan[id].status));
    $("#plan-empty").hidden = visible.length > 0;
    $("#plan-table tbody").innerHTML = visible.map(id => {
      const p = state.plan[id], c = CAT[id];
      const vvzLink = catalogueLink(c);
      const tier = TIER_OF[p.status];
      const isRetake = id === retakeId(c.id);
      const hasRetake = !isRetake && !!CAT[retakeId(id)];
      const failed = failedAttempt(id);
      const canRemove = !hasRetake && (isRetake || !c.mandatory);
      // every category is listed so the shape of the programme stays visible,
      // but the ones this course cannot count in for your major/minor are disabled
      const allowed = eligibleCats(c).concat(["(not counted)"]).filter(uniq);
      const opts = categoryList().map(x => x.key);
      if (!opts.includes(p.category)) opts.unshift(p.category);
      return `<tr class="${tier ? "tier-" + tier : "inactive"}">
        <td><div class="ctitle">${esc(c.title)}${c.foreignFrom
            ? ` <span class="warnicon" tabindex="0" title="${esc(`From ${c.foreignFrom}, not this programme's own list. ${FOREIGN_WARNING}`)}">&#9888;</span>`
            : ""}</div>
          <div class="cid">${esc(c.id)}${isRetake ? " &middot; Attempt 2" : ""}${failed ? ' &middot; <span class="pill oral">Failed</span>' : ""}${vvzLink ? ` &middot; ${vvzLink}` : ""}</div>
          ${c.examDetail ? `<div class="cnote">${esc(c.examDetail)}</div>` : ""}
          ${c.note ? `<div class="cnote">${esc(c.note)}</div>` : ""}</td>
        <td class="num">${c.flexEcts
          ? `<input class="inp" type="number" min="${c.flexEcts[0]}" max="${c.flexEcts[1]}" step="1" value="${ectsOf(id)}" data-ects="${esc(id)}">`
          : ectsOf(id)}</td>
        <td>${examPill(c.exam)}${c.periodicity && PERIODICITY[c.periodicity] && PERIODICITY[c.periodicity].risk
          ? " " + periodicityPill(c.periodicity) : ""}</td>
        <td>${select(opts, p.category, "cat", id, allowed, c.mandatory)}</td>
        <td>${select(semesters(), p.semester, "sem", id)}</td>
        <td>${select(STATUSES, p.status, "status", id, null, false, c.mandatory ? ["Considering", "Waitlist"] : [])}</td>
        <td class="num">${c.passFail
          ? '<span class="pill unk">pass/fail</span>'
          : `<input class="inp grade" type="number" min="${GRADE_MIN}" max="${GRADE_MAX}" step="${GRADE_STEP}"
               value="${gradeOf(id) === null ? "" : gradeOf(id)}" placeholder="&ndash;" data-grade="${esc(id)}"${hasRetake ? ' disabled title="Remove the retake to edit this grade"' : ""}>`}</td>
        <td>${failed && !isRetake && !hasRetake
          ? `<button class="addbtn" data-retake="${esc(id)}">Plan retake</button>` : ""}
          <button class="iconbtn" data-remove="${esc(id)}" aria-label="Remove attempt" ${canRemove ? "" : "disabled"}>&times;</button></td></tr>`;
    }).join("");
  }

  function renderCatalogue() {
    const q = ($("#cat-search").value || "").trim();
    const fc = $("#cat-filter").value, fs = $("#sem-filter").value, fe = $("#exam-filter").value;
    const onlyOk = $("#only-eligible").checked;
    const rows = prog.catalogue.filter(c => {
      if (onlyOk && !isEligible(c)) return false;
      if (q && !courseMatches(c, q)) return false;
      if (fc && !eligibleCats(c).includes(fc)) return false;
      if (fs && c.sem !== fs) return false;
      if (fe && c.exam !== fe) return false;
      return true;
    });

    const ownIds = new Set(prog.catalogue.map(c => c.id));
    const foreignRows = [];
    if (q && rows.length < FEW_RESULTS) {
      for (const p of programmes) {
        if (p === prog) continue;
        for (const c of p.catalogue || []) {
          if (ownIds.has(c.id) || foreignRows.some(([, x]) => x.id === c.id)) continue;
          if (!courseMatches(c, q)) continue;
          if (fs && c.sem !== fs) continue;
          if (fe && c.exam !== fe) continue;
          foreignRows.push([p, c]);
        }
      }
    }

    const ownHtml = rows.map(c => {
      const inPlan = !!state.plan[c.id];
      const cats = eligibleCats(c);
      return `<tr><td><div class="ctitle">${esc(c.title)}</div><div class="cid">${esc(c.id)}</div>
          ${c.note ? `<div class="cnote">${esc(c.note)}</div>` : ""}</td>
        <td class="num">${c.ects}</td><td>${esc(c.sem === "NA" ? "&ndash;" : c.sem)}</td>
        <td>${examPill(c.exam)} ${periodicityPill(c.periodicity)}</td>
        <td class="cats">${cats.length ? cats.map(esc).join(" &middot; ") : '<em>not available with your major/minor</em>'}</td>
        <td><button class="addbtn" data-add="${esc(c.id)}" ${inPlan || !cats.length ? "disabled" : ""}>${inPlan ? "in plan" : "add"}</button></td></tr>`;
    }).join("");

    const foreignHtml = foreignRows.map(([p, c]) => {
      const inPlan = !!state.plan[c.id];
      return `<tr class="foreign"><td><div class="ctitle">${esc(c.title)}
          <span class="warnicon" tabindex="0" title="${esc(FOREIGN_WARNING)}">&#9888;</span></div>
          <div class="cid">${esc(c.id)}</div>
          ${c.note ? `<div class="cnote">${esc(c.note)}</div>` : ""}</td>
        <td class="num">${c.ects}</td><td>${esc(c.sem === "NA" ? "&ndash;" : c.sem)}</td>
        <td>${examPill(c.exam)} ${periodicityPill(c.periodicity)}</td>
        <td class="cats"><em>from ${esc(p.name)}, not on your programme's list</em></td>
        <td><button class="addbtn" data-add-foreign="${esc(c.id)}::${esc(p.id)}" ${inPlan ? "disabled" : ""}>${inPlan ? "in plan" : "add anyway"}</button></td></tr>`;
    }).join("");

    $("#cat-browse tbody").innerHTML = (ownHtml + foreignHtml) || `<tr><td colspan="6" class="cnote">${prog.catalogue.length
        ? "Nothing matches those filters."
        : "This programme has its credit rules defined but no course catalogue yet. "
          + "You can still add courses by editing its programme file, or switch programme above."
      }</td></tr>`;
  }

  function renderFoot() {
    const src = (prog.sources || []).map(esc).join("; ");
    const notes = ((prog.rules && prog.rules.notes) || []).map(n => `<li>${esc(n)}</li>`).join("");
    $("#foot").innerHTML =
      `<p><strong>${esc(prog.name)}</strong> &mdash; ${esc(prog.institution || "")}, ${esc(prog.regulations || "")}.
        ${prog.degreeTitle ? "Awards " + esc(prog.degreeTitle) + "." : ""}</p>
       ${src ? `<p><strong>Sources.</strong> ${src}.</p>` : ""}
       ${notes ? `<ul>${notes}</ul>` : ""}
       ${gradeScope() ? `<p><strong>Grade average.</strong> This programme averages only:
          ${gradeScope().map(esc).join(", ")}. Other categories are excluded.</p>` : ""}
       ${prog.remainder ? `<p><strong>Remainder.</strong> ${prog.remainder.credits} of the
          ${prog.totalRequired} credits are free, but may only be earned in:
          ${prog.remainder.allowedCategories.map(esc).join(", ")}.</p>` : ""}
       <p><strong>No guarantees.</strong> This page is not a source of truth. It reproduces published
          data on a best-effort basis and will drift out of date; assessment marked
          <span class="pill unk">?</span> was never verified at all, and details can change right up to
          the start of a semester. The binding sources are the official course catalogue, the programme
          regulations and your studies administration office &mdash; check them before you act on anything here.</p>
       <p>Your plan is kept in this browser only and travels in the file you download. Uploading a plan replaces what is stored here.</p>`;
  }

  const PERIODICITY = {
    "every-semester": { label: "every semester", cls: "none",    risk: false },
    "yearly":         { label: "yearly",         cls: "unk",     risk: false },
    "two-yearly":     { label: "two-yearly",     cls: "written", risk: true  },
    "non-recurring":  { label: "one-off",        cls: "oral",    risk: true  },
  };
  function periodicityPill(p) {
    const d = PERIODICITY[p];
    return d ? `<span class="pill ${d.cls}" title="offered ${esc(d.label)}">${esc(d.label)}</span>` : "";
  }

  function examPill(e) {
    const mode = ["oral", "written", "none"].includes(e) ? e : "unk";
    const label = { oral: "oral", written: "written", none: "no exam", unk: "?" }[mode];
    return `<span class="pill ${mode}">${label}</span>`;
  }

  /** `enabled` (optional) lists the values that may be picked; the rest render disabled. */
  function select(options, value, kind, id, enabled, disabled, blocked) {
    return `<select class="inp" data-${kind}="${esc(id)}"${disabled ? " disabled" : ""}>` +
      options.map(o => {
        const off = (enabled && !enabled.includes(o) && o !== value) || (blocked || []).includes(o);
        return `<option${o === value ? " selected" : ""}${off ? " disabled" : ""}>${esc(o)}</option>`;
      }).join("") + `</select>`;
  }

  /* ------------------------------------------------------------ course review */

  const reviewDialog = $("#course-review");
  let review = null;

  function reviewSkipKey(courseId) {
    return JSON.stringify([state.profile.major, state.profile.minor, review.mode, courseId]);
  }

  function semesterOrder(value) {
    const match = /^(HS|FS)(\d{2})$/.exec(value);
    return match ? Number(match[2]) * 2 + (match[1] === "HS" ? 1 : 0) : -1;
  }

  function reviewSemesters(course, loads) {
    const [year, season] = /^(\d{4})([SW])$/.exec(course.vvzSem)?.slice(1) || [];
    const catalogueTerm = year ? (season === "S" ? "FS" : "HS") + year.slice(-2) : "";
    const rare = PERIODICITY[course.periodicity]?.risk;
    const inactive = /\b(?:not taking place|does not take place|will not take place|not offered|cancelled|canceled)\b/i.test(course.note || "");
    const earliest = Math.max(semesterOrder(semesterForDate(new Date())), semesterOrder(currentSemester()));
    const maxEcts = pref("maxEctsPerSemester"), maxOrals = pref("maxOralsPerSemester");
    const terms = inactive || course.sem === "NA" ? [] : [...new Set(state.profile.semesters)]
      .filter(term => semesterOrder(term) >= earliest && (course.sem === "BOTH" || term.startsWith(course.sem)) &&
        (!rare || (term === catalogueTerm && /^\d+$/.test(course.vvz))))
      .sort((a, b) => semesterOrder(a) - semesterOrder(b))
      .map(term => {
        const { ects = 0, orals = 0 } = loads.get(term) || {};
        const oral = course.exam === "oral";
        const fits = (!maxEcts || ects + course.ects <= maxEcts) &&
          (!oral || maxOrals == null || orals + 1 <= maxOrals);
        return { term, ects, orals, fits };
      });
    const preferred = terms.find(x => x.fits)?.term || UNDECIDED;
    const note = inactive ? "The catalogue flags an inactive offering. Check the course before scheduling."
      : !terms.length ? "An offering could not be matched to your planned semesters."
      : preferred === UNDECIDED ? "The matching semesters exceed your workload preferences."
      : "Semester suggestions use the catalogue’s offering information. Check the term before registering.";
    return { terms, preferred, note };
  }

  function reviewCandidates() {
    const workload = entries(COUNTED);
    const model = PlannerCourseReview.analyze(prog, workload.filter(countsTowardDegree));
    if (review.mode === "excess") {
      const items = entries(["Open", "Waitlist", "Fixed", "Registered"])
        .filter(countsTowardDegree)
        .flatMap(entry => {
          const removal = model.removal(entry, gradeOf(entry.id));
          return removal ? [{ ...removal, course: entry.course }] : [];
        });
      return { model, items };
    }

    const loads = new Map();
    for (const entry of workload) {
      const load = loads.get(entry.semester) || { ects: 0, orals: 0 };
      load.ects += entry.ects;
      if (entry.course.exam === "oral") load.orals++;
      loads.set(entry.semester, load);
    }
    const items = prog.catalogue.flatMap(course => {
      if (Object.hasOwn(state.plan, course.id) || course.mandatory) return [];
      const choices = model.additions(course, eligibleCats(course), review.focus);
      const best = choices[0];
      if (!best?.impact.length || (review.focus !== "all" && !best.focused)) return [];
      const schedule = reviewSemesters(course, loads);
      return [{ course, choices, schedule, rank: [...best.rank, schedule.preferred === UNDECIDED ? 0 : 1] }];
    });
    return { model, items };
  }

  function reviewCard(item) {
    const course = item.course, vvz = catalogueLink(course);
    const heading = `<h3 id="review-course-title" tabindex="-1">${esc(course.title)}</h3>
      <p class="review-meta">${esc(course.id)} &middot; ${esc(item.entry?.ects ?? course.ects)} ECTS
        ${course.exam === "?" ? '<span class="pill unk">Assessment unverified</span>' : examPill(course.exam)}
        ${periodicityPill(course.periodicity)} ${vvz}</p>`;
    const details = course.examDetail ? `<p class="cnote">${esc(course.examDetail)}</p>` : "";
    const note = course.note ? `<p class="cnote">${esc(course.note)}</p>` : "";
    if (review.mode === "excess") {
      const { entry, reduced, total, categoryTotal } = item;
      const effect = reduced
        ? `<p>Degree total <strong>${total} → ${total - reduced} ECTS</strong> · ${esc(entry.category)} <strong>${categoryTotal} → ${categoryTotal - reduced} ECTS</strong></p>`
        : "<p>This course is on the waitlist. Dropping it frees 0 planned ECTS.</p>";
      return `<article class="review-card" aria-labelledby="review-course-title">${heading}
        <p>${esc(entry.status)} · ${esc(entry.semester === UNDECIDED ? "Unscheduled" : entry.semester)}</p>
        <div class="review-impact">${effect}</div>
        ${entry.status === "Registered" ? '<p class="hint">Marking this course dropped only updates the planner. Withdraw through the university separately.</p>' : ""}
        ${details}${note}</article>`;
    }

    const { choices, schedule } = item;
    const choice = choices.find(option => option.category === review.category) || choices[0];
    const term = schedule.terms.find(option => option.term === review.semester);
    const impact = choice.impact;
    const load = term ? `<p class="hint">${esc(term.term)} load: ${term.ects} → ${term.ects + course.ects} ECTS${course.exam === "oral"
      ? ` · oral assessments: ${term.orals} → ${term.orals + 1}` : ""}${term.fits ? "" : " · above your workload limit"}</p>` : "";
    return `<article class="review-card" aria-labelledby="review-course-title">${heading}
      <div class="review-impact"><strong>${course.ects} ECTS as ${esc(choice.category)}</strong>
        ${impact.length ? `<ul>${impact.map(gap => `<li>${esc(gap.label)} gap: <strong>${gap.from} → ${gap.missing} ECTS</strong></li>`).join("")}</ul>`
          : "<p>No current credit gap improves with this category.</p>"}</div>
      <div class="review-choice">
        <label>Counts towards <select id="review-category" class="inp">${choices.map(option =>
          `<option${option === choice ? " selected" : ""}>${esc(option.category)}</option>`).join("")}</select></label>
        <label>Semester <select id="review-semester" class="inp">
          <option value="${esc(UNDECIDED)}"${term ? "" : " selected"}>Unscheduled</option>
          ${schedule.terms.map(option => `<option value="${esc(option.term)}"${option === term ? " selected" : ""}>${esc(option.term)}${option.fits ? "" : " (above limit)"}</option>`).join("")}
        </select></label>
      </div>${load}<p class="hint">${esc(schedule.note)}</p>${details}${note}</article>`;
  }

  function renderCourseReview(focusAfter = false) {
    if (!review || review.workspace !== state.workspaces[state.programmeId]) {
      reviewDialog.close();
      return;
    }
    const { model, items } = reviewCandidates();
    const gaps = model.gaps.filter(gap => gap.missing > 0);
    const find = review.mode === "find";
    const forbidden = (prog.forbiddenCombinations || []).some(([major, minor]) =>
      major === state.profile.major && minor === state.profile.minor);
    const saved = new Set(state.reviewSkips);
    const skipped = items.filter(item => saved.has(reviewSkipKey(item.course.id)));
    const visible = forbidden ? [] : items.filter(item => review.showSkipped === saved.has(reviewSkipKey(item.course.id)));
    visible.sort((a, b) => PlannerCourseReview.compareRank(a, b) ||
      a.course.title.localeCompare(b.course.title) || a.course.id.localeCompare(b.course.id));
    const previous = review.item;
    const item = visible[0];
    review.item = item;
    if (item?.course.id !== previous?.course.id || (item && !item.choices?.some(choice => choice.category === review.category))) {
      review.category = item?.choices?.[0].category;
      review.semester = item?.schedule?.preferred;
    }
    $("#review-find").setAttribute("aria-pressed", String(find));
    $("#review-excess").setAttribute("aria-pressed", String(!find));
    $("#review-focus-label").hidden = !find;
    $("#review-focus").innerHTML = `<option value="all">All credit gaps</option>` + gaps.map(gap =>
      `<option value="${esc(gap.key)}">${esc(gap.label)} · ${gap.missing} ECTS missing</option>`).join("");
    if (review.focus !== "all" && !gaps.some(gap => gap.key === review.focus)) {
      const finished = model.gaps.find(gap => gap.key === review.focus);
      $("#review-focus").add(new Option(finished ? `${finished.label} · covered in plan` : "Selected requirement", review.focus));
    }
    $("#review-focus").value = review.focus;
    const skipToggle = $("#review-skipped");
    skipToggle.hidden = !skipped.length && !review.showSkipped;
    skipToggle.textContent = review.showSkipped ? "Back to suggestions" : `Show skipped (${skipped.length})`;
    $("#review-undo").disabled = !review.undo;
    $("#review-skip").hidden = !item;
    $("#review-skip").textContent = review.showSkipped ? "Restore" : "Skip";
    const accept = $("#review-accept");
    accept.hidden = !item;
    accept.textContent = find ? "Add to plan" : "Mark dropped";
    accept.classList.toggle("danger-solid", !find);
    let empty;
    if (forbidden) empty = "Choose a permitted major and minor combination in Setup to review courses.";
    else if (review.showSkipped) empty = "There are no skipped courses for this review.";
    else if (skipped.length) empty = "Show skipped to revisit courses you passed over.";
    else if (!find) empty = model.uncertainRemainder ? "Review the overlapping credit rules in your plan before dropping courses."
      : totals().live <= prog.totalRequired ? "The plan is within the degree’s credit requirement."
      : "No ungraded course can be safely dropped while preserving the modeled credit requirements.";
    else if (!gaps.length) empty = model.uncertainRemainder
      ? "The category and group requirements are covered. Check the overlapping rules for the remaining eligible credits."
      : "The credit requirements are covered in your plan. Review Open courses in Your plan to arrange them.";
    else if (!gaps.some(gap => gap.key === review.focus) && review.focus !== "all") empty = "This requirement is covered in your plan. Choose All credit gaps to keep reviewing.";
    else empty = "No eligible course fills this gap within your programme’s limits. Review your existing assignments or browse the catalogue.";

    const remaining = find && gaps.length
      ? `<details class="review-gaps"><summary>Credit gaps (${gaps.length})</summary><ul>${gaps.map(gap =>
        `<li>${esc(gap.label)} · ${gap.missing} ECTS</li>`).join("")}</ul></details>` : "";
    $("#review-content").innerHTML = (item ? reviewCard(item) : `<p class="review-empty">${esc(empty)}</p>`) + remaining;
    $("#review-status").textContent = item ? `${visible.length} ${review.showSkipped ? "skipped" : "eligible"} course${visible.length === 1 ? "" : "s"} to review.` : "";
    $("#review-gesture").hidden = !find || !item || review.showSkipped;
    if (focusAfter) ($("#review-course-title") || $("#review-title")).focus();
  }

  function addOpenCourse(course, category, semester) {
    if (Object.hasOwn(state.plan, course.id) || !eligibleCats(course).includes(category)) return;
    const entry = { status: "Open", category, semester };
    if (course.flexEcts) entry.ects = course.ects;
    state.plan[course.id] = entry;
    return entry;
  }

  function recordReviewSkip(key, skip) {
    const saved = new Set(state.reviewSkips);
    if (skip) saved.add(key); else saved.delete(key);
    state.reviewSkips = [...saved];
  }

  function reviewAction(action) {
    const item = review?.item;
    if (!item || !reviewDialog.open) return;
    const { course } = item;
    if (action === "skip") {
      const key = reviewSkipKey(course.id), wasSkipped = state.reviewSkips.includes(key);
      recordReviewSkip(key, !wasSkipped);
      review.undo = () => recordReviewSkip(key, wasSkipped);
    } else if (action === "accept") {
      let entry, oldStatus;
      const entryId = item.entry?.id ?? course.id;
      if (review.mode === "find") {
        if (!item.choices.some(choice => choice.category === review.category) ||
            (review.semester !== UNDECIDED && !item.schedule.terms.some(term => term.term === review.semester))) return;
        entry = addOpenCourse(course, review.category, review.semester);
        if (!entry) return;
      } else {
        entry = state.plan[entryId];
        if (!entry || entry.status !== item.entry.status || gradeOf(entryId) !== null || course.mandatory) return;
        oldStatus = entry.status;
        entry.status = "Dropped";
      }
      const snapshot = JSON.stringify(entry);
      review.undo = () => {
        if (state.plan[entryId] !== entry || JSON.stringify(entry) !== snapshot) return false;
        if (oldStatus) entry.status = oldStatus; else delete state.plan[entryId];
        return true;
      };
      toast(`${oldStatus ? "Marked dropped" : "Added as Open"} · ${course.title}`);
    }
    render();
    ($("#review-course-title") || $("#review-title")).focus();
  }

  function openCourseReview(opener) {
    review = { opener, workspace: state.workspaces[state.programmeId], mode: opener.dataset.reviewMode || "find",
      focus: opener.dataset.reviewGap, showSkipped: false };
    renderCourseReview();
    reviewDialog.showModal();
    $("#review-title").focus();
  }

  /* ------------------------------------------------------------ events */

  for (const [selector, mode] of [["#review-find", "find"], ["#review-excess", "excess"]]) {
    $(selector).addEventListener("click", () => {
      if (review.mode === mode) return;
      review.mode = mode;
      review.item = null;
      review.showSkipped = false;
      renderCourseReview();
    });
  }
  $("#review-focus").addEventListener("change", e => {
    review.focus = e.target.value;
    review.item = null;
    renderCourseReview();
  });
  $("#review-content").addEventListener("change", e => {
    if (e.target.id === "review-category") review.category = e.target.value;
    else if (e.target.id === "review-semester") review.semester = e.target.value;
    else return;
    renderCourseReview();
    document.getElementById(e.target.id)?.focus();
  });
  $("#review-skipped").addEventListener("click", () => {
    review.showSkipped = !review.showSkipped;
    renderCourseReview(true);
  });
  for (const [selector, action] of [["#review-skip", "skip"], ["#review-accept", "accept"]]) {
    $(selector).addEventListener("click", e => { if (e.detail < 2) reviewAction(action); });
  }
  $("#review-undo").addEventListener("click", () => {
    const undo = review.undo;
    if (!undo) return;
    review.undo = null;
    const undone = undo();
    render();
    $("#review-title").focus();
    toast(undone === false ? "The plan entry changed since this action." : "Review action undone");
  });
  reviewDialog.addEventListener("close", () => {
    const opener = review?.opener;
    review = null;
    if (opener) (opener.isConnected ? opener : $("#review-open"))?.focus();
  });
  reviewDialog.addEventListener("keydown", e => {
    if (review?.mode !== "find" || review.showSkipped || e.repeat ||
        e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest("input, select, textarea, a, summary")) return;
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    reviewAction(e.key === "ArrowRight" ? "accept" : "skip");
  });

  let swipe = null;
  const reviewContent = $("#review-content");
  reviewContent.addEventListener("pointerdown", e => {
    const card = e.target.closest(".review-card");
    if (!card || review.mode !== "find" || review.showSkipped ||
        !["touch", "pen"].includes(e.pointerType) || !e.isPrimary || e.target.closest("a, button, select, label")) return;
    swipe = { card, pointer: e.pointerId, x: e.clientX, y: e.clientY };
  });
  reviewContent.addEventListener("pointercancel", () => { swipe = null; });
  reviewContent.addEventListener("pointerup", e => {
    if (swipe?.pointer !== e.pointerId) return;
    const { card, x, y } = swipe;
    swipe = null;
    const dx = e.clientX - x, dy = e.clientY - y;
    if (card.isConnected && Math.abs(dx) >= 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      reviewAction(dx > 0 ? "accept" : "skip");
    }
  });

  document.addEventListener("change", e => {
    const t = e.target, d = t.dataset;
    let dirty = true;
    if (d.cat) {
      // `disabled` stops a click, but not a scripted assignment - enforce it here too
      const allowed = eligibleCats(CAT[d.cat]).concat(["(not counted)"]);
      if (!allowed.includes(t.value)) {
        toast(`${CAT[d.cat].title} cannot count towards "${t.value}" with your major/minor`);
        render(); return;
      }
      state.plan[d.cat].category = t.value;
    }
    else if (d.sem) state.plan[d.sem].semester = t.value;
    else if (d.status) state.plan[d.status].status = t.value;
    else if (d.ects) {
      const c = CAT[d.ects], [lo, hi] = c.flexEcts;
      let v = Math.round(Number(t.value));
      if (!Number.isFinite(v)) v = c.ects;
      state.plan[d.ects].ects = Math.min(hi, Math.max(lo, v));
    }
    else if (d.grade) {
      if (CAT[retakeId(d.grade)]) return;
      const raw = t.value.trim();
      if (raw === "") delete state.plan[d.grade].grade;
      else {
        let v = Number(raw);
        if (!Number.isFinite(v)) { delete state.plan[d.grade].grade; }
        else {
          v = Math.round(v / GRADE_STEP) * GRADE_STEP;
          v = Math.min(GRADE_MAX, Math.max(GRADE_MIN, v));
          state.plan[d.grade].grade = Number(v.toFixed(2));
        }
      }
    }
    else if (t.id === "show-inactive") showInactive = t.checked;
    else if (t.id === "f-programme") { state.programmeId = t.value; activate(); }
    else if (t.id === "f-name") state.profile.name = t.value.trim();
    else if (t.id === "f-sid") state.profile.studentId = t.value.trim();
    else if (t.id === "f-major") state.profile.major = t.value;
    else if (t.id === "f-minor") state.profile.minor = t.value;
    else if (t.id === "f-current") {
      semesterLens = t.value || null;
      render({ persist: false });
      return;
    }
    else if (t.id === "f-semesters") {
      const list = t.value.split(",").map(s => s.trim()).filter(Boolean).filter(uniq);
      state.profile.semesters = list.length ? list : DEFAULT_SEMESTERS.slice();
      if (semesterLens && !state.profile.semesters.includes(semesterLens)) {
        semesterLens = null;                       // fall back to following the clock
      }
      for (const id of Object.keys(state.plan)) {
        if (!state.profile.semesters.includes(state.plan[id].semester)) state.plan[id].semester = UNDECIDED;
      }
    }
    else if (t.id === "f-maxects") state.preferences.maxEctsPerSemester = t.value === "" ? null : Number(t.value);
    else if (t.id === "f-maxorals") state.preferences.maxOralsPerSemester = t.value === "" ? null : Number(t.value);
    else if (["cat-filter", "sem-filter", "exam-filter", "only-eligible"].includes(t.id)) { renderCatalogue(); return; }
    else dirty = false;
    if (dirty) render();
  });

  document.addEventListener("input", e => { if (e.target.id === "cat-search") renderCatalogue(); });

  document.addEventListener("click", e => {
    const reviewButton = e.target.closest("[data-review-gap]");
    if (reviewButton && !reviewDialog.open) {
      openCourseReview(reviewButton);
      return;
    }
    const warning = e.target.closest("#alerts [data-warning-key]");
    if (warning) {
      const key = warning.dataset.warningKey;
      const saved = new Set(state.acknowledgedWarnings);
      const restored = saved.delete(key);
      if (!restored) saved.add(key);
      state.acknowledgedWarnings = [...saved];
      renderAlerts();
      save();
      const next = restored
        ? Array.from($("#alerts").querySelectorAll("[data-warning-key]")).find(button => button.dataset.warningKey === key)
        : $("#alerts summary");
      next?.focus();
      return;
    }
    const add = e.target.closest("[data-add]");
    if (add) {
      const c = CAT[add.dataset.add], cats = eligibleCats(c);
      if (!cats.length) return;
      const sems = state.profile.semesters;
      const guess = c.sem === "HS" ? sems.find(s => /^HS/i.test(s))
                  : c.sem === "FS" ? sems.find(s => /^FS/i.test(s)) : null;
      if (!addOpenCourse(c, cats[0], guess || UNDECIDED)) return;
      render(); toast(`Added ${c.title}`); return;
    }
    const addForeign = e.target.closest("[data-add-foreign]");
    if (addForeign) {
      const [id, progId] = addForeign.dataset.addForeign.split("::");
      const srcProg = programmes.find(p => p.id === progId);
      const c = srcProg && (srcProg.catalogue || []).find(x => x.id === id);
      if (!c) return;
      const sems = state.profile.semesters;
      const guess = c.sem === "HS" ? sems.find(s => /^HS/i.test(s))
                  : c.sem === "FS" ? sems.find(s => /^FS/i.test(s)) : null;
      const cat = (prog.categories || []).some(x => x.key === NOT_COUNTED) ? NOT_COUNTED : categoryList()[0].key;
      state.plan[c.id] = { status: "Open", category: cat, semester: guess || UNDECIDED };
      if (c.flexEcts) state.plan[c.id].ects = c.ects;
      render();
      toast(`Added ${c.title} from ${srcProg.name} — remember, this needs administration approval to actually count`);
      return;
    }
    const retake = e.target.closest("[data-retake]");
    if (retake) {
      const id = retake.dataset.retake, course = CAT[id], previous = state.plan[id];
      const nextId = retakeId(id);
      if (!course || id !== course.id || !previous || !failedAttempt(id) || state.plan[nextId]) return;
      const previousTerm = semIndex(previous.semester);
      const laterTerms = previousTerm < 0 ? [] : state.profile.semesters.slice(previousTerm + 1);
      const semester = laterTerms.find(term => course.sem === "BOTH" ||
        term.toUpperCase().startsWith(course.sem)) || laterTerms[0] || UNDECIDED;
      state.plan[nextId] = { status: "Open", category: previous.category, semester };
      if (course.flexEcts) state.plan[nextId].ects = ectsOf(id);
      render();
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) {
      const id = rm.dataset.remove, course = CAT[id];
      if (course && !CAT[retakeId(id)] && (id === retakeId(course.id) || !course.mandatory)) {
        delete state.plan[id];
        render();
      }
    }
  });

  /* ------------------------------------------------------------ json io */

  function download(obj, name) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function planDocument() {
    return {
      schema: SCHEMA,
      savedAt: new Date().toISOString(),
      programmeId: state.programmeId,
      programmeName: prog ? prog.name : null,
      workspaces: state.workspaces,
      customProgrammes: state.customProgrammes,
    };
  }

  $("#btn-export").addEventListener("click", () => {
    const slug = (state.profile.name || "plan").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "plan";
    download(planDocument(), `${slug}-${new Date().toISOString().slice(0, 10)}.json`);
    toast("Plan downloaded");
  });

  $("#btn-prog-export").addEventListener("click", () => {
    if (!prog) return;
    download(prog, `${prog.id}.json`);
    toast("Programme downloaded");
  });

  $("#btn-copy").addEventListener("click", async () => {
    const text = JSON.stringify(planDocument(), null, 2);
    try { await navigator.clipboard.writeText(text); toast("JSON copied"); }
    catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("JSON copied"); }
      catch (e2) { toast("Could not copy - use Download instead"); }
      ta.remove();
    }
  });

  function readJson(file, onOk) {
    const r = new FileReader();
    r.onload = () => {
      try { onOk(JSON.parse(r.result)); }
      catch (err) { toast("Could not read that file: " + err.message); }
    };
    r.onerror = () => toast("Could not read that file");
    r.readAsText(file);
  }

  $("#file-import").addEventListener("change", ev => {
    const f = ev.target.files && ev.target.files[0];
    if (f) readJson(f, data => {
      if (!data || typeof data !== "object" || (!data.workspaces && (!data.plan || typeof data.plan !== "object"))) {
        toast('That file has no programme workspaces or plan'); return;
      }
      state = normaliseState(data);
      activate();
      if (!prog) { toast("That plan needs a programme that is not loaded"); return; }
      CAT = byId();
      const cleaned = {}; let skipped = 0;
      for (const [id, v] of Object.entries(state.plan)) {
        if (!CAT[id]) { skipped++; continue; }
        cleaned[id] = {
          status: STATUSES.includes(v.status) ? v.status : "Open",
          category: v.category || (eligibleCats(CAT[id])[0] || "(not counted)"),
          semester: semesters().includes(v.semester) ? v.semester : UNDECIDED,
        };
        if (typeof v.ects === "number" && CAT[id].flexEcts) cleaned[id].ects = v.ects;
        if (typeof v.grade === "number" && Number.isFinite(v.grade)
            && v.grade >= GRADE_MIN && v.grade <= GRADE_MAX && !CAT[id].passFail) {
          cleaned[id].grade = v.grade;
        }
      }
      state.plan = cleaned;
      render();
      toast(`Loaded ${Object.keys(cleaned).length} course(s)` + (skipped ? ` - ${skipped} unknown skipped` : ""));
    });
    ev.target.value = "";
  });

  $("#file-prog").addEventListener("change", ev => {
    const f = ev.target.files && ev.target.files[0];
    if (f) readJson(f, def => {
      if (!def || !def.id || !Array.isArray(def.catalogue)) {
        toast("That is not a programme definition (needs id and catalogue)"); return;
      }
      registerCustom(def);
      state.customProgrammes = state.customProgrammes.filter(p => p.id !== def.id).concat([def]);
      state.programmeId = def.id;
      activate(); render();
      toast(`Loaded programme "${def.name || def.id}"`);
    });
    ev.target.value = "";
  });

  const clearDialog = $("#confirm-clear");

  function doClear() {
    state = blankState(); activate(); render();
    toast("Cleared");
  }

  $("#btn-clear").addEventListener("click", () => {
    const workspaces = Object.values(state.workspaces);
    const n = workspaces.reduce((sum, w) => sum + Object.keys(w.plan || {}).length, 0);
    const bits = [`${n} course${n === 1 ? "" : "s"} across ${workspaces.length} programme workspace${workspaces.length === 1 ? "" : "s"}`];
    if (workspaces.some(w => w.profile && w.profile.name)) bits.push("your saved names");
    if (workspaces.some(w => w.profile && w.profile.studentId)) bits.push("your saved student numbers");
    if (workspaces.some(w => w.profile && (w.profile.major || w.profile.minor))) bits.push("your major and minor choices");
    const graded = workspaces.reduce((sum, w) => sum + Object.values(w.plan || {}).filter(v => typeof v.grade === "number").length, 0);
    if (graded) bits.push(`${graded} grade${graded === 1 ? "" : "s"}`);
    $("#clear-detail").textContent = n || workspaces.some(w => w.profile && (w.profile.name || w.profile.studentId))
      ? `This removes ${bits.join(", ")} from this browser.`
      : "There is nothing stored yet.";

    if (typeof clearDialog.showModal === "function") clearDialog.showModal();
    else if (confirm("Clear your plan and profile from this browser?")) doClear();  // very old browsers
  });

  clearDialog.addEventListener("close", () => {
    if (clearDialog.returnValue === "clear") doClear();
    else if (clearDialog.returnValue === "download") {
      $("#btn-export").click();
      toast("Downloaded - nothing was cleared");
    }
  });

  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------ boot */

  load();
  activate();
  if (!prog) {
    document.querySelector("main").innerHTML =
      '<section class="panel"><h2>No programme loaded</h2><p class="hint">Add a programme file under <code>programmes/</code> and reference it from index.html, or upload a programme JSON.</p></section>';
    return;
  }
  $("#cat-filter").innerHTML = `<option value="">all categories</option>` +
    categoryList().filter(c => c.key !== "(not counted)").map(c => `<option>${esc(c.key)}</option>`).join("");
  render();
})();
