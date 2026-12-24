/* ────────────────────────────────────────────────────────────────────
   Lesson 1.8a – TODAY and NOW
   ──────────────────────────────────────────────────────────────────── */
LESSONS.push({                          // add this lesson to the global LESSONS array
  id: "1-8a",
  title: "TODAY and NOW",

  /* ---- Story (the first thing the learner sees) ---- */
  story: "Hi! I’m Amina, TradeFlow’s manager. It’s the end of the quarter and I need to know how many days have passed since the very first order was placed on 1 January 2023. The spreadsheet shows the order date in column B, but I can also ask the sheet to tell me “today’s” date automatically.",

  /* ---- Steps the engine renders in order: explain → try → exercise → check ---- */
  steps: [

    /* ---------- Explain ---------- */
    {
      kind: "explain",
      title: "What TODAY() does",
      prose: "The function TODAY() returns the current date. In our graded exercises we treat “today” as 31 December 2026, the fixed report date, so every learner gets the same reference point."
    },

    /* ---------- Try ---------- */
    {
      kind: "try",
      title: "Show TODAY() in a cell",
      cell: "B2",
      goal: "Type =TODAY() and press Enter. The cell should display 31‑12‑2026.",
      hint: "Remember: formulas always start with ="
    },

    /* ---------- Exercise 1 ---------- */
    {
      kind: "exercise",
      title: "How many days between 2023‑01‑01 and TODAY()?",
      question: "Using TODAY() and DATEDIF, write a formula that returns the number of whole days between 1 January 2023 and today.",
      target: "H2",
      solution: "=DATEDIF(\"2023-01-01\", TODAY(), \"d\")",
      vary: ["TODAY()"],               // forces the grader to use the fixed date
      hints: [
        "Start the formula with =",
        "Use DATEDIF(first‑date, second‑date, \"d\")",
        "The first date must be quoted as a string \"YYYY‑MM‑DD\"."
      ],
      why: "DATEDIF counts whole days; the \"d\" unit tells it to return days."
    },

    /* ---------- Check 1 ---------- */
    {
      kind: "check",
      title: "Verify the day count",
      expected: 1432,                 // 31‑12‑2026 – 01‑01‑2023 = 1432 days
      error: "That’s 1432 days – exactly the time from the first order to the report date."
    },

    /* ---------- Exercise 2 ---------- */
    {
      kind: "exercise",
      title: "What year is TODAY()?",
      question: "Write a formula that extracts the year from TODAY().",
      target: "H3",
      solution: "=YEAR(TODAY())",
      vary: ["TODAY()"],
      hints: [
        "Use the YEAR() function.",
        "Wrap TODAY() inside it: =YEAR(TODAY())."
      ],
      why: "YEAR() pulls the four‑digit year from any date."
    },

    /* ---------- Check 2 ---------- */
    {
      kind: "check",
      title: "Year is 2026",
      expected: 2026,
      error: "The year is 2026 – that’s the fixed report date we use for all grading."
    },

    /* ---------- Exercise 3 ---------- */
    {
      kind: "exercise",
      title: "Month of the first order",
      question: "The first order was placed on 2023‑01‑01. Write a formula that returns the month number (1‑12) of that date.",
      target: "H4",
      solution: "=MONTH(\"2023-01-01\")",
      vary: [],
      hints: [
        "MONTH() extracts the month.",
        "Quote the date as \"YYYY‑MM‑DD\"."
      ],
      why: "helps learners recognise that month numbers start at 1."
    },

    /* ---------- Check 3 ---------- */
    {
      kind: "check",
      title: "Month is 1",
      expected: 1,
      error: "January is month 1."
    },

    /* ---------- Exercise 4 ---------- */
    {
      kind: "exercise",
      title: "Day of the month for TODAY()",
      question: "Write a formula that returns the day number (1‑31) of TODAY().",
      target: "H5",
      solution: "=DAY(TODAY())",
      vary: ["TODAY()"],
      hints: [
        "DAY() gives the day of the month.",
        "Use =DAY(TODAY())."
      ],
      why: "Useful when you need to know which day of the month a report refers to."
    },

    /* ---------- Check 4 ---------- */
    {
      kind: "check",
      title: "Day is 31",
      expected: 31,
      error: "31 December is the last day of the month, so the day number is 31."
    },

    /* ---------- Exercise 5 ---------- */
    {
      kind: "exercise",
      title: "Days since the quarter‑start",
      question: "Today is 31 December 2026. Write a formula that returns how many days have passed since the start of the quarter (1 October 2026).",
      target: "H6",
      solution: "=DATEDIF(\"2026-10-01\", TODAY(), \"d\")",
      vary: ["TODAY()"],
      hints: [
        "DATEDIF can compare any two dates.",
        "Use the start‑date \"2026-10-01\" and TODAY()."
      ],
      why: "Shows how to measure intervals that aren’t whole years."
    },

    /* ---------- Check 5 ---------- */
    {
      kind: "check",
      title: "Days since 1 Oct 2026",
      expected: 92,               // Oct 1 → Dec 31 = 92 days
      error: "From 1 October to 31 December is 92 days."
    }
  ],

  /* ---- What you can do now (real‑world tie‑in) ---- */
  "what-you-can-do-now": "You can now look at any order date and instantly know how many days have passed, how many months, or the exact year – all without leaving the spreadsheet.",

  /* ---- Teaser for the next lesson (keeps momentum) ---- */
  "teaser": "Next up: conditional totals with COUNTIF, SUMIF and the powerful IFS function."
});
