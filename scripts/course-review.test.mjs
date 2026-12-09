import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";

const review = runInNewContext(`${readFileSync("course-review.js", "utf8")}\nPlannerCourseReview`);

function loadProgramme(file) {
  let programme;
  runInNewContext(readFileSync(`programmes/${file}`, "utf8"), {
    registerProgramme(definition) { programme = definition; },
  });
  return programme;
}

const gap = (model, key) => model.gaps.find(x => x.key === key).missing;
const mscCs = loadProgramme("eth-msc-computer-science-2020.js");

test("prefers a Core assignment that helps both the Core and Major minima", () => {
  const model = review.analyze(mscCs, [
    { category: "Major - Core", ects: 12 }, { category: "Major - Elective", ects: 8 },
  ]);
  const [best, alternative] = model.additions({ ects: 6 }, ["Free Electives", "Major - Core"], "all");
  assert.equal(best.category, "Major - Core");
  assert.equal(best.impact.find(x => x.label === "Major - Core").gain, 4);
  assert.equal(best.impact.find(x => x.label === "Major total").gain, 6);
  assert.equal(alternative.impact.some(x => x.label === "Major total"), false);
  const focused = model.additions({ ects: 6 }, ["Free Electives", "Major - Core"], "remainder");
  assert.equal(focused[0].category, "Free Electives");
  assert.equal(focused[0].focused, true);
});

test("reserves nested BSc Mathematics group credits once before counting a top-up", () => {
  const bsc = loadProgramme("eth-bsc-mathematics-2024.js");
  const model = review.analyze(bsc, [
    { category: "Core courses - pure mathematics", ects: 7 },
    { category: "Core courses - applied mathematics", ects: 7 },
    { category: "Core courses - further", ects: 7 },
    { category: "Electives (Wahlfächer)", ects: 9 },
  ]);
  assert.equal(gap(model, "group:Core courses total"), 0);
  assert.equal(gap(model, "group:Core courses and electives"), 0);
  assert.equal(gap(model, "remainder"), 16);
  const [next] = model.additions({ ects: 5 }, ["Electives (Wahlfächer)"], "all");
  assert.equal(next.impact.find(x => x.kind === "remainder").missing, 11);
});

test("enforces category caps, the one-course rule and the degree ceiling", () => {
  const model = review.analyze(mscCs, [
    { category: "Science in Perspective", ects: 5 }, { category: "Seminar", ects: 2 },
    { category: "Free Electives", ects: 120 },
  ]);
  assert.equal(model.additions({ ects: 2 }, ["Seminar", "Science in Perspective", "Master's Thesis"], "all").length, 0);
  assert.equal(model.additions({ ects: 4 }, ["Free Electives"], "all").length, 0);
});

test("surplus in a restricted category does not fill the eligible remainder", () => {
  const programme = { totalRequired: 12, categories: [{ key: "Core", req: 6 }, { key: "Elective" }],
    remainder: { credits: 6, allowedCategories: ["Elective"] } };
  const model = review.analyze(programme, [{ category: "Core", ects: 14 }]);
  assert.equal(gap(model, "remainder"), 6);
  assert.equal(model.additions({ ects: 5 }, ["Core"], "all")[0].impact.length, 0);
});

const dropPlan = {
  totalRequired: 10, categories: [{ key: "Core", req: 4 }, { key: "Focus" }, { key: "Extra" }],
  groups: [{ key: "Core and Focus", req: 8, members: ["Core", "Focus"] }],
  remainder: { credits: 2, allowedCategories: ["Extra"] },
};

const entry = (category, ects, status = "Open", course = {}) => ({ category, ects, status, course });

test("drops only ungraded excess without opening a gap and gives Open and Waitlist priority", () => {
  const core = entry("Core", 4), focus = entry("Focus", 4);
  const free = entry("Extra", 4), another = entry("Extra", 2, "Registered");
  const model = review.analyze(dropPlan, [core, focus, free, another]);
  assert.equal(model.removal(core), null);
  assert.equal(model.removal(focus), null);
  assert.equal(model.removal(entry("Extra", 5)), null);
  assert.equal(model.removal(entry("Extra", 2, "Completed")), null);
  assert.equal(model.removal(entry("Extra", 2, "Open", { mandatory: true })), null);
  assert.equal(model.removal(another, 5.5), null);
  const choices = [model.removal(another), model.removal(free), model.removal(entry("Extra", 2, "Waitlist"))];
  choices.sort(review.compareRank);
  assert.equal(choices.map(x => x.entry.status).join(","), "Open,Waitlist,Registered");
  assert.equal(choices[1].reduced, 0);
  const noExcess = review.analyze(dropPlan, [core, focus, another]);
  assert.equal(noExcess.removal(another), null);
});

test("dropping credits in an allowed category cannot reopen the eligible remainder", () => {
  const here = { ...dropPlan, categories: [...dropPlan.categories, { key: "Restricted" }] };
  const eligible = entry("Extra", 2);
  const model = review.analyze(here, [entry("Core", 4), entry("Focus", 4), eligible, entry("Restricted", 5)]);
  assert.equal(model.removal(eligible), null);
  assert.equal(model.removal(entry("Restricted", 5)).reduced, 5);
});
