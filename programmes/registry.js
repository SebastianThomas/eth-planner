/* Programme registry.
 *
 * Each programme file calls registerProgramme(<definition>). Definitions are plain
 * JSON-shaped data - they are wrapped in a .js file only so the page works straight
 * from file:// without a server (fetch() of a local .json is blocked by CORS).
 *
 * The page can also import a programme definition as JSON at runtime; the shape is
 * identical to what these files pass in, and to what "Download programme" produces.
 *
 * A definition describes a degree programme. It contains no personal data:
 * who you are, which major you chose and which courses you picked all live in
 * your own plan file, which the page keeps in localStorage and you export yourself.
 *
 * ---------------------------------------------------------------------------
 * SHAPE
 * ---------------------------------------------------------------------------
 * id                 unique slug
 * name               e.g. "MSc Computer Science"
 * institution        e.g. "ETH Zürich"
 * regulations        e.g. "Programme Regulations 2020"
 * degreeTitle        awarded title
 * sources[]          where the data came from (shown in the footer)
 * totalRequired      credits needed to graduate
 * maxAccreditable    ceiling on credits that may be accredited
 * finalProject       { category, credits, maxMissingAtStart }
 * majors[]           selectable majors (may be empty)
 * majorLabel         optional name for the major selector (for example, "Application area")
 * minors[]           selectable minors (may be empty)
 * minorAliases       optional map of former minor names to current names or "" if retired
 * courseAliases      optional map of retired course IDs to their replacements in this catalogue
 * examBlockCategories[]  categories whose courses are assessed as part of a block
 * categories[]       { key, req, max, note }
 * groups[]           { key, members[], req, note }   e.g. major core + elective >= 26
 * remainder          { credits, allowedCategories[] } - the credits topping the plan up to
 *                    totalRequired are restricted to these categories. Optional but common:
 *                    every ETH programme surveyed so far has one.
 * gradeAverage       { categories[] } - only these count toward the final grade.
 *                    Omit to average every graded course.
 * rules              { maxEctsPerSemester, maxOralsPerSemester, atMostOne[] }
 * catalogue[]        courses - see below
 *
 * A course:
 *   id, title, ects, sem ("HS"|"FS"|"BOTH"|"NA"), exam ("oral"|"written"|"none"|"?"),
 *   examDetail?, lect?, vvz?, vvzSem? (e.g. "2027S", semester of the VVZ ID), note?,
 *   flexEcts?: [min,max], mandatory?: true, passFail?: true,
 *   individualAssessment?: true (course exception within an exam-block category),
 *   counts: [ { cat, major?, minor? }, ... ]
 *   Zero ECTS is allowed for pass/fail units in a zero-credit category.
 *
 * `counts` is the key idea: a course may count in different categories depending on
 * which major or minor you picked. An entry with no `major`/`minor` applies always;
 * one with `major: "X"` applies only if X is your major. The page offers you exactly
 * the categories that your chosen major/minor make available.
 * `mandatory: true` auto-adds the course, fixes its category and prevents removal.
 */

(function (global) {
  global.PLANNER_PROGRAMMES = global.PLANNER_PROGRAMMES || [];
  global.registerProgramme = function (def) {
    if (!def || !def.id) { console.error("programme definition needs an id", def); return; }
    const i = global.PLANNER_PROGRAMMES.findIndex(p => p.id === def.id);
    if (i >= 0) global.PLANNER_PROGRAMMES[i] = def;
    else global.PLANNER_PROGRAMMES.push(def);
  };
})(window);
