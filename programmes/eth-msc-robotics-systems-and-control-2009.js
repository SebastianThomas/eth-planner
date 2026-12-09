/* ETH Zürich — MSc Robotics, Systems and Control, Studienreglement 2009
 * (RSETHZ 324.1.0300.40), with amendments through 2017.
 *
 * D-MAVT is the lead department, jointly with D-ITET and D-INFK. The regulation year
 * 2009 is INFERRED to be current: the official Study Guide of August 2025 still cites
 * "Program Regulations ... 2009" and no newer regulation was found.
 *
 * The ETH catalogue identifies core courses and selected multidisciplinary options.
 * The tutor-approved Learning Agreement determines the student's individual course selection.
 */
registerProgramme({
  id: "eth-msc-robotics-systems-and-control-2009",
  name: "MSc Robotics, Systems and Control",
  institution: "ETH Zürich (D-MAVT lead, with D-ITET and D-INFK)",
  regulations: "Studienreglement 2009 (RSETHZ 324.1.0300.40)",
  degreeTitle: "Master of Science ETH in Robotics, Systems and Control",
  sources: [
    "Study Guide MSc RSC, August 2025",
    "Studienreglement 2009, RSETHZ 324.1.0300.40 (credit table Art. 35)",
    "ETH course catalogue (VVZ), Autumn Semester 2026 and Spring Semester 2027",
  ],

  totalRequired: 90,
  maxAccreditable: 100,
  finalProject: { category: "Master's thesis", credits: 30, maxMissingAtStart: null },

  majors: [],
  minors: [],

  courseAliases: {"STUDIENARBEIT": "151-1014-00L", "INDUSTRIE-PRAXIS": "151-1090-00L", "MASTER-THESIS-RSC": "151-1016-00L"},

  categories: [
    { key: "Core courses (Kernfächer)", req: 36, max: null,
      note: "Must be graded, not pass/fail, and at Master's level. Chosen with the tutor and fixed in the Learning Agreement." },
    { key: "Multidisciplinary courses", req: 6, max: null,
      note: "Drawn from the D-MAVT, D-ITET and D-INFK catalogues. No language courses." },
    { key: "Science in Perspective (GESS)", req: 2, max: 4,
      note: "At most 4 ECTS are accreditable. At most 3 ECTS of language courses across the whole ETH bachelor and master." },
    { key: "Semester project (Studienarbeit)", req: 8, max: null,
      note: "About 6 weeks full-time, with report and presentation; graded. Must be passed before the thesis starts, and must be in a different area from it." },
    { key: "Industrial internship", req: 8, max: null,
      note: "At least 12 weeks in industry or a research lab outside a Swiss research or teaching institution. Graded pass/fail. MANDATORY." },
    { key: "Master's thesis", req: 30, max: null, note: "6 months full-time." },
    { key: "(not counted)", req: 0, max: null, note: "Parked - contributes to nothing." },
  ],

  groups: [],

  // 36 + 6 + 2 + 8 + 8 + 30 = 90 exactly. No free remainder in this programme.

  // Art. 38(2)b: the final grade averages ONLY these three categories.
  gradeAverage: {
    categories: ["Core courses (Kernfächer)", "Semester project (Studienarbeit)", "Master's thesis"],
  },

  rules: {
    maxEctsPerSemester: 34,
    maxOralsPerSemester: null,
    atMostOne: [],
    notes: [
      "The final grade is the credit-weighted average of the core courses, the semester project and the Master's thesis ONLY. Multidisciplinary courses, Science in Perspective and the internship do not affect it.",
      "The tutor system is mandatory: there is no admission without a tutor's commitment. The tutor and student agree an individual Learning Agreement covering the core and multidisciplinary courses, and it is binding.",
      "Thesis admission requires the Bachelor's degree complete, admission conditions met, at least 28 ECTS of core courses, and the semester project passed with its 8 credits earned.",
      "At least 60 ECTS must be earned at ETH Zürich — equivalently, at most 30 mobility credits are accreditable. The planner cannot check where a credit was earned; verify by hand.",
      "The internship may be done BEFORE starting the Master's (this is recommended) but only counts if completed after all Bachelor credits were earned. It may be split once and must be finished before the diploma application. A recognised university-of-applied-sciences internship can be credited here.",
      "Three departments feed the course lists; D-MAVT assigns all learning units to categories in consultation with D-ITET and D-INFK.",
      "Standard duration 3 semesters; maximum 3 years. 'Passed with distinction' at an overall average of at least 5.75.",
    ],
  },

  // HS2026/FS2027 entries follow the published VVZ sections. Confirm older entries
  // and additional options against the Learning Agreement.
  catalogue: [
    // ------------------------------------------------------------ Earlier catalogue entries
    { id: "151-0591-00L", title: "Control Systems I", ects: 4, sem: "HS", exam: "written",
      examDetail: "Session exam, written 150'", lect: "E. Frazzoli", vvz: 203378, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0563-01L", title: "Dynamic Programming and Optimal Control", ects: 4, sem: "HS", exam: "written",
      examDetail: "Session exam, written 150'", lect: "R. D'Andrea", vvz: 203945, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    {"id":"151-0593-00L","title":"Embedded Control Systems","ects":4,"sem":"HS","exam":"?","examDetail":"Graded semester performance; no further published breakdown","lect":"C. Onder, M. Schmid Daners","vvz":203755,"periodicity":"non-recurring","note":"VVZ 2026W notice: this course is offered for the last time in Autumn Semester 2026.","counts":[{"cat":"Core courses (Kernfächer)"}]},
    { id: "151-0660-00L", title: "Model Predictive Control", ects: 4, sem: "HS", exam: "written",
      examDetail: "Session exam, written 120'", lect: "M. Zeilinger", vvz: 206498, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0851-00L", title: "Robot Dynamics", ects: 4, sem: "HS", exam: "written",
      examDetail: "Session exam, written 120'", lect: "M. Hutter, S. Leutenegger", vvz: 203486, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0566-00L", title: "Recursive Estimation", ects: 4, sem: "FS", exam: "written",
      examDetail: "Session exam, written 150'", lect: "R. D'Andrea", vvz: 198295, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0854-00L", title: "Autonomous Mobile Robots", ects: 5, sem: "FS", exam: "written",
      examDetail: "Session exam, written 120'", lect: "S. Leutenegger", vvz: 197909, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "227-0225-00L", title: "Linear System Theory", ects: 6, sem: "HS", exam: "written",
      examDetail: "Session exam, written 120'", lect: "J. Lygeros, A. Tsiamis", vvz: 204169, periodicity: "yearly",
      note: "D-ITET course; foundational for control theory, commonly taken as a Kernfach.",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0532-00L", title: "Nonlinear Dynamics and Chaos I", ects: 4, sem: "HS", exam: "written",
      examDetail: "End-of-semester exam, written 120'", lect: "G. Haller", vvz: 203917, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },
    { id: "151-0575-01L", title: "Signals and Systems", ects: 4, sem: "HS", exam: "written",
      examDetail: "Session exam, written 150'", lect: "A. Carron", vvz: 203054, periodicity: "yearly",
      counts: [{ cat: "Core courses (Kernfächer)" }] },

    {"id":"227-0447-00L","title":"Image Analysis and Computer Vision","ects":6,"sem":"HS","exam":"written","examDetail":"Session exam, written 120'","lect":"E. Konukoglu, E. Erdil","vvz":203811,"periodicity":"yearly","note":"D-ITET course.","counts":[{"cat":"Core courses (Kernfächer)"}]},
    { id: "263-3210-00L", title: "Deep Learning", ects: 8, sem: "HS", exam: "written",
      examDetail: "Session exam, written 120'", lect: "G. R. Obozinski, F. Perez Cruz", vvz: 203295, periodicity: "yearly",
      note: "D-INFK course.", counts: [{ cat: "Multidisciplinary courses" }] },
    {"id":"263-5210-00L","title":"Probabilistic Artificial Intelligence","ects":8,"sem":"HS","exam":"written","examDetail":"Session exam, written 120'","lect":"A. Krause","vvz":204292,"periodicity":"yearly","note":"D-INFK course.","counts":[{"cat":"Core courses (Kernfächer)"}]},
    {"id":"252-0535-00L","title":"Advanced Machine Learning","ects":10,"sem":"HS","exam":"written","examDetail":"Session exam, written 180'","lect":"J. M. Buhmann, C. Cotrini Jimenez","vvz":203151,"periodicity":"yearly","note":"D-INFK course.","counts":[{"cat":"Core courses (Kernfächer)"}]},
    { id: "227-0104-00L", title: "Communication and Detection Theory", ects: 6, sem: "FS", exam: "written",
      examDetail: "Session exam, written 180'", lect: "A. Lapidoth", vvz: 198858, periodicity: "yearly",
      note: "D-ITET course.", counts: [{ cat: "Multidisciplinary courses" }] },

    // ------------------------------------------------------------ semester project / internship / thesis
    {"id":"151-1014-00L","title":"Semester Project Robotics, Systems and Control","ects":8,"sem":"BOTH","exam":"?","counts":[{"cat":"Semester project (Studienarbeit)"}],"vvz":208977,"vvzSem":"2027S","lect":"Supervisors","examDetail":"Graded semester performance","periodicity":"every-semester","mandatory":true},
    {"id":"151-1090-00L","title":"Industrial Internship","ects":8,"sem":"BOTH","exam":"none","counts":[{"cat":"Industrial internship"}],"vvz":208348,"vvzSem":"2027S","lect":"external organisers","examDetail":"Pass/fail industry experience. No exam.","passFail":true,"periodicity":"every-semester","mandatory":true},
    {"id":"151-1016-00L","title":"Master's Thesis Robotics, Systems and Control","ects":30,"sem":"BOTH","exam":"?","counts":[{"cat":"Master's thesis"}],"vvz":207799,"vvzSem":"2027S","lect":"Supervisors","examDetail":"Graded semester performance","periodicity":"every-semester","mandatory":true,"note":"6 months full-time. Gate: Bachelor's degree complete, admission conditions met, ≥28 ECTS of core courses, and the Semester Project passed with its 8 credits earned."},
  
    // ------------------------------------------------------------ Science in Perspective (GESS)
    // Reused from the D-INFK-recommended GESS Type B list, already VVZ-verified in eth-msc-computer-science-2020.js.
    {"id":"363-0311-00L","title":"AI Implementation & Risk: The Human Factor","ects":3,"sem":"HS","exam":"oral","vvz":203795,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Team report and presentation (60%) and an individual paper (40%).","vvzSem":"2026W"},
    {"id":"851-0101-86L","title":"Complex Social Systems: Modeling Agents, Learning, and Games","ects":3,"sem":"HS","exam":"?","vvz":204250,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0125-65L","title":"A Sampler of Histories and Philosophies of Mathematics","ects":3,"sem":"FS","exam":"none","vvz":200427,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Weekly coursework tasks and possible credit for class discussion.","vvzSem":"2026S"},
    {"id":"851-0252-13L","title":"Network Modeling","ects":3,"sem":"FS","exam":"?","vvz":200272,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0271-00L","title":"Neuroaesthetics - Exploring the Science of Aesthetic Experience","ects":2,"sem":"HS","exam":"?","vvz":206298,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0272-00L","title":"The Cutting Edge of Social Brain Imaging","ects":2,"sem":"HS","exam":"?","vvz":206278,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0390-00L","title":"Human-Centered IT Security and Privacy","ects":3,"sem":"FS","exam":"?","vvz":200275,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0391-00L","title":"Human-Centered Security & Privacy Lab","ects":3,"sem":"HS","exam":"oral","vvz":204453,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Graded milestone presentations and final project report.","vvzSem":"2026W"},
    {"id":"851-0453-00L","title":"Artificial Intelligence and Human Values","ects":3,"sem":"HS","exam":"?","vvz":204308,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0467-00L","title":"From Traffic Modeling to Smart Cities and Digital Democracies","ects":3,"sem":"HS","exam":"oral","vvz":202706,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Seminar participation and a presentation of about 20 minutes.","vvzSem":"2026W"},
    {"id":"851-0557-00L","title":"Soccer Analytics","ects":3,"sem":"FS","exam":"?","vvz":199148,"counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0562-00L","title":"Correspondence, Meeting Minutes, and Access Apps. Contemporary History of Knowledge and Media","ects":3,"sem":"HS","exam":"?","vvz":205704,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0585-38L","title":"Data Science in Techno-Socio-Economic Systems","ects":3,"sem":"FS","exam":"?","vvz":199597,"counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0691-00L","title":"Human-Centered AI for Social Good: Peace, Health, Climate","ects":3,"sem":"FS","exam":"?","vvz":199891,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0727-01L","title":"Telecommunications Law","ects":2,"sem":"FS","exam":"written","vvz":198191,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"End-of-semester exam, written 60 minutes","periodicity":"yearly"},
    {"id":"851-0727-02L","title":"E-Business-Law","ects":2,"sem":"HS","exam":"written","vvz":203846,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"End-of-semester exam, written 90 minutes","periodicity":"yearly"},
    {"id":"851-0732-03L","title":"Intellectual Property: An Introduction","ects":2,"sem":"FS","exam":"written","vvz":198046,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"End-of-semester exam, written 60 minutes","periodicity":"yearly"},
    {"id":"851-0732-06L","title":"Law & Tech","ects":3,"sem":"HS","exam":"?","vvz":202633,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0735-14L","title":"Seminar Business Law: AI Projects","ects":2,"sem":"FS","exam":"?","vvz":198471,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0738-00L","title":"Intellectual Property: Introduction","ects":2,"sem":"FS","exam":"written","vvz":199917,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"45-minute written multiple-choice test in the final class.","vvzSem":"2026S"},
    {"id":"851-0739-01L","title":"Language Models for Law and Social Science","ects":3,"sem":"FS","exam":"?","vvz":198000,"counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0740-00L","title":"AI, Law, and Policy","ects":3,"sem":"FS","exam":"oral","vvz":198363,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Reading presentation and discussion, short written comments, attendance and participation.","vvzSem":"2026S"},
    {"id":"851-0742-00L","title":"Contract Design I","ects":3,"sem":"HS","exam":"none","vvz":204055,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Computer-based quizzes and take-home questions.","vvzSem":"2026W"},
    {"id":"851-0745-00L","title":"Ethics Workshop: The Impact of Digital Life on Society","ects":2,"sem":"HS","exam":"?","vvz":203657,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"860-0024-00L","title":"Digital Society: Ethical, Societal and Economic Challenges","ects":3,"sem":"FS","exam":"oral","vvz":198289,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Presentation and discussion of the ethical implications of a selected technology.","vvzSem":"2026S"},
    {"id":"871-0270-00L","title":"Mind Meets Machine: Cognitive and Social Perspectives on Social Robotics","ects":2,"sem":"FS","exam":"?","vvz":199671,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},

    // Additional course units from the ETH VVZ programme lists, HS2026 / FS2027.
    {"id":"103-1100-00L","title":"Computer Vision and Artificial Intelligence for Autonomous Cars","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204677,"vvzSem":"2026W","lect":"C. Sakaridis","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"151-0306-00L","title":"Virtual Reality","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208328,"vvzSem":"2027S","lect":"M. Lutfallah","examDetail":"End-of-semester exam, written 120 minutes","periodicity":"yearly"},
    {"id":"151-0323-00L","title":"Hands-on Self-Driving Cars with Duckietown","ects":4,"sem":"NA","exam":"none","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204496,"vvzSem":"2026W","examDetail":"Hardware and software exercises during the semester (assessment of the listed, inactive offering).","note":"Listed in the VVZ as not taking place in HS26. Places are limited. See the VVZ for enrolment details."},
    {"id":"151-0325-00L","title":"Planning and Decision Making for Autonomous Robots","ects":4,"sem":"HS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204342,"vvzSem":"2026W","lect":"E. Frazzoli","examDetail":"Graded semester performance","periodicity":"non-recurring","note":"The VVZ identifies HS26 as the final offering."},
    {"id":"151-0371-00L","title":"Advanced Model Predictive Control","ects":4,"sem":"NA","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204044,"vvzSem":"2026W","lect":"M. Zeilinger","examDetail":"Session exam, oral 20 minutes (assessment of the listed, inactive offering).","note":"Listed in the VVZ as not taking place in HS26. Places are limited. See the VVZ for enrolment details."},
    {"id":"151-0534-00L","title":"Advanced Dynamics","ects":4,"sem":"FS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208652,"vvzSem":"2027S","lect":"P. Tiso","examDetail":"Session exam, oral 30 minutes","periodicity":"yearly"},
    {"id":"151-0604-00L","title":"Microrobotics","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":210018,"vvzSem":"2027S","lect":"B. Nelson , Q. Boehler","examDetail":"End-of-semester exam, written 90 minutes","periodicity":"yearly"},
    {"id":"151-0615-00L","title":"Real-World Robotics - A Hands-On Project Class","ects":4,"sem":"HS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202855,"vvzSem":"2026W","lect":"R. Katzschmann","examDetail":"Graded semester performance","periodicity":"yearly","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"151-0623-00L","title":"ETH Zurich Distinguished Seminar in Robotics, Systems and Controls","ects":1,"sem":"HS","exam":"none","counts":[{"cat":"Multidisciplinary courses"}],"vvz":204433,"vvzSem":"2026W","lect":"R. Katzschmann , H. Bai , C. Menon , S. Pané Vidal , R. Siegwart","examDetail":"Pass/fail based on attendance at all seminar sessions.","passFail":true,"periodicity":"yearly"},
    {"id":"151-0630-00L","title":"Nanorobotics","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208028,"vvzSem":"2027S","lect":"S. Pané Vidal","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"151-0632-00L","title":"Vision Algorithms for Mobile Robotics (University of Zurich)","ects":6,"sem":"HS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":203373,"vvzSem":"2026W","lect":"D. Scaramuzza","examDetail":"Graded semester performance","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"151-0634-00L","title":"Perception and Learning for Robotics","ects":4,"sem":"FS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":207655,"vvzSem":"2027S","lect":"C. D. Cadena Lerma , A. Cramariuc","examDetail":"Project (30%), presentations (20%), final poster presentation (20%) and project report (30%).","periodicity":"yearly","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"151-0636-00L","title":"Soft and Biohybrid Robotics","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":207806,"vvzSem":"2027S","lect":"R. Katzschmann","examDetail":"End-of-semester exam, written 120 minutes","periodicity":"yearly"},
    {"id":"151-0654-00L","title":"Surgical and Interventional Robotics","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":210021,"vvzSem":"2027S","lect":"Q. Boehler","examDetail":"End-of-semester exam, written 90 minutes","periodicity":"yearly"},
    {"id":"151-1115-00L","title":"Aircraft Aerodynamics and Flight Mechanics","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208231,"vvzSem":"2027S","lect":"M. Immer","examDetail":"Session exam, written 90 minutes","periodicity":"yearly"},
    {"id":"151-1116-00L","title":"Introduction to Aircraft and Car Aerodynamics","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202793,"vvzSem":"2026W","lect":"M. Immer , F. Schröder-Pernet","examDetail":"Session exam, written 90 minutes","periodicity":"yearly"},
    {"id":"151-9062-00L","title":"Robotics Summer School","ects":1,"sem":"FS","exam":"?","counts":[{"cat":"Multidisciplinary courses"}],"vvz":209227,"vvzSem":"2027S","lect":"C. D. Cadena Lerma , M. Hutter","examDetail":"Ungraded semester performance","passFail":true,"periodicity":"yearly","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"151-9904-00L","title":"Applied Category Theory for Engineering II","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":209375,"vvzSem":"2027S","lect":"J. Lorand","examDetail":"Graded homework and short written exams during the semester.","periodicity":"non-recurring","note":"The VVZ identifies FS27 as the final offering."},
    {"id":"151-9905-00L","title":"Applied Category Theory for Engineering I","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204498,"vvzSem":"2026W","lect":"J. Lorand","examDetail":"Homework (70%) and two in-semester written exams (10% and 20%).","periodicity":"non-recurring","note":"The VVZ identifies HS26 as the final offering."},
    {"id":"227-0102-00L","title":"Discrete Event Systems","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202561,"vvzSem":"2026W","lect":"L. Vanbever , L. Josipovic","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0124-00L","title":"Embedded Systems","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":204662,"vvzSem":"2026W","lect":"M. Magno","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0207-00L","title":"Nonlinear Systems and Control","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208653,"vvzSem":"2027S","lect":"E. Gallestey Alvarez , R. Soloperto","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0216-00L","title":"Computational Control","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208671,"vvzSem":"2027S","lect":"S. Bolognani","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0247-00L","title":"Power Electronic Systems I","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":203785,"vvzSem":"2026W","lect":"J. Biela , F. Krismer","examDetail":"Session exam, written 150 minutes","periodicity":"yearly"},
    {"id":"227-0518-10L","title":"Design and Control of Electric Machines","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":207909,"vvzSem":"2027S","lect":"D. Bortis","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0526-00L","title":"Power System Analysis","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202895,"vvzSem":"2026W","lect":"G. Hug , G. Valverde Mora","examDetail":"Session exam, written 180 minutes","periodicity":"yearly"},
    {"id":"227-0528-00L","title":"Power System Dynamics and Control","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208622,"vvzSem":"2027S","lect":"G. Valverde Mora","examDetail":"Session exam, written 180 minutes","periodicity":"yearly"},
    {"id":"227-0690-11L","title":"Large-Scale Convex Optimization","ects":4,"sem":"FS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":207614,"vvzSem":"2027S","lect":"F. Dörfler","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"227-0690-12L","title":"Advanced Topics in Control","ects":4,"sem":"FS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208737,"vvzSem":"2027S","lect":"L. Lindemann","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"227-0697-00L","title":"Industrial Process Control","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202554,"vvzSem":"2026W","lect":"A. Horch , C. Ganz","examDetail":"Session exam, written 90 minutes","periodicity":"yearly"},
    {"id":"252-0220-00L","title":"Introduction to Machine Learning","ects":8,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208537,"vvzSem":"2027S","lect":"A. Krause , C. Mendler-Dünner","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"252-0312-00L","title":"Mobile Health and Activity Monitoring","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208234,"vvzSem":"2027S","lect":"C. Holz","examDetail":"End-of-semester exam, written 90 minutes","periodicity":"yearly"},
    {"id":"252-0579-00L","title":"3D Vision","ects":5,"sem":"FS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208912,"vvzSem":"2027S","lect":"M. Pollefeys , D. B. Baráth","examDetail":"Paper presentation (25%) and project report and presentation or demo (75%).","periodicity":"yearly"},
    {"id":"252-3110-00L","title":"Human Computer Interaction","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202802,"vvzSem":"2026W","lect":"C. Holz , A. Wang","examDetail":"End-of-semester exam, written 120 minutes","periodicity":"yearly"},
    {"id":"263-5807-00L","title":"Computational Models of Motion","ects":8,"sem":"FS","exam":"?","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":208102,"vvzSem":"2027S","lect":"S. Coros , B. Thomaszewski","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"263-5902-00L","title":"Computer Vision","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":203896,"vvzSem":"2026W","lect":"M. Pollefeys , S. Tang , S. Prokudin","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"263-5905-00L","title":"Mixed Reality","ects":5,"sem":"HS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":202772,"vvzSem":"2026W","lect":"Z. Bauer , C. Holz , M. Pollefeys","examDetail":"Paper presentation (25%) and project report and presentation or demo (75%).","periodicity":"yearly"},
    {"id":"327-2149-00L","title":"Robotic Materials","ects":6,"sem":"HS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":203397,"vvzSem":"2026W","lect":"H. Bai","examDetail":"Group robotics project including report and presentation (50%), and individual lab reports (50%).","periodicity":"yearly","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"376-1217-00L","title":"Rehabilitation Engineering I: Motor Functions","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":207542,"vvzSem":"2027S","lect":"R. Riener , C. E. Awai","examDetail":"Session exam, written 60 minutes","periodicity":"yearly"},
    {"id":"376-1504-00L","title":"Physical Human Robot Interaction (pHRI)","ects":4,"sem":"HS","exam":"oral","counts":[{"cat":"Core courses (Kernfächer)"}],"vvz":203278,"vvzSem":"2026W","lect":"O. Lambercy , P. Wolf","examDetail":"Session exam, oral 30 minutes","periodicity":"yearly"},
    {"id":"376-1668-00L","title":"Distinguished Lecture Series on Engineering with Living Materials","ects":1,"sem":"FS","exam":"none","counts":[{"cat":"Multidisciplinary courses"}],"vvz":208928,"vvzSem":"2027S","lect":"X.‑H. Qin , E. Chatzi","examDetail":"Pass/fail based on at least 80% attendance and active participation.","passFail":true,"periodicity":"yearly"},
],
});
