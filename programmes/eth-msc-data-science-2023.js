/* ETH Zürich — MSc Data Science, Studienreglement 2023 (RSETHZ 324.1.1600.21).
 * Leading house D-INFK, jointly with D-MATH and D-ITET. For students starting
 * Autumn Semester 2023 or later. Numbers from the binding Reglement (Art. 14, 19-20, 30-32).
 *
 * CAUTION: an obsolete "Appendix to Programme Regulations 2017" is still served from the
 * same D-INFK folder with different numbers. It does not apply to the 2023 cohort.
 *
 */
registerProgramme({
  id: "eth-msc-data-science-2023",
  name: "MSc Data Science",
  institution: "ETH Zürich",
  regulations: "Studienreglement 2023 (RSETHZ 324.1.1600.21)",
  degreeTitle: "Master of Science ETH in Data Science",
  sources: [
    "Studienreglement 2023, RSETHZ 324.1.1600.21 (credit table Art. 31)",
    "Appendix 1 to the Regulations 2023, 13.10.2022 (admission profile)",
    "ETH course catalogue (VVZ), 2023 regulations, Autumn Semester 2026 and Spring Semester 2027",
  ],

  totalRequired: 120,
  maxAccreditable: 130,
  finalProject: { category: "Master's thesis", credits: 30, maxMissingAtStart: 8 },

  majors: [],
  minors: [],

  courseAliases: {
    "DS-PROJECT-COURSE": "263-3300-10L",
    "MSC-DS-THESIS": "261-0800-00L",
    "701-0023-00": "701-0023-00L",
    "701-0473-00": "701-0473-00L",
    "701-1222-00": "701-1222-00L",
    "701-1251-00": "701-1251-00L",
    "701-1252-00": "701-1252-00L",
    "851-0732-06": "851-0732-06L",
    "851-0739-01": "851-0739-01L",
    "851-0760-00": "851-0760-00L",
    "851-0763-00": "851-0763-00L",
    "860-0033-00": "860-0033-00L",
  },

  categories: [
    { key: "Core courses - Data Analysis", req: 16, max: null },
    { key: "Core courses - Data Management and Data Processing", req: 16, max: null },
    { key: "Electives - subject-specific", req: 20, max: null },
    { key: "Electives - interdisciplinary", req: 8, max: null },
    { key: "Data Science project course", req: 10, max: 10,
      note: "The practical component. There is no separate internship requirement in this programme." },
    { key: "Seminar", req: 2, max: 2 },
    { key: "Science in Perspective (GESS)", req: 2, max: null },
    { key: "Master's thesis", req: 30, max: 30,
      note: "28 weeks full-time (26 + 2). Minimum grade 4.0." },
    { key: "(not counted)", req: 0, max: null, note: "Parked - contributes to nothing." },
  ],

  groups: [
    { key: "Core courses total", members: ["Core courses - Data Analysis",
        "Core courses - Data Management and Data Processing"], req: 32 },
    { key: "Electives total", members: ["Electives - subject-specific",
        "Electives - interdisciplinary"], req: 28 },
  ],

  // minima 104, no group excess; remainder 16 -> 120
  remainder: {
    credits: 16,
    allowedCategories: ["Core courses - Data Analysis", "Core courses - Data Management and Data Processing",
                        "Electives - subject-specific", "Electives - interdisciplinary"],
  },

  rules: {
    maxEctsPerSemester: 34,
    maxOralsPerSemester: null,
    atMostOne: [{ category: "Seminar", note: "One seminar." }],
    notes: [
      "Art. 31(2): the 16 credits still missing up to 120 may only be earned in the core-course or elective categories.",
      "Thesis admission (Art. 30(2)) is unusually strict: the Bachelor's degree complete, all admission conditions fulfilled, and within the Master at least 32 core credits, at least 28 elective credits, the full 10-credit project course, AND at least 82 credits across categories a-e. The 8-credit allowance shown here is derived (those categories hold at most 90), not stated verbatim.",
      "The individual study plan agreed with an assigned mentor is BINDING: only units listed in it count toward the degree (Art. 13(6)).",
      "Mobility is possible from the second semester, at most 30 ECTS. Students whose Bachelor's is not from ETH cannot join an ETH exchange programme and cannot credit individual mobility stays.",
      "At most 20 ECTS earned at ETH before the Master's may be credited; no other transfer from prior study.",
      "Standard study time 2 years; maximum 4 years, extendable by one or two semesters if admitted with 21-60 ECTS of conditions.",
      "Teaching language is English.",
    ],
  },

  // Catalogue sources:
  // - Tentative Course Catalogue - Regulations 2023 (D-INFK, "Course_Catalog_Reg_2023.pdf",
  //   June 2026 edition): Core Courses (Data Analysis / Data Management and Processing) and
  //   Subject-specific Electives split by department (D-INFK/D-ITET/D-MATH/Others), Seminar,
  //   Science in Perspective.
  // - Data Science Study Guide (Study_Guide_MSc_DS_Content.pdf): confirms the sub-minima
  //   (Data Analysis >=16 split Information&Learning>=8/Statistics>=8; Data Management>=16)
  //   and that Interdisciplinary Electives are an open per-application-area pool published
  //   separately at inf.ethz.ch/ds-electives (courses worth >=8 ECTS, >=2 courses, from ONE
  //   chosen area, tutor-approved). The site (fetched 2026-09-15) names 11 application areas,
  //   each with its own PDF course compilation; five representative areas (Computational
  //   Biology/Bioinformatics/Biomedicine, Finance and Insurance, Social Networks, Weather and
  //   Climate Systems, Law/Policy/Innovation) are enumerated below under "Electives -
  //   interdisciplinary", mirroring how MSc CS enumerates ~90 example courses for its
  //   similarly open-ended Free Electives category. Not exhaustive - see the block comment
  //   above that category for the six areas NOT enumerated.
  // - Assessment modes come from per-course VVZ pages and earlier verified catalogue
  //   entries. A question mark indicates that the mode could not be confirmed.
  catalogue: [
    // ------------------------------------------------------------ Core: Data Analysis
    { id: "252-0535-00L", title: "Advanced Machine Learning", ects: 10, sem: "HS", exam: "written",
      examDetail: "Session exam, written 180' (70%) + mandatory practical projects (30%); the projects must be passed to sit the exam",
      periodicity: "yearly", note: "exam/ects reused from the verified MSc CS entry (same course).",
      counts: [{ cat: "Core courses - Data Analysis" }] },
    {"id":"263-5210-00L","title":"Probabilistic Artificial Intelligence","ects":8,"sem":"HS","exam":"written","periodicity":"yearly","counts":[{"cat":"Core courses - Data Analysis"}],"examDetail":"Session exam, written 120 minutes","vvz":204292},
    { id: "401-4944-20L", title: "Mathematics of Data Science", ects: 8, sem: "HS", exam: "written",
      examDetail: "Session exam, written 180'; optional bonus up to +0.25 from participation and homework",
      periodicity: "yearly", note: "exam reused from the verified MSc CS entry (same course).",
      counts: [{ cat: "Core courses - Data Analysis" }] },
    {"id":"227-0434-10L","title":"Mathematics of Information","ects":9,"sem":"FS","exam":"written","counts":[{"cat":"Core courses - Data Analysis"}],"examDetail":"Session exam, written 180 minutes","vvz":208539,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"401-3632-00L","title":"Computational Statistics","ects":8,"sem":"FS","exam":"written","counts":[{"cat":"Core courses - Data Analysis"}],"examDetail":"Session exam, written 180 minutes","vvz":208779,"vvzSem":"2027S","periodicity":"yearly"},

    // ------------------------------------------------------------ Core: Data Management and Processing
    {"id":"263-3010-00L","title":"Big Data","ects":10,"sem":"HS","exam":"written","counts":[{"cat":"Core courses - Data Management and Data Processing"}],"examDetail":"Session exam, written 180 minutes","vvz":203431,"periodicity":"yearly"},
    {"id":"263-3845-00L","title":"Data Management Systems","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Core courses - Data Management and Data Processing"}],"examDetail":"Session exam, written 180 minutes","vvz":204075,"periodicity":"yearly"},
    { id: "263-4500-00L", title: "Advanced Algorithms", ects: 9, sem: "HS", exam: "oral",
      examDetail: "Session exam, oral 25' open-book (50%) + 2 graded homeworks (50%)",
      periodicity: "yearly", note: "exam reused from the verified MSc CS entry (same course).",
      counts: [{ cat: "Core courses - Data Management and Data Processing" }] },
    { id: "261-5110-00L", title: "Optimization for Data Science", ects: 10, sem: "HS", exam: "written",
      examDetail: "Session exam, written 180' (60%) + two 1h in-class quizzes (20% each); optional open-problem report, bonus up to +0.25",
      periodicity: "yearly", note: "exam reused from the verified MSc CS entry (same course); the department catalogue also lists a spring offering.",
      counts: [{ cat: "Core courses - Data Management and Data Processing" }] },
    { id: "263-4508-00L", title: "Algorithmic Foundations of Data Science", ects: 10, sem: "FS", exam: "written",
      examDetail: "Session exam, written 240' (70%) + 2 graded homeworks (30%)",
      periodicity: "yearly", note: "exam reused from the verified MSc CS entry (same course).",
      counts: [{ cat: "Core courses - Data Management and Data Processing" }] },

    // ------------------------------------------------------------ Subject-specific electives - D-INFK
    {"id":"261-5130-00L","title":"Research in Data Science","ects":6,"sem":"BOTH","exam":"?","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"263-5059-00L","title":"Large-Scale AI Engineering","ects":3,"sem":"BOTH","exam":"?","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"252-3005-00L","title":"Natural Language Processing","ects":7,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 180 minutes","vvz":204564,"periodicity":"yearly"},
    {"id":"263-2400-00L","title":"Reliable and Trustworthy Artificial Intelligence","ects":6,"sem":"HS","exam":"written","examDetail":"Session exam, written 180' (70%) + mandatory project work (30%); two A4 pages of aids permitted","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"263-3210-00L","title":"Deep Learning","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":203295,"periodicity":"yearly"},
    {"id":"263-5005-00L","title":"Artificial Intelligence in Education","ects":3,"sem":"HS","exam":"oral","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Class participation, paper presentations and problem sets.","vvz":203445,"vvzSem":"2026W"},
    {"id":"263-5056-00L","title":"Applications of Deep Learning on Graphs","ects":4,"sem":"HS","exam":"oral","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"120-minute written session exam (60%), with a graded project and paper presentation (40%).","vvz":175921,"vvzSem":"2023W","note":"Assessment source: VVZ and the ETH course page for HS23."},
    {"id":"263-5300-00L","title":"Guarantees for Machine Learning","ects":7,"sem":"HS","exam":"oral","examDetail":"Graded semester performance: oral midterm (60%) + course project (40%) + mandatory pass/fail homework","note":"No session exam - the midterm is oral. Exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"263-5351-00L","title":"Machine Learning for Genomics","ects":6,"sem":"HS","exam":"written","note":"Listed by the DS catalogue under a mistyped code shared with a D-ITET course; this is the correct code, cross-checked against the MSc CS catalogue. Also listed under the Computational Biology, Bioinformatics and Biomedicine interdisciplinary-elective compilation.","counts":[{"cat":"Electives - subject-specific"},{"cat":"Electives - interdisciplinary"}],"examDetail":"End-of-semester exam, written 180 minutes","vvz":204520,"periodicity":"yearly"},
    {"id":"263-5902-00L","title":"Computer Vision","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":203896,"periodicity":"yearly"},
    {"id":"263-0008-00L","title":"Computational Intelligence Lab","ects":8,"sem":"FS","exam":"written","examDetail":"End-of-semester exam, written 180' (70%) + project (30%, must be passed)","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"263-3855-00L","title":"Cloud Computing Architecture","ects":9,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"End-of-semester exam, written 180 minutes","vvz":209363,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"263-4510-00L","title":"Introduction to Topological Data Analysis","ects":8,"sem":"FS","exam":"oral","examDetail":"2 graded homeworks (40%) + oral 30' with 30' preparation (60%)","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"263-5000-00L","title":"Computational Semantics for Natural Language Processing","ects":6,"sem":"FS","exam":"oral","note":"Not offered in 2026 per the department's tentative catalogue. Assessment source: VVZ FS25.","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Exercises (40%), project (50%) and participation including a paper presentation (10%).","vvz":188371,"vvzSem":"2025S"},
    {"id":"263-5051-00L","title":"AI Center Projects in Machine Learning","ects":4,"sem":"FS","exam":"none","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Pass/fail group project.","vvz":197876,"vvzSem":"2026S","passFail":true},
    {"id":"263-5354-00L","title":"Large Language Models","ects":8,"sem":"FS","exam":"written","note":"The DS catalogue mistypes this as 263-5353-00; corrected against the MSc CS catalogue.","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 180 minutes","vvz":208714,"vvzSem":"2027S","periodicity":"yearly"},

    // ------------------------------------------------------------ Subject-specific electives - D-ITET
    {"id":"227-0155-00L","title":"Machine Learning on Microcontrollers","ects":6,"sem":"BOTH","exam":"none","note":"Not offered in AS 2026 per the department's tentative catalogue.","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"The VVZ bases the final grade on project work.","vvz":207616,"vvzSem":"2027S"},
    {"id":"227-0417-00L","title":"Information Theory I","ects":6,"sem":"HS","exam":"written","examDetail":"Session exam, written 180'","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"227-0560-00L","title":"Computer Vision and Artificial Intelligence for Autonomous Cars","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":194653,"vvzSem":"2025W","note":"Assessment source: VVZ HS25."},
    {"id":"227-0689-00L","title":"System Identification","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Final written exam, 180 min (50%) and final project (50%).","vvz":193513,"vvzSem":"2025W","note":"Assessment source: VVZ HS25."},
    {"id":"227-0150-00L","title":"Systems-on-Chip for Data Analytics and Machine Learning","ects":6,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, oral 30 minutes","vvz":207543,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"227-0427-10L","title":"Model-Based Estimation and Signal Analysis","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 180 minutes","vvz":187072,"vvzSem":"2025S","note":"Assessment source: VVZ FS25."},
    {"id":"227-0420-00L","title":"Information Theory II","ects":6,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, oral 30 minutes","vvz":208624,"vvzSem":"2027S","periodicity":"two-yearly"},
    {"id":"227-0432-00L","title":"Learning, Classification, and Compression","ects":4,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, oral 30 minutes","vvz":207509,"vvzSem":"2027S","periodicity":"yearly"},

    // ------------------------------------------------------------ Subject-specific electives - D-MATH
    {"id":"401-0625-01L","title":"Applied Analysis of Variance and Experimental Design","ects":5,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":203631,"periodicity":"yearly"},
    {"id":"401-3054-14L","title":"Probabilistic Methods in Combinatorics","ects":5,"sem":"HS","exam":"written","examDetail":"Session exam, written 180'; printed lecture notes permitted. No coursework.","periodicity":"two-yearly","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"401-3055-64L","title":"Algebraic Methods in Combinatorics","ects":5,"sem":"HS","exam":"written","examDetail":"Session exam, written 180'; printed lecture notes permitted. No coursework.","note":"Did not take place in HS 2026; exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"401-3601-00L","title":"Probability Theory","ects":9,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":204087,"periodicity":"yearly"},
    {"id":"401-3622-00L","title":"Statistical Modelling","ects":7,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":203951,"periodicity":"yearly"},
    {"id":"401-3621-00L","title":"Fundamentals of Mathematical Statistics","ects":9,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 180 minutes","vvz":203424,"periodicity":"yearly"},
    {"id":"401-4623-00L","title":"Time Series Analysis","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":204244,"periodicity":"two-yearly"},
    {"id":"401-4632-15L","title":"Causality","ects":5,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":202819,"periodicity":"yearly"},
    {"id":"401-4656-21L","title":"AI in the Sciences and Engineering","ects":8,"sem":"HS","exam":"?","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"401-3602-00L","title":"Applied Stochastic Processes","ects":8,"sem":"FS","exam":"?","counts":[{"cat":"Electives - subject-specific"}]},
    {"id":"401-3682-26L","title":"Core Concepts in Statistical Learning","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Written session exam, 120 min, no written aids (4-credit offering).","vvz":201859,"vvzSem":"2026S","note":"Assessment source: VVZ FS26."},
    {"id":"401-0102-00L","title":"Applied Multivariate Statistics","ects":5,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"examDetail":"Session exam, written 120 minutes","vvz":208209,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"401-3902-25L","title":"Discrete Optimization","ects":9,"sem":"FS","exam":"written","examDetail":"Session exam, written 120'; no coursework","note":"exam reused from the verified MSc CS entry.","counts":[{"cat":"Electives - subject-specific"}]},

    // ------------------------------------------------------------ Subject-specific electives - Others (D-MAVT / D-PHYS)
    {"id":"151-0563-01L","title":"Dynamic Programming and Optimal Control","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"},{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 150 minutes","vvz":203945,"periodicity":"yearly"},
    {"id":"151-0566-00L","title":"Recursive Estimation","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"},{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 150 minutes","vvz":207939,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"402-0461-00L","title":"Quantum Information Theory","ects":8,"sem":"FS","exam":"written","counts":[{"cat":"Electives - subject-specific"},{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 90 minutes","vvz":209319,"vvzSem":"2027S","periodicity":"yearly"},

    // ------------------------------------------------------------ Electives - interdisciplinary
    // Study Guide: an open per-application-area pool published at inf.ethz.ch/ds-electives.
    // Students commit to ONE application area (tutor-approved) and take >=2 courses worth
    // >=8 ECTS from its compilation. The site lists 11 named areas, each with its own PDF
    // course compilation; a representative sample of five areas (their PDFs fetched
    // 2026-09-15) is enumerated below so the category is not left empty, mirroring how MSc
    // CS enumerates ~90 example courses for its similarly open-ended Free Electives category.
    // This is NOT exhaustive - the other six areas (Computer Networks, Geographic Information
    // Systems, Neural Information Processing, Quantum Information and Quantum Computing,
    // Robotics, Transport Planning and Systems) are not enumerated here.
    // exam "?" = not individually VVZ-verified for this programme; where an id is shared with
    // an already-verified entry elsewhere in this repo, that verified mode is reused (noted).

    // -- Computational Biology, Bioinformatics and Biomedicine (Computational_Biol_Bioinfo_Biomedicine.pdf, Dec 2025)
    {"id":"227-0945-10L","title":"Cell and Molecular Biology for Engineers","ects":6,"sem":"FS","exam":"?","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine (basic course).","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"636-0017-00L","title":"Computational Biology","ects":6,"sem":"HS","exam":"written","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine. Exam reused from the verified MSc Applied Mathematics / Computational Biology entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"261-5112-00L","title":"Algorithms and Data Structures for Population Scale Genomics","ects":3,"sem":"HS","exam":"oral","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, oral 20 minutes","vvz":204247,"periodicity":"yearly"},
    {"id":"636-0702-00L","title":"Statistical Models in Computational Biology","ects":6,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 90 minutes","vvz":208475,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"262-0200-00L","title":"Bayesian Phylodynamics","ects":4,"sem":"FS","exam":"none","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine (listed under both Bioinformatics and Biomedicine tracks).","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Written research project report.","vvz":208344,"vvzSem":"2027S"},
    {"id":"227-0391-00L","title":"Medical Image Analysis","ects":3,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 90 minutes","vvz":207460,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"261-5120-00L","title":"Machine Learning for Health Care","ects":5,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine. exam left honest - conflicting values seen in other programme files.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 180 minutes","vvz":208925,"vvzSem":"2027S","periodicity":"yearly"},
    {"id":"252-0312-00L","title":"Mobile Health and Activity Monitoring","ects":6,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Computational Biology, Bioinformatics and Biomedicine. exam left honest - conflicting values seen in other programme files.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"End-of-semester exam, written 90 minutes","vvz":208234,"vvzSem":"2027S","periodicity":"yearly"},

    // -- Finance and Insurance (Finance_and_Insurance.pdf, June 2026)
    {"id":"363-1000-00L","title":"Financial Economics","ects":3,"sem":"FS","exam":"?","note":"Interdisciplinary elective: Finance and Insurance.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3888-00L","title":"Introduction to Mathematical Finance","ects":10,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified MSc/BSc Mathematics entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3913-01L","title":"Mathematical Foundations for Finance","ects":4,"sem":"HS","exam":"written","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified BSc Mathematics / BSc CS entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3925-00L","title":"Non-Life Insurance: Mathematics and Statistics","ects":8,"sem":"HS","exam":"oral","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified MSc/BSc Mathematics entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3922-00L","title":"Life Insurance Mathematics","ects":4,"sem":"HS","exam":"oral","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified MSc/BSc Mathematics entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3915-73L","title":"Machine Learning in Finance and Insurance","ects":5,"sem":"HS","exam":"written","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified MSc Mathematics / Applied Mathematics entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-4889-00L","title":"Mathematical Finance","ects":10,"sem":"HS","exam":"oral","note":"Interdisciplinary elective: Finance and Insurance. Exam reused from the verified MSc Mathematics / Applied Mathematics entries.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"401-3629-00L","title":"Quantitative Risk Management","ects":4,"sem":"FS","exam":"written","note":"Interdisciplinary elective: Finance and Insurance.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Session exam, written 120 minutes","vvz":208241,"vvzSem":"2027S","periodicity":"yearly"},

    // -- Social Networks (Social_networks.pdf, Nov 2025) - Network Analysis/Modeling above under GESS
    {"id":"851-0586-03L","title":"Applied Network Science","ects":3,"sem":"BOTH","exam":"?","note":"Interdisciplinary elective: Social Networks.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"851-0252-07L","title":"Humans and Social Networks in the Digital Age","ects":3,"sem":"FS","exam":"?","note":"Interdisciplinary elective: Social Networks.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"851-0254-00L","title":"Network Science Project","ects":3,"sem":"FS","exam":"?","note":"Interdisciplinary elective: Social Networks. Advisable to have taken Network Analysis or Modeling first.","counts":[{"cat":"Electives - interdisciplinary"}]},
    {"id":"363-1091-00L","title":"Social Data Science","ects":2,"sem":"FS","exam":"none","note":"Interdisciplinary elective: Social Networks.","counts":[{"cat":"Electives - interdisciplinary"}],"examDetail":"Pass/fail quizzes and exercises during the block course.","vvz":208982,"vvzSem":"2027S","passFail":true},
    {"id":"263-4509-00L","title":"Complex Network Models","ects":5,"sem":"FS","exam":"oral","note":"Interdisciplinary elective: Social Networks. Exam reused from the verified MSc CS / Cyber Security entries.","counts":[{"cat":"Electives - interdisciplinary"}]},

    // -- Weather and Climate Systems (Weather-and-Climate-Systems.pdf, Dec 2024)

    // -- Law, Policy, and Innovation (Law_Policy_Innovation.pdf, Nov 2025) - AI, Law, and Policy above under GESS
    {"id":"851-0760-00L","title":"Building a Robot Judge: Data Science for Decision-Making","ects":3,"sem":"HS","exam":"?","note":"Interdisciplinary elective: Law, Policy, and Innovation. The verified VVZ entry is from HS24.","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":182108,"vvzSem":"2024W","lect":"E. Ash","examDetail":"Graded semester performance"},
    {"id":"860-0033-00L","title":"Data Science for Public Policy: From Econometrics to AI","ects":3,"sem":"FS","exam":"?","note":"Interdisciplinary elective: Law, Policy, and Innovation. Assessment source: VVZ FS25.","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":186977,"vvzSem":"2025S","examDetail":"Graded semester performance"},

    // ------------------------------------------------------------ Seminar
    {"id":"252-5051-00L","title":"Advanced Topics in Machine Learning","ects":2,"sem":"HS","exam":"none","examDetail":"Graded semester performance","note":"Deregistration closes early; staying registered without attending is an official fail.","counts":[{"cat":"Seminar"}]},
    {"id":"263-3504-00L","title":"Hardware Acceleration for Data Processing","ects":2,"sem":"HS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-3713-00L","title":"Advanced Topics in Human-Centric Computer Vision","ects":2,"sem":"HS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-5100-00L","title":"Topics in Medical Machine Learning","ects":2,"sem":"HS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-5057-00L","title":"From Publication to the Doctor's Office","ects":3,"sem":"HS","exam":"oral","examDetail":"Seminar presentation and discussion of a published medical research study.","counts":[{"cat":"Seminar"}],"vvz":204691,"vvzSem":"2026W"},
    {"id":"263-2931-00L","title":"AI Security Seminar: From Code to Agent Security","ects":2,"sem":"HS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-3857-00L","title":"Vector Search in Databases for AI Seminar","ects":2,"sem":"HS","exam":"none","note":"Not offered in AS 2026 per the department's tentative catalogue.","counts":[{"cat":"Seminar"}]},
    {"id":"252-5256-00L","title":"AI for Mathematics and Optimization","ects":3,"sem":"FS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"261-5113-00L","title":"Computational Challenges in Medical Genomics","ects":2,"sem":"FS","exam":"none","examDetail":"Graded semester performance","note":"Also listed under the Computational Biology, Bioinformatics and Biomedicine interdisciplinary-elective compilation.","counts":[{"cat":"Seminar"},{"cat":"Electives - interdisciplinary"}]},
    {"id":"263-5157-00L","title":"Representations in Generative AI: Causal Methods, Images, Music, Language","ects":2,"sem":"FS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-3851-00L","title":"Green Computing","ects":2,"sem":"FS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"263-5225-00L","title":"Advanced Topics in Machine Learning and Data Science","ects":2,"sem":"FS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"227-0559-00L","title":"Seminar in Deep Neural Networks","ects":2,"sem":"FS","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},
    {"id":"401-3620-75L","title":"Student Seminar in Statistics","ects":4,"sem":"BOTH","exam":"none","examDetail":"Graded semester performance","counts":[{"cat":"Seminar"}]},

    // ------------------------------------------------------------ Science in Perspective (GESS)
    { id: "851-0740-00L", title: "AI, Law, and Policy", ects: 3, sem: "FS", exam: "oral", vvz: 198363,
      note: "Listed by the D-INFK DS course catalogue under the title \"Big Data, Law, and Policy\" - same code, cross-checked against the MSc CS catalogue's current VVZ title. Also in the Law, Policy, and Innovation interdisciplinary-elective compilation.",
      examDetail: "Reading presentation and discussion, short written comments, attendance and participation.",
      vvzSem: "2026S",
      counts: [{ cat: "Science in Perspective (GESS)" }, { cat: "Electives - interdisciplinary" }] },
    // Bulk-added from the same D-INFK-recommended GESS Type B list already verified for
    // MSc/BSc CS (programmes/eth-msc-computer-science-2020.js); D-INFK leads this programme
    // too. exam "?" = not yet individually VVZ-verified for THIS programme's semester.
    {"id":"363-0311-00L","title":"AI Implementation & Risk: The Human Factor","ects":3,"sem":"HS","exam":"oral","vvz":203795,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Team report and presentation (60%) and an individual paper (40%).","vvzSem":"2026W"},
    {"id":"851-0101-86L","title":"Complex Social Systems: Modeling Agents, Learning, and Games","ects":3,"sem":"HS","exam":"oral","vvz":204250,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Team model implementation, written report and oral presentation.","vvzSem":"2026W"},
    {"id":"851-0252-15L","title":"Network Analysis","ects":3,"sem":"HS","exam":"none","examDetail":"Graded semester performance","vvz":203030,"note":"Recommended Science in Perspective (Type B) for D-INFK. Also in the Social Networks interdisciplinary-elective compilation.","counts":[{"cat":"Science in Perspective (GESS)"},{"cat":"Electives - interdisciplinary"}]},
    {"id":"851-0252-13L","title":"Network Modeling","ects":3,"sem":"FS","exam":"written","vvz":200272,"note":"Recommended Science in Perspective (Type B) for D-INFK. Also in the Social Networks interdisciplinary-elective compilation. Assessment source: VVZ FS26.","counts":[{"cat":"Science in Perspective (GESS)"},{"cat":"Electives - interdisciplinary"}],"examDetail":"Written digital exam on your own device. Safe Exam Browser required.","vvzSem":"2026S"},
    {"id":"851-0390-00L","title":"Human-Centered IT Security and Privacy","ects":3,"sem":"FS","exam":"oral","vvz":200275,"note":"Recommended Science in Perspective (Type B) for D-INFK. Assessment source: VVZ FS26.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Graded interactive poster presentation and short report.","vvzSem":"2026S"},
    {"id":"851-0391-00L","title":"Human-Centered Security & Privacy Lab","ects":3,"sem":"HS","exam":"oral","vvz":204453,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Graded milestone presentations and final project report.","vvzSem":"2026W"},
    {"id":"851-0453-00L","title":"Artificial Intelligence and Human Values","ects":3,"sem":"HS","exam":"?","vvz":204308,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"851-0691-00L","title":"Human-Centered AI for Social Good: Peace, Health, Climate","ects":3,"sem":"FS","exam":"?","vvz":199891,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}]},
    {"id":"860-0024-00L","title":"Digital Society: Ethical, Societal and Economic Challenges","ects":3,"sem":"FS","exam":"oral","vvz":198289,"note":"Recommended Science in Perspective (Type B) for D-INFK.","counts":[{"cat":"Science in Perspective (GESS)"}],"examDetail":"Presentation and discussion of the ethical implications of a selected technology.","vvzSem":"2026S"},

    // ------------------------------------------------------------ Data Science project course / thesis
    {"id":"263-3300-10L","title":"Data Science Lab","ects":10,"sem":"BOTH","exam":"?","counts":[{"cat":"Data Science project course"}],"vvz":207726,"vvzSem":"2027S","lect":"A. Ilic , A. Devos , M. Sachan , J. Vogt , F. Yang","examDetail":"Ungraded semester performance","passFail":true,"periodicity":"every-semester"},
    {"id":"261-0800-00L","title":"Master's Thesis","ects":30,"sem":"BOTH","exam":"?","counts":[{"cat":"Master's thesis"}],"vvz":208802,"vvzSem":"2027S","lect":"Supervisors","examDetail":"Graded semester performance","periodicity":"every-semester","note":"28 weeks. Gate (Art. 30(2)): Bachelor's complete, all admission conditions fulfilled, and within the Master >=32 core, >=28 electives, the full 10-credit project course, and >=82 credits across categories a-e."},

    // Additional course units from the ETH VVZ programme lists, HS2026 / FS2027.
    {"id":"063-0709-00L","title":"Your Urban AI Agent","ects":2,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":210638,"vvzSem":"2027S","lect":"H. Klumpner , F. T. Salva Rocha Franco","examDetail":"Collaborative studio project with an assessed final team presentation.","periodicity":"yearly"},
    {"id":"101-0417-00L","title":"Transport Planning Methods","ects":6,"sem":"HS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203658,"vvzSem":"2026W","lect":"E. Heinen","examDetail":"Session exam, oral 15 minutes","periodicity":"yearly"},
    {"id":"101-0478-00L","title":"Survey Methods and Discrete Choice Analysis","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209052,"vvzSem":"2027S","lect":"B. Schmid","examDetail":"45-minute written midterm (30%) and project report (70%).","periodicity":"yearly"},
    {"id":"101-0491-00L","title":"Agent Based Modeling in Transportation","ects":6,"sem":"HS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203274,"vvzSem":"2026W","lect":"M. Balac , G. O. Kagho","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"103-0227-00L","title":"Application Development in Cartography","ects":6,"sem":"HS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":202921,"vvzSem":"2026W","lect":"A. Neumann","examDetail":"Graded project and presentations, with a short oral examination on the project.","periodicity":"yearly"},
    {"id":"103-0237-00L","title":"Advanced GIS","ects":6,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207568,"vvzSem":"2027S","lect":"M. Raubal","examDetail":"Session exam, oral 30 minutes","periodicity":"yearly"},
    {"id":"103-0247-00L","title":"Mobile GIS and Location-Based Services","ects":6,"sem":"NA","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":198164,"vvzSem":"2026S","note":"Listed in the VVZ as not taking place in FS27. Assessment source: VVZ FS26.","examDetail":"Session exam, oral 30 minutes, and three graded lab assignments."},
    {"id":"103-0717-00L","title":"Geoinformation Technologies and Analysis","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203714,"vvzSem":"2026W","lect":"M. Raubal","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"103-0747-00L","title":"Cartography Lab","ects":6,"sem":"FS","exam":"none","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207713,"vvzSem":"2027S","lect":"L. Hurni","examDetail":"Graded map and written report.","periodicity":"every-semester"},
    {"id":"103-0778-00L","title":"GIS and Geoinformatics Lab","ects":4,"sem":"HS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204231,"vvzSem":"2026W","lect":"P. Kiefer","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"103-1100-00L","title":"Computer Vision and Artificial Intelligence for Autonomous Cars (103-1100-00L)","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"vvz":204677,"vvzSem":"2026W","lect":"C. Sakaridis","examDetail":"Session exam, written 120 minutes","periodicity":"yearly","note":"The VVZ uses the same title for another course code."},
    {"id":"151-0325-00L","title":"Planning and Decision Making for Autonomous Robots","ects":4,"sem":"HS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204342,"vvzSem":"2026W","lect":"E. Frazzoli","examDetail":"Graded semester performance","periodicity":"non-recurring","note":"The VVZ identifies HS26 as the final offering."},
    {"id":"151-0632-00L","title":"Vision Algorithms for Mobile Robotics (University of Zurich)","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203373,"vvzSem":"2026W","lect":"D. Scaramuzza","examDetail":"Written exam, 120 min. Optional mini-project can add up to 0.5 to the grade. University of Zurich HS26, module 03SMDINF2039.","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"151-0851-00L","title":"Robot Dynamics","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203486,"vvzSem":"2026W","lect":"M. Hutter , S. Leutenegger","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0103-00L","title":"Control Systems","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203101,"vvzSem":"2026W","lect":"F. Dörfler","examDetail":"Session exam, written 180 minutes","periodicity":"yearly"},
    {"id":"227-0395-00L","title":"Neural System Theory","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207433,"vvzSem":"2027S","lect":"R. Hahnloser , T. Proix , K. A. Wilmes","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0421-00L","title":"Learning in Deep Artificial and Biological Neuronal Networks","ects":4,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203817,"vvzSem":"2026W","lect":"B. Grewe","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"227-0575-00L","title":"Advanced Topics in Communication Networks","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":202610,"vvzSem":"2026W","lect":"L. Vanbever","examDetail":"Session exam, written 180 minutes","periodicity":"yearly"},
    {"id":"227-0945-11L","title":"Cell and Molecular Biology for Engineers (227-0945-11L)","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209558,"vvzSem":"2027S","lect":"C. Frei","examDetail":"Session exam, written 150 minutes","periodicity":"yearly","note":"The VVZ uses the same title for another course code."},
    {"id":"227-0973-00L","title":"Translational Neuromodeling","ects":8,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208840,"vvzSem":"2027S","lect":"K. Stephan","examDetail":"In-person oral project exam with a 15-minute presentation and 30-minute discussion.","periodicity":"yearly"},
    {"id":"227-1032-00L","title":"Neuromorphic Engineering II","ects":6,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207986,"vvzSem":"2027S","lect":"G. Indiveri , M. Payvand","examDetail":"Session exam, oral 20 minutes","periodicity":"yearly"},
    {"id":"227-1033-00L","title":"Neuromorphic Engineering I","ects":6,"sem":"HS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203952,"vvzSem":"2026W","lect":"G. Indiveri , M. Payvand","examDetail":"Session exam, oral 20 minutes","periodicity":"yearly"},
    {"id":"227-1034-00L","title":"Computational Vision (University of Zurich)","ects":6,"sem":"NA","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208706,"vvzSem":"2027S","lect":"D. Kiper","note":"Listed in the VVZ as not taking place in FS27. Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"227-1037-00L","title":"Introduction to Neuroinformatics","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203937,"vvzSem":"2026W","lect":"V. Mante , B. Grewe , G. Indiveri","examDetail":"Session exam, written multiple choice (120 minutes). Exchange students can request an earlier oral exam.","periodicity":"yearly"},
    {"id":"227-1048-00L","title":"Neuromorphic Intelligence (University of Zurich)","ects":6,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209614,"vvzSem":"2027S","lect":"G. Indiveri , E. Donati","examDetail":"Graded semester performance","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"227-1051-00L","title":"Sytems Neuroscience","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":211538,"vvzSem":"2027S","lect":"W. von der Behrens , M. F. Yanik","examDetail":"End-of-semester exam, written 60 minutes","periodicity":"yearly"},
    {"id":"252-1411-00L","title":"Security of Wireless Networks","ects":6,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203375,"vvzSem":"2026W","lect":"S. Capkun , K. Kostiainen","examDetail":"End-of-semester exam, written 120 minutes","periodicity":"yearly"},
    {"id":"261-5111-00L","title":"Asset Management: Advanced Investments (University of Zurich)","ects":3,"sem":"HS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204527,"vvzSem":"2026W","lect":"University lecturers","examDetail":"Graded semester performance","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"263-4640-00L","title":"Network Security","ects":8,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204555,"vvzSem":"2026W","lect":"P. De Vaere , A. Perrig","examDetail":"Session exam, written 120 minutes","periodicity":"yearly"},
    {"id":"263-5255-00L","title":"Foundations of Reinforcement Learning","ects":6,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207565,"vvzSem":"2027S","lect":"Z. Shen , L. Viano","examDetail":"Graded semester performance","periodicity":"yearly"},
    {"id":"263-5911-00L","title":"Robot Learning: From Fundamentals to Foundation Models","ects":6,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":211258,"vvzSem":"2027S","lect":"O. Mees","examDetail":"Paper presentation and moderation (20%), coding homework (40%) and group project (40%).","periodicity":"yearly"},
    {"id":"401-3620-24L","title":"Student Seminar in Statistics: E-Values and Anytime-Valid Inference","ects":4,"sem":"NA","exam":"oral","counts":[{"cat":"Seminar"}],"vvz":209220,"vvzSem":"2027S","lect":"not available","note":"Listed in the VVZ as not taking place in FS27.","examDetail":"Pass/fail seminar presentation (D-MATH programme guidance).","passFail":true},
    {"id":"401-3620-27L","title":"Student Seminar in Statistics: High-Dimensional Probability and Related Topics","ects":4,"sem":"FS","exam":"oral","counts":[{"cat":"Seminar"}],"vvz":209195,"vvzSem":"2027S","lect":"not available","examDetail":"Pass/fail seminar presentation (D-MATH programme guidance).","passFail":true,"periodicity":"every-semester","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"401-3627-00L","title":"High-Dimensional Statistics","ects":4,"sem":"NA","exam":"written","counts":[{"cat":"Electives - subject-specific"}],"vvz":199943,"vvzSem":"2026S","lect":"not available","note":"Listed in the VVZ as not taking place in FS27. Assessment source: VVZ FS26.","examDetail":"Session exam, written 60 minutes. Available in the two exam sessions following the course."},
    {"id":"401-3916-25L","title":"Machine Learning for Finance and Complex Systems","ects":5,"sem":"FS","exam":"none","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208103,"vvzSem":"2027S","lect":"P. Cheridito","examDetail":"Projects (70%) and quizzes (30%).","periodicity":"yearly","note":"Places are limited. See the VVZ for enrolment details."},
    {"id":"401-3928-00L","title":"Reinsurance Analytics","ects":4,"sem":"FS","exam":"oral","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209599,"vvzSem":"2027S","examDetail":"Session exam, oral 20 minutes","periodicity":"yearly"},
    {"id":"401-4658-00L","title":"Numerical Methods for Finance","ects":6,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207837,"vvzSem":"2027S","lect":"D. Possamaï , C. Czichowsky","examDetail":"End-of-semester exam, written 120 minutes","periodicity":"yearly"},
    {"id":"401-8905-00L","title":"Financial Engineering (University of Zurich)","ects":6,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207517,"vvzSem":"2027S","lect":"University lecturers","examDetail":"Graded semester performance","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"401-8915-00L","title":"Asset Pricing (University of Zurich)","ects":6,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208504,"vvzSem":"2027S","lect":"University lecturers","examDetail":"Graded semester performance","periodicity":"yearly","note":"Register with the University of Zurich. See the VVZ for the UZH module and deadlines."},
    {"id":"402-0448-01L","title":"Quantum Information Processing I: Concepts","ects":5,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204490,"vvzSem":"2026W","lect":"J. Renes , F. Reiter","examDetail":"Session exam, written 90 minutes","periodicity":"yearly"},
    {"id":"402-0448-02L","title":"Quantum Information Processing II: Implementations","ects":5,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204007,"vvzSem":"2026W","lect":"Y. Chu","examDetail":"Session exam, written 90 minutes","periodicity":"yearly"},
    {"id":"402-0836-16L","title":"Quantum Simulations of Gauge Theories","ects":6,"sem":"NA","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":202861,"vvzSem":"2026W","lect":"M. Krstic Marinkovic","note":"Listed in the VVZ as not taking place in HS26."},
    {"id":"701-0023-00L","title":"Atmosphere","ects":3,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204751,"vvzSem":"2026W","lect":"E. Fischer , U. Lohmann","examDetail":"Session exam, written 90 minutes","periodicity":"yearly","note":"Interdisciplinary elective: Weather and Climate Systems (basic course). Taught and assessed in German."},
    {"id":"701-0412-00L","title":"Climate Systems","ects":3,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208851,"vvzSem":"2027S","lect":"S. I. Seneviratne , L. Gudmundsson , D. Schumacher","examDetail":"Written digital exam on an ETH-provided device.","periodicity":"yearly"},
    {"id":"701-0473-00L","title":"Weather Systems","ects":3,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":203331,"vvzSem":"2026W","lect":"M. A. Sprenger , I. Thurnherr","examDetail":"Session exam, written 60 minutes","periodicity":"yearly","note":"Interdisciplinary elective: Weather and Climate Systems (basic course). Taught and assessed in German."},
    {"id":"701-1222-00L","title":"Weather and Climate Modeling","ects":4,"sem":"FS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":207598,"vvzSem":"2027S","lect":"A. Prein , D. Wang","examDetail":"Session exam, written 120 minutes","periodicity":"yearly","note":"Interdisciplinary elective: Weather and Climate Systems (advanced course)."},
    {"id":"701-1251-00L","title":"Land-Climate Dynamics","ects":3,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":202604,"vvzSem":"2026W","lect":"S. I. Seneviratne , R. Padrón Flasher , P. Sieber","examDetail":"Session exam, written 90 minutes","periodicity":"yearly","note":"Interdisciplinary elective: Weather and Climate Systems (advanced course)."},
    {"id":"701-1252-00L","title":"Climate Change Uncertainty and Risk: From Probabilistic Forecasts to Economics of Climate Adaptation","ects":3,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209045,"vvzSem":"2027S","lect":"D. N. Bresch , R. Knutti","examDetail":"Graded semester performance","periodicity":"yearly","note":"Interdisciplinary elective: Weather and Climate Systems (advanced course)."},
    {"id":"701-1270-00L","title":"High Performance Computing for Weather and Climate (Block course)","ects":3,"sem":"FS","exam":"none","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":209653,"vvzSem":"2027S","lect":"O. Fuhrer","examDetail":"Team project submitted after the block course.","periodicity":"yearly"},
    {"id":"851-0732-06L","title":"Law & Tech","ects":3,"sem":"HS","exam":"written","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":202633,"vvzSem":"2026W","lect":"J. Merane , A. Stremitzer","examDetail":"Graded semester performance. Written open-book essay exam (70%) and a group assignment (30%).","periodicity":"yearly","note":"Interdisciplinary elective: Law, Policy, and Innovation."},
    {"id":"851-0735-09L","title":"Workshop & Lecture Series on the Law & Economics of Innovation","ects":2,"sem":"HS","exam":"none","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204201,"vvzSem":"2026W","lect":"S. Bechtold","examDetail":"Attendance and participation, a written comment, and questions on workshop papers.","periodicity":"yearly"},
    {"id":"851-0739-01L","title":"Language Models for Law and Social Science","ects":3,"sem":"FS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":208142,"vvzSem":"2027S","lect":"E. Ash","examDetail":"Graded semester performance","periodicity":"yearly","note":"Interdisciplinary elective: Law, Policy, and Innovation."},
    {"id":"851-0763-00L","title":"Supervised Research (Law, Economics, and Data Science)","ects":3,"sem":"HS","exam":"?","counts":[{"cat":"Electives - interdisciplinary"}],"vvz":204793,"vvzSem":"2026W","lect":"E. Ash , S. Galletta","examDetail":"Graded semester performance","periodicity":"every-semester","note":"Interdisciplinary elective: Law, Policy, and Innovation."},
  ],
});
