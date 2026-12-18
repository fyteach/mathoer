/**
 * QCC Mathematics & Computer Science — OER Books Catalog
 *
 * Written by build.py. Don't edit this file: the next run replaces it.
 * Edit data/books.toml, then run: python3 build.py
 */
window.QCC_OER_DATA = {
  "lastUpdated": "December 17, 2026",
  "department": {
    "name": "Department of Mathematics & Computer Science",
    "college": "Queensborough Community College, CUNY",
    "address": "222-05 56th Avenue, Science Building S-245, Bayside, NY 11364",
    "departmentUrl": "https://www.qcc.cuny.edu/mathCS/",
    "repositoryUrl": "https://academicworks.cuny.edu/qb_oers/",
    "openEdUrl": "https://opened.cuny.edu/"
  },
  "pathways": [
    {
      "id": "stem",
      "label": "Mathematics — STEM & Calculus",
      "description": "Foundational algebra through multivariable calculus, differential equations, linear algebra, and discrete math.",
      "courses": [
        "MA-10",
        "MA-114",
        "MA-119",
        "MA-119ALP",
        "MA-121",
        "MA-440",
        "MA-441",
        "MA-442",
        "MA-443",
        "MA-451",
        "MA-461",
        "MA-471"
      ]
    },
    {
      "id": "cs",
      "label": "Computer Science Sequence",
      "description": "Introductory Python, C++ and Java algorithmic problem solving, SQL databases, spreadsheets, computer organization, and discrete structures.",
      "courses": [
        "CS-100",
        "CS-101",
        "CS-102",
        "CS-103",
        "CS-201",
        "CS-203",
        "CS-204",
        "CS-220"
      ]
    },
    {
      "id": "liberal",
      "label": "Liberal Arts & Statistics",
      "description": "Quantitative reasoning, contemporary applications, and statistical literacy for non-STEM and social science pathways.",
      "courses": [
        "MA-301",
        "MA-321",
        "MA-321ALP",
        "MA-336"
      ]
    }
  ],
  "categories": [
    {
      "id": "all",
      "label": "All Subjects"
    },
    {
      "id": "algebra",
      "label": "Algebra & Precalculus"
    },
    {
      "id": "trigonometry",
      "label": "Trigonometry"
    },
    {
      "id": "calculus",
      "label": "Calculus & Diff. Eq."
    },
    {
      "id": "discrete-linear",
      "label": "Linear & Discrete Math"
    },
    {
      "id": "statistics-liberal",
      "label": "Statistics & Liberal Arts"
    },
    {
      "id": "cs-programming",
      "label": "CS: Programming"
    },
    {
      "id": "cs-systems-data",
      "label": "CS: Systems, Data & Theory"
    }
  ],
  "licenseNotes": {
    "CC BY": "Free to customize for any purpose, including with AI. Credit the author.",
    "CC BY-SA": "Free to customize, including with AI. Credit the author and keep the same license.",
    "CC BY-NC": "Free to customize for noncommercial use, including with AI. Credit the author.",
    "CC BY-NC-SA": "Free to customize for noncommercial use, including with AI. Credit the author and keep the same license.",
    "CC BY-NC-ND": "Free to share unchanged. Customized or AI-made versions can't be shared.",
    "Public Domain": "Free to customize for any purpose, including with AI."
  },
  "books": [
    {
      "id": "my-math-gps",
      "title": "My Math GPS: Elementary Algebra Guided Problem Solving",
      "shortTitle": "My Math GPS",
      "subtitle": "Elementary Algebra Guided Problem Solving",
      "courses": [
        "MA-10"
      ],
      "courseSort": 10,
      "courseNames": [
        "Elementary Algebra"
      ],
      "authors": [
        "Jonathan Cornick",
        "G. Michael Guy",
        "Karan Puri"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "algebra",
      "year": 2016,
      "edition": "2016 Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/15/",
      "description": "Builds arithmetic skills inside elementary algebra through 41 short guided lessons.",
      "topics": [
        "Linear Equations",
        "Inequalities",
        "Polynomials",
        "Factoring",
        "Systems of Equations",
        "Graphing Lines"
      ],
      "motif": "algebra-grid",
      "palette": {
        "bg": "#1B365D",
        "accent": "#E0A458",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "college-algebra-problem-solving",
      "title": "College Algebra Through Problem Solving",
      "shortTitle": "College Algebra",
      "subtitle": "Through Problem Solving",
      "courses": [
        "MA-119",
        "MA-119ALP"
      ],
      "courseSort": 119,
      "courseNames": [
        "College Algebra",
        "College Algebra"
      ],
      "authors": [
        "Danielle Cifone",
        "Karan Puri",
        "Debra Maslanko",
        "Ewa Stelmach"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "algebra",
      "year": 2021,
      "edition": "2021 Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/178/",
      "description": "A self-contained textbook for active learning, with structured problems for class time.",
      "topics": [
        "Functions & Graphs",
        "Quadratic Models",
        "Exponential & Logarithmic Functions",
        "Rational Expressions",
        "Systems & Inequalities"
      ],
      "motif": "parabola",
      "palette": {
        "bg": "#0F2942",
        "accent": "#D4A353",
        "ink": "#FFFFFF"
      }
    },
    {
      "id": "concise-workbook-college-algebra",
      "title": "A Concise Workbook for College Algebra",
      "shortTitle": "Concise Workbook",
      "subtitle": "25 Lessons for MA-119",
      "courses": [
        "MA-119",
        "MA-119ALP"
      ],
      "courseSort": 119,
      "courseNames": [
        "College Algebra",
        "College Algebra"
      ],
      "authors": [
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "algebra",
      "year": 2019,
      "edition": "2nd Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/45/",
      "description": "25 lessons that follow the QCC syllabus, with key formulas, worked examples, and in-class practice.",
      "topics": [
        "Polynomial & Rational Functions",
        "Radicals",
        "Exponentials & Logarithms",
        "Linear Systems",
        "In-Class Practice"
      ],
      "motif": "exponential",
      "palette": {
        "bg": "#1E3A5F",
        "accent": "#60A5FA",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "concise-intro-college-algebra",
      "title": "A Concise Introduction to College Algebra with Preliminaries",
      "shortTitle": "College Algebra",
      "subtitle": "With Preliminaries & Elementary Functions",
      "courses": [
        "MA-119",
        "MA-119ALP"
      ],
      "courseSort": 119.5,
      "courseNames": [
        "College Algebra",
        "College Algebra"
      ],
      "authors": [
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "algebra",
      "year": 2026,
      "edition": "OER Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "Fei Ye",
      "url": "https://ca2025.netlify.app/",
      "secondaryUrl": "https://yfei.page/teaching/",
      "secondaryLabel": "Author Teaching Page",
      "description": "A one-semester text with partly completed examples to finish and answers for self-checking.",
      "topics": [
        "Algebraic Preliminaries",
        "Equations & Inequalities",
        "Functions",
        "Exponentials & Logarithms"
      ],
      "motif": "parabola",
      "palette": {
        "bg": "#16324F",
        "accent": "#38BDF8",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "trigonometry-brief-conversation",
      "title": "Trigonometry: A Brief Conversation",
      "shortTitle": "Trigonometry",
      "subtitle": "A Brief Conversation",
      "courses": [
        "MA-121"
      ],
      "courseSort": 121,
      "courseNames": [
        "Elementary Trigonometry"
      ],
      "authors": [
        "Carolyn D. King",
        "Evelyn Tam",
        "Fei Ye",
        "Beata Ewa Carvajal"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "trigonometry",
      "year": 2025,
      "edition": "3rd Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/219/",
      "description": "Elementary trigonometry in focused units. Also works as a review before calculus.",
      "topics": [
        "Angles & Radian Measure",
        "Unit Circle",
        "Right Triangle Trig",
        "Sinusoidal Graphs",
        "Trigonometric Identities & Equations"
      ],
      "motif": "trig-wave",
      "palette": {
        "bg": "#2B2D42",
        "accent": "#E07A5F",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "math-liberal-arts-notes",
      "title": "Mathematics for Liberal Arts (MA-301) Lecture Notes",
      "shortTitle": "Liberal Arts Math",
      "subtitle": "MA-301 Lecture Notes",
      "courses": [
        "MA-301"
      ],
      "courseSort": 301,
      "courseNames": [
        "Mathematics for the Liberal Arts"
      ],
      "authors": [
        "Lyubomir I. Boyadzhiev"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "statistics-liberal",
      "year": 2022,
      "edition": "Lecture Notes",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/183/",
      "description": "Visual, intuitive notes that connect math to everyday problems. Needs only high school math.",
      "topics": [
        "Mathematics of Elections",
        "Financial Mathematics",
        "Shape & Form"
      ],
      "motif": "geometry-lattice",
      "palette": {
        "bg": "#3D2C5E",
        "accent": "#E9B872",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "math-contemporary-society",
      "title": "Mathematics in Contemporary Society",
      "shortTitle": "Contemporary Math",
      "subtitle": "Applications for Social Science & Business",
      "courses": [
        "MA-321",
        "MA-321ALP"
      ],
      "courseSort": 321,
      "courseNames": [
        "Mathematics in Contemporary Society",
        "Mathematics in Contemporary Society"
      ],
      "authors": [
        "Patrick J. Wallach"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "statistics-liberal",
      "year": 2024,
      "edition": "2024 Edition",
      "license": "CC BY 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/201/",
      "description": "For students in social science, the arts, and business, with real-world work in Excel.",
      "topics": [
        "Statistics Basics",
        "Graphics in the Media",
        "Dimensional Analysis",
        "Music & Art",
        "Excel Modeling"
      ],
      "motif": "geometry-lattice",
      "palette": {
        "bg": "#1E464A",
        "accent": "#F2C14E",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "openstax-introductory-statistics",
      "title": "Introductory Statistics (2e)",
      "shortTitle": "Intro Statistics",
      "subtitle": "Second Edition — OpenStax",
      "courses": [
        "MA-336"
      ],
      "courseSort": 336,
      "courseNames": [
        "Statistics"
      ],
      "authors": [
        "Barbara Illowsky",
        "Susan Dean"
      ],
      "affiliation": "OpenStax (Adopted at QCC)",
      "origin": "openstax",
      "resourceType": "textbook",
      "category": "statistics-liberal",
      "year": 2023,
      "edition": "2nd Edition",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use. OpenStax asks for permission before its books go into AI tools.",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenStax",
      "url": "https://openstax.org/details/books/introductory-statistics-2e",
      "secondaryUrl": "https://openstax.org/books/introductory-statistics-2e/pages/1-introduction",
      "secondaryLabel": "Read Online",
      "description": "A peer-reviewed first course in statistics, from describing data to regression.",
      "topics": [
        "Descriptive Statistics",
        "Probability Distributions",
        "Normal & Binomial Models",
        "Confidence Intervals",
        "Hypothesis Testing",
        "Linear Regression"
      ],
      "motif": "bell-curve",
      "palette": {
        "bg": "#14534B",
        "accent": "#5EEAD4",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "openstax-precalculus",
      "title": "Precalculus (2e)",
      "shortTitle": "Precalculus",
      "subtitle": "Second Edition — OpenStax",
      "courses": [
        "MA-440"
      ],
      "courseSort": 440,
      "courseNames": [
        "Pre-Calculus Mathematics"
      ],
      "authors": [
        "Jay Abramson",
        "Valeree Falduto",
        "Rachael Gross",
        "David Lippman",
        "Melonie Rasmussen"
      ],
      "affiliation": "OpenStax (Adopted at QCC)",
      "origin": "openstax",
      "resourceType": "textbook",
      "category": "algebra",
      "year": 2021,
      "edition": "2nd Edition",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use. OpenStax asks for permission before its books go into AI tools.",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenStax",
      "url": "https://openstax.org/details/books/precalculus-2e",
      "secondaryUrl": "https://openstax.org/books/precalculus-2e/pages/1-introduction-to-functions",
      "secondaryLabel": "Read Online",
      "description": "A full, peer-reviewed precalculus text, paired with WeBWorK homework in QCC ZTC sections.",
      "topics": [
        "Polynomial & Rational Functions",
        "Exponential & Logarithmic Functions",
        "Trigonometric Functions",
        "Analytic Geometry",
        "Sequences & Series"
      ],
      "motif": "parabola",
      "palette": {
        "bg": "#0C3B5E",
        "accent": "#F59E0B",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "precalculus-workbook-ye",
      "title": "A Precalculus Workbook",
      "shortTitle": "Precalculus Workbook",
      "subtitle": "Practice & Concept Guide for MA-440",
      "courses": [
        "MA-440"
      ],
      "courseSort": 440.5,
      "courseNames": [
        "Pre-Calculus Mathematics"
      ],
      "authors": [
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "algebra",
      "year": 2026,
      "edition": "OER Workbook",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "Fei Ye",
      "url": "https://fyteach.github.io/precalc_oer/",
      "secondaryUrl": "https://yfei.page/teaching/",
      "secondaryLabel": "Author Teaching Page",
      "description": "Guided notes with space to write, partly completed examples, and exercises with answers.",
      "topics": [
        "Functions",
        "Exponentials & Logarithms",
        "Trigonometry",
        "Conic Sections",
        "Sequences"
      ],
      "motif": "trig-wave",
      "palette": {
        "bg": "#1D3557",
        "accent": "#A8DADC",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "openstax-calculus-1",
      "title": "Calculus Volume 1",
      "shortTitle": "Calculus Vol. 1",
      "subtitle": "Limits, Derivatives & Integration — OpenStax",
      "courses": [
        "MA-441"
      ],
      "courseSort": 441,
      "courseNames": [
        "Analytic Geometry and Calculus I"
      ],
      "authors": [
        "Gilbert Strang",
        "Edwin \"Jed\" Herman"
      ],
      "affiliation": "OpenStax (Adopted at QCC)",
      "origin": "openstax",
      "resourceType": "textbook",
      "category": "calculus",
      "year": 2016,
      "edition": "OpenStax Edition",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use. OpenStax asks for permission before its books go into AI tools.",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenStax",
      "url": "https://openstax.org/details/books/calculus-volume-1",
      "secondaryUrl": "https://openstax.org/books/calculus-volume-1/pages/1-introduction",
      "secondaryLabel": "Read Online",
      "description": "Limits, derivatives and their applications, and the start of integration.",
      "topics": [
        "Limits & Continuity",
        "Derivatives",
        "Optimization & Related Rates",
        "Antiderivatives",
        "Definite Integrals",
        "Fundamental Theorem of Calculus"
      ],
      "motif": "integral",
      "palette": {
        "bg": "#0B2545",
        "accent": "#E8A838",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "openstax-calculus-2",
      "title": "Calculus Volume 2",
      "shortTitle": "Calculus Vol. 2",
      "subtitle": "Integration Techniques, Series & Polar Coordinates",
      "courses": [
        "MA-442"
      ],
      "courseSort": 442,
      "courseNames": [
        "Analytic Geometry and Calculus II"
      ],
      "authors": [
        "Gilbert Strang",
        "Edwin \"Jed\" Herman"
      ],
      "affiliation": "OpenStax (Adopted at QCC)",
      "origin": "openstax",
      "resourceType": "textbook",
      "category": "calculus",
      "year": 2016,
      "edition": "OpenStax Edition",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use. OpenStax asks for permission before its books go into AI tools.",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenStax",
      "url": "https://openstax.org/details/books/calculus-volume-2",
      "secondaryUrl": "https://openstax.org/books/calculus-volume-2/pages/1-introduction",
      "secondaryLabel": "Read Online",
      "description": "Integration techniques and applications, infinite series, and parametric and polar curves.",
      "topics": [
        "Techniques of Integration",
        "Volumes & Arc Length",
        "Sequences & Series",
        "Power & Taylor Series",
        "Parametric & Polar Curves"
      ],
      "motif": "integral",
      "palette": {
        "bg": "#13315C",
        "accent": "#F4A261",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "calculus-exercises-maple-notes",
      "title": "Calculus I & II - Maple Notes",
      "shortTitle": "Calculus - Maple",
      "subtitle": "Computer Lab Guides",
      "courses": [
        "MA-441",
        "MA-442"
      ],
      "courseSort": 442.5,
      "courseNames": [
        "Analytic Geometry and Calculus I",
        "Analytic Geometry and Calculus II"
      ],
      "authors": [
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "calculus",
      "year": 2022,
      "edition": "Maple Guide",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use.",
      "formats": [
        "Web"
      ],
      "repository": "Fei Ye",
      "url": "https://maple4calc.yfei.page/",
      "description": "Lab notes for doing calculus in Maple.",
      "topics": [
        "Derivatives",
        "Integrals",
        "Series",
        "Maple Labs"
      ],
      "motif": "integral",
      "palette": {
        "bg": "#1B4332",
        "accent": "#95D5B2",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "openstax-calculus-3",
      "title": "Calculus Volume 3",
      "shortTitle": "Calculus Vol. 3",
      "subtitle": "Multivariable & Vector Calculus — OpenStax",
      "courses": [
        "MA-443"
      ],
      "courseSort": 443,
      "courseNames": [
        "Analytic Geometry and Calculus III"
      ],
      "authors": [
        "Gilbert Strang",
        "Edwin \"Jed\" Herman"
      ],
      "affiliation": "OpenStax (Adopted at QCC)",
      "origin": "openstax",
      "resourceType": "textbook",
      "category": "calculus",
      "year": 2016,
      "edition": "OpenStax Edition",
      "license": "CC BY-NC-SA 4.0",
      "licenseNote": "Free to customize for noncommercial use. OpenStax asks for permission before its books go into AI tools.",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenStax",
      "url": "https://openstax.org/details/books/calculus-volume-3",
      "secondaryUrl": "https://openstax.org/books/calculus-volume-3/pages/1-introduction",
      "secondaryLabel": "Read Online",
      "description": "Multivariable and vector calculus, from vectors in space to the divergence theorem.",
      "topics": [
        "Vectors & 3D Geometry",
        "Partial Derivatives",
        "Multiple Integrals",
        "Vector Fields",
        "Green's, Stokes' & Divergence Theorems"
      ],
      "motif": "surface-mesh",
      "palette": {
        "bg": "#102A43",
        "accent": "#62B0E8",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "differential-equations-notes",
      "title": "Lecture Notes on Differential Equations & Maple Notes for ODEs",
      "shortTitle": "Differential Equations",
      "subtitle": "Lecture Notes & Maple Lab Companion",
      "courses": [
        "MA-451"
      ],
      "courseSort": 451,
      "courseNames": [
        "Differential Equations"
      ],
      "authors": [
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "calculus",
      "year": 2021,
      "edition": "Lecture Notes & Maple Guide",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF",
        "Web"
      ],
      "repository": "Fei Ye",
      "url": "https://fyteach.github.io/LectureNotesODE/main.pdf",
      "secondaryUrl": "https://maple4ode.yfei.page/",
      "secondaryLabel": "Maple Notes",
      "description": "Twelve weeks of lecture notes, with a companion guide to solving equations in Maple.",
      "topics": [
        "First-Order ODEs",
        "Second-Order Linear ODEs",
        "Series Solutions",
        "Laplace Transforms",
        "Linear Systems",
        "Fourier Series"
      ],
      "motif": "slope-field",
      "palette": {
        "bg": "#2F1B41",
        "accent": "#F4978E",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "intro-ode-gordon-alizadeh",
      "title": "Introduction to Ordinary Differential Equations",
      "shortTitle": "Intro to ODEs",
      "subtitle": "Second Edition",
      "courses": [
        "MA-451"
      ],
      "courseSort": 451.5,
      "courseNames": [
        "Differential Equations"
      ],
      "authors": [
        "John Gordon",
        "Changiz Alizadeh"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "calculus",
      "year": 2027,
      "edition": "2nd Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "QCC Math & CS OER",
      "url": "https://mathoer.netlify.app/oers/intro-ode-gordon-alizadeh.pdf",
      "description": "Written for MA-451. Shows how to classify, solve, and check each equation, with a Maple lab in every chapter.",
      "topics": [
        "First-Order Equations",
        "Modeling",
        "Second-Order Linear Equations",
        "Laplace Transforms",
        "Series Solutions",
        "Linear Systems",
        "Phase Portraits"
      ],
      "motif": "slope-field",
      "palette": {
        "bg": "#12343B",
        "accent": "#E1B382",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "invitation-to-linear-algebra",
      "title": "An Invitation to Linear Algebra",
      "shortTitle": "Linear Algebra",
      "subtitle": "Second Edition — QCC Faculty OER",
      "courses": [
        "MA-461"
      ],
      "courseSort": 461,
      "courseNames": [
        "Linear Algebra"
      ],
      "authors": [
        "David N. Pham",
        "Jonathon Funk",
        "Wenjian Liu"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "discrete-linear",
      "year": 2020,
      "edition": "2nd Edition",
      "license": "CC BY-NC 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/47/",
      "description": "A first course that balances computation, geometric intuition, and proof.",
      "topics": [
        "Systems & Matrices",
        "Determinants",
        "Vector Spaces",
        "Linear Transformations",
        "Eigenvalues & Eigenvectors",
        "Orthogonality"
      ],
      "motif": "matrix-vectors",
      "palette": {
        "bg": "#1B263B",
        "accent": "#778DA9",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "intro-discrete-math-ma471",
      "title": "Introduction to Discrete Mathematics: An OER for MA-471",
      "shortTitle": "Discrete Mathematics",
      "subtitle": "An OER for MA-471",
      "courses": [
        "MA-471"
      ],
      "courseSort": 471,
      "courseNames": [
        "Introduction to Discrete Mathematics"
      ],
      "authors": [
        "Mathieu Sassolas"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "discrete-linear",
      "year": 2021,
      "edition": "Fall 2021 Edition",
      "license": "CC BY-NC 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/179/",
      "description": "Written for the QCC syllabus. Starts with logic and proof, then puts them to work.",
      "topics": [
        "Propositional & First-Order Logic",
        "Mathematical Proofs",
        "Set Theory",
        "Relations & Functions",
        "Mathematical Induction",
        "Number Theory & Combinatorics"
      ],
      "motif": "discrete-graph",
      "palette": {
        "bg": "#22223B",
        "accent": "#C9ADA7",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs100-python-project-based",
      "title": "Introduction to Computers and Programming using Python: A Project-based Approach",
      "shortTitle": "Python Projects",
      "subtitle": "Project-Based OER for CS-100",
      "courses": [
        "CS-100"
      ],
      "courseSort": 1100,
      "courseNames": [
        "Introduction to Computers and Programming"
      ],
      "authors": [
        "Esma Yildirim",
        "Daniel Garbin",
        "Mathieu Sassolas",
        "Kwang Hyun Kim"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "cs-programming",
      "year": 2021,
      "edition": "QCC OER Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF",
        "Jupyter Notebooks"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/170/",
      "description": "Python fundamentals through interdisciplinary projects, with notebook slides and datasets.",
      "topics": [
        "Python Fundamentals",
        "Lists & Strings",
        "Control Structures",
        "Functions & Modules",
        "Jupyter Notebooks",
        "Scientific Computing Projects"
      ],
      "motif": "code-brackets",
      "palette": {
        "bg": "#0F3D3E",
        "accent": "#6EE7B7",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs101-ai-writing-cpp",
      "title": "AI-infused Writing-intensive Problems for Introduction to Programming in C++",
      "shortTitle": "C++ Problem Set",
      "subtitle": "Writing-Intensive OER Module for CS-101",
      "courses": [
        "CS-101"
      ],
      "courseSort": 1101,
      "courseNames": [
        "Algorithmic Problem Solving I"
      ],
      "authors": [
        "Esma Yildirim"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "cs-programming",
      "year": 2026,
      "edition": "Problem Collection",
      "license": "CC BY-NC 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/226/",
      "description": "C++ assignments for writing-intensive sections that ask students to reflect on AI-generated content.",
      "topics": [
        "C++ Problems",
        "Technical Writing",
        "Evaluating AI Output"
      ],
      "motif": "code-brackets",
      "palette": {
        "bg": "#1E293B",
        "accent": "#38BDF8",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs102-beginning-excel",
      "title": "Beginning Excel 2019",
      "shortTitle": "Beginning Excel",
      "subtitle": "Spreadsheet Modeling & Data Analysis OER",
      "courses": [
        "CS-102"
      ],
      "courseSort": 1102,
      "courseNames": [
        "Spreadsheet Programming with MS Excel"
      ],
      "authors": [
        "Noreen Brown",
        "Barbara Lave",
        "Hallie Puncochar",
        "Julie Romey",
        "Mary Schatz",
        "Art Schneider",
        "Diane Shingledecker"
      ],
      "affiliation": "Open Oregon Educational Resources",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-systems-data",
      "year": 2020,
      "edition": "Excel 2019 Edition",
      "license": "CC BY 4.0",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "Open Oregon Pressbooks",
      "url": "https://openoregon.pressbooks.pub/beginningexcel19/",
      "description": "Step-by-step spreadsheet skills for Windows and Mac, with practice and scored assignments.",
      "topics": [
        "Formulas & Cell Referencing",
        "Logical & Lookup Functions",
        "Charts",
        "Tables",
        "Multiple Sheets"
      ],
      "motif": "database-tables",
      "palette": {
        "bg": "#14532D",
        "accent": "#86EFAC",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs103-database-design",
      "title": "Database Design (2nd Edition)",
      "shortTitle": "Database Design",
      "subtitle": "Relational Modeling & SQL Fundamentals",
      "courses": [
        "CS-103"
      ],
      "courseSort": 1103,
      "courseNames": [
        "Relational Databases with SQL"
      ],
      "authors": [
        "Adrienne Watt",
        "Nelson Eng"
      ],
      "affiliation": "BCcampus Open Education",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-systems-data",
      "year": 2014,
      "edition": "2nd Edition",
      "license": "CC BY 4.0",
      "formats": [
        "Web",
        "PDF",
        "EPUB"
      ],
      "repository": "BCcampus OpenEd",
      "url": "https://opentextbc.ca/dbdesign01/",
      "secondaryUrl": "https://open.umn.edu/opentextbooks/textbooks/database-design-2nd-edition",
      "secondaryLabel": "Open Textbook Library",
      "description": "Relational database concepts and SQL, with review exercises and a solved SQL lab.",
      "topics": [
        "Relational Model",
        "Entity-Relationship Diagrams",
        "Normalization",
        "Integrity Rules",
        "SQL"
      ],
      "motif": "database-tables",
      "palette": {
        "bg": "#164E63",
        "accent": "#67E8F9",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs201-dive-into-systems",
      "title": "Dive into Systems",
      "shortTitle": "Dive into Systems",
      "subtitle": "Computer Organization, Binary & Assembly",
      "courses": [
        "CS-201"
      ],
      "courseSort": 1201,
      "courseNames": [
        "Computer Organization and Assembly Language"
      ],
      "authors": [
        "Suzanne J. Matthews",
        "Tia Newhall",
        "Kevin C. Webb"
      ],
      "affiliation": "Open CS Textbook",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-systems-data",
      "year": 2022,
      "edition": "Free Online Edition",
      "license": "CC BY-NC-ND 4.0",
      "formats": [
        "Web"
      ],
      "repository": "DiveIntoSystems.org",
      "url": "https://diveintosystems.org/book/",
      "secondaryUrl": "https://diveintosystems.org/exercises/frontmatter.html",
      "secondaryLabel": "Interactive Exercises",
      "description": "How a computer runs a program, from binary and assembly up to the memory hierarchy.",
      "topics": [
        "Binary & Data Encoding",
        "Computer Architecture",
        "Registers & Instruction Sets",
        "Assembly Language",
        "Memory Hierarchy"
      ],
      "motif": "binary-circuit",
      "palette": {
        "bg": "#1E1B4B",
        "accent": "#A5B4FC",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs203-open-data-structures-cpp",
      "title": "Open Data Structures (in C++)",
      "shortTitle": "Data Structures C++",
      "subtitle": "Abstract Data Types, Pointers & Algorithms",
      "courses": [
        "CS-203"
      ],
      "courseSort": 1203,
      "courseNames": [
        "Algorithmic Problem Solving II in C++"
      ],
      "authors": [
        "Pat Morin"
      ],
      "affiliation": "Open Data Structures",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-programming",
      "year": 2019,
      "edition": "Edition 0.1G (C++)",
      "license": "CC BY 2.5 CA",
      "formats": [
        "PDF",
        "Web",
        "C++ Source Code"
      ],
      "repository": "OpenDataStructures.org",
      "url": "https://opendatastructures.org/ods-cpp.pdf",
      "secondaryUrl": "https://opendatastructures.org/",
      "secondaryLabel": "HTML & Source Code",
      "description": "Standard data structures with analysis and complete C++ implementations.",
      "topics": [
        "Pointers & Memory",
        "Linked Lists",
        "Stacks & Queues",
        "Recursion",
        "Trees & Hashing",
        "Searching & Sorting"
      ],
      "motif": "binary-tree",
      "palette": {
        "bg": "#0F172A",
        "accent": "#F59E0B",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs204-think-java",
      "title": "Think Java: How to Think Like a Computer Scientist (2nd Edition)",
      "shortTitle": "Think Java 2e",
      "subtitle": "Object-Oriented Problem Solving in Java",
      "courses": [
        "CS-204"
      ],
      "courseSort": 1204,
      "courseNames": [
        "Algorithmic Problem Solving II in Java"
      ],
      "authors": [
        "Allen B. Downey",
        "Chris Mayfield"
      ],
      "affiliation": "Green Tea Press",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-programming",
      "year": 2020,
      "edition": "2nd Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "Green Tea Press",
      "url": "https://greenteapress.com/wp/think-java-2e/",
      "secondaryUrl": "https://github.com/ChrisMayfield/ThinkJava2",
      "secondaryLabel": "Source Files",
      "description": "A short, hands-on path into Java and object-oriented programming.",
      "topics": [
        "Classes & Objects",
        "Inheritance & Polymorphism",
        "Exception Handling",
        "Recursion",
        "Searching & Sorting",
        "Java Graphics & GUIs"
      ],
      "motif": "code-brackets",
      "palette": {
        "bg": "#3B1D2A",
        "accent": "#FDA4AF",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "cs220-discrete-structures",
      "title": "Discrete Mathematics: An Open Introduction (4th Edition)",
      "shortTitle": "Discrete Structures",
      "subtitle": "Combinatorics, Recurrences, Graphs & Trees",
      "courses": [
        "CS-220",
        "MA-471"
      ],
      "courseSort": 1220,
      "courseNames": [
        "Discrete Structures",
        "Introduction to Discrete Mathematics"
      ],
      "authors": [
        "Oscar Levin"
      ],
      "affiliation": "Open Math Books",
      "origin": "community",
      "resourceType": "textbook",
      "category": "cs-systems-data",
      "year": 2025,
      "edition": "4th Edition",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "Web",
        "PDF"
      ],
      "repository": "OpenMathBooks.org",
      "url": "https://discrete.openmathbooks.org/dmoi4.html",
      "secondaryUrl": "https://discrete.openmathbooks.org/pdfs/dmoi4.pdf",
      "secondaryLabel": "Download PDF",
      "description": "An interactive text with exercises to try right on the page.",
      "topics": [
        "Recursion & Recurrences",
        "Generating Functions",
        "Relations & Orders",
        "Graph Theory",
        "Trees & Traversals",
        "Combinatorics"
      ],
      "motif": "binary-tree",
      "palette": {
        "bg": "#1F2937",
        "accent": "#C084FC",
        "ink": "#F8FAFC"
      }
    },
    {
      "id": "designing-computational-biology-workflows-perl",
      "title": "Designing Computational Biology Workflows with Perl - Part 1",
      "shortTitle": "Perl for Biology 1",
      "subtitle": "Part 1",
      "courses": [],
      "authors": [
        "Esma Yildirim"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "cs-programming",
      "year": 2019,
      "edition": "Lecture & Lab",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/39/",
      "secondaryUrl": "https://academicworks.cuny.edu/qb_oers/41/",
      "secondaryLabel": "Lab for Part 1",
      "description": "Linux commands, basic Perl, and the terms and file formats of gene sequencing, with a hands-on lab.",
      "topics": [
        "Perl Programming",
        "Linux",
        "Command Line",
        "File Systems",
        "Computational Biology",
        "Bioinformatics",
        "Gene Sequencing"
      ],
      "motif": "terminal",
      "palette": {
        "bg": "#123B32",
        "accent": "#5EE0A0",
        "ink": "#FFFFFF"
      },
      "courseNames": [],
      "courseSort": 9000
    },
    {
      "id": "designing-computational-biology-workflows-perl-2",
      "title": "Designing Computational Biology Workflows with Perl - Part 2",
      "shortTitle": "Perl for Biology 2",
      "subtitle": "Part 2",
      "courses": [],
      "authors": [
        "Esma Yildirim"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "cs-programming",
      "year": 2019,
      "edition": "Lecture & Lab",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/40/",
      "secondaryUrl": "https://academicworks.cuny.edu/qb_oers/42/",
      "secondaryLabel": "Lab for Part 2",
      "description": "Gene mutations, and Perl scripts that automate sequence alignment and variant calling, with a hands-on lab.",
      "topics": [
        "Perl Scripting",
        "Gene Sequencing",
        "Variant Calling",
        "DNA Mutations",
        "Sequence File Formats",
        "Workflow Automation"
      ],
      "motif": "terminal",
      "palette": {
        "bg": "#0F3A45",
        "accent": "#67D5E8",
        "ink": "#FFFFFF"
      },
      "courseNames": [],
      "courseSort": 9000
    },
    {
      "id": "designing-computational-biology-workflows-perl-vm",
      "title": "Designing Computational Biology Workflows with Perl - Part 1 & 2 (Virtual Machine Setup)",
      "shortTitle": "Perl Lab Setup",
      "subtitle": "Virtual Machine Setup for Instructors",
      "courses": [],
      "authors": [
        "Esma Yildirim"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "cs-programming",
      "year": 2019,
      "edition": "Instructor Files",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF",
        "Virtual Machine Image"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/43/",
      "description": "For instructors: the virtual machine for both Perl labs, with a setup manual. About 12 GB to download.",
      "topics": [
        "Virtual Machines",
        "Lab Setup",
        "Cloud Computing",
        "Bioinformatics"
      ],
      "motif": "terminal",
      "palette": {
        "bg": "#1F2A37",
        "accent": "#A7F3D0",
        "ink": "#FFFFFF"
      },
      "courseNames": [],
      "courseSort": 9000
    },
    {
      "id": "invitation-to-fractional-calculus",
      "title": "Invitation to Fractional Calculus",
      "shortTitle": "Fractional Calculus",
      "subtitle": "Lecture Notes",
      "courses": [],
      "authors": [
        "Lyubomir I. Boyadzhiev"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "textbook",
      "category": "calculus",
      "year": 2026,
      "edition": "Lecture Notes",
      "license": "CC BY-NC 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "CUNY Academic Works",
      "url": "https://academicworks.cuny.edu/qb_oers/221/",
      "description": "Fractional integrals, derivatives, and differential equations, for students who know standard calculus.",
      "topics": [
        "Special Functions",
        "Riemann-Liouville Integral",
        "Riemann-Liouville Derivative",
        "Caputo Derivative",
        "Fractional Differential Equations",
        "Fractional Integral Equations"
      ],
      "motif": "integral",
      "palette": {
        "bg": "#2A2F4F",
        "accent": "#F2A65A",
        "ink": "#F8FAFC"
      },
      "courseNames": [],
      "courseSort": 9000
    },
    {
      "id": "ma114-workbook",
      "title": "A Workbook for MA-114: College Algebra and Trigonometry for Technical Students",
      "shortTitle": "MA-114 Workbook",
      "subtitle": "College Algebra and Trigonometry for Technical Students",
      "courses": [
        "MA-114"
      ],
      "courseSort": 114,
      "courseNames": [
        "College Algebra and Trigonometry for Technical Students"
      ],
      "authors": [
        "Robert Holt",
        "Francis Jordan",
        "Nam Jong Moh",
        "Fei Ye"
      ],
      "affiliation": "QCC Faculty",
      "origin": "qcc-faculty",
      "resourceType": "workbook",
      "category": "algebra",
      "year": 2024,
      "edition": "Version 2024.5.7",
      "license": "CC BY-NC-SA 4.0",
      "formats": [
        "PDF"
      ],
      "repository": "QCC Math & CS OER",
      "url": "https://mathoer.netlify.app/oers/ma114_workbook_2024.pdf",
      "description": "Notes and practice for MA-114, from unit conversions and matrices to trigonometry and vectors.",
      "topics": [
        "Unit Conversions",
        "Formulas & Variation",
        "Matrices",
        "Radicals & Complex Numbers",
        "Quadratic Functions",
        "Trigonometry",
        "Vectors"
      ],
      "motif": "matrix-vectors",
      "palette": {
        "bg": "#1D3557",
        "accent": "#F4A261",
        "ink": "#F8FAFC"
      }
    }
  ]
};
