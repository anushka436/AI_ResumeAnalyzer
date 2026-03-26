/**
 * Resume Analyzer Service
 *
 * Tokenises resume text and job description, then computes a keyword-match
 * score with strengths, weaknesses, and actionable suggestions.
 */

/* ── Helpers ───────────────────────────────────────────────────────── */

const STOP_WORDS = new Set([
  "a","an","the","and","or","but","in","on","at","to","for","of","with",
  "is","are","was","were","be","been","being","have","has","had","do",
  "does","did","will","would","shall","should","may","might","can","could",
  "not","no","nor","so","if","then","than","too","very","just","about",
  "above","after","again","all","also","am","any","as","because","before",
  "between","both","by","during","each","few","from","further","get","got",
  "he","her","here","hers","herself","him","himself","his","how","i","into",
  "it","its","itself","let","me","more","most","my","myself","now","only",
  "other","our","ours","ourselves","out","over","own","same","she","some",
  "such","that","their","theirs","them","themselves","these","they","this",
  "those","through","under","until","up","us","we","what","when","where",
  "which","while","who","whom","why","you","your","yours","yourself",
  "yourselves","able","across","almost","along","already","although",
  "among","another","around","away","back","became","become","becomes",
  "behind","below","beside","besides","beyond","came","come","could",
  "every","everything","everywhere","find","first","found","give","go",
  "going","gone","great","however","include","including","keep","last",
  "like","long","look","made","make","making","many","much","must","need",
  "never","new","next","nothing","often","old","once","one","per","put",
  "quite","really","right","said","say","see","seem","since","still",
  "take","tell","thing","think","three","time","together","two","upon",
  "us","use","used","using","want","way","well","went","without","work",
  "working","year","years",
]);

const SKILL_CATEGORIES = {
  languages: ["javascript","typescript","python","java","c++","c#","ruby","go","rust","swift","kotlin","php","scala","r","sql","html","css"],
  frameworks: ["react","angular","vue","next.js","express","django","flask","spring","rails","laravel","svelte","nuxt","nestjs","fastapi"],
  tools: ["git","docker","kubernetes","aws","azure","gcp","jenkins","terraform","ansible","nginx","linux","jira","figma","webpack","vite"],
  databases: ["postgresql","mysql","mongodb","redis","elasticsearch","dynamodb","sqlite","firebase","cassandra","oracle"],
  concepts: ["agile","scrum","ci/cd","devops","microservices","rest","graphql","tdd","oop","functional","machine-learning","deep-learning","data-structures","algorithms"],
};

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function extractKeywords(text) {
  const tokens = tokenize(text);
  const freq = {};
  for (const t of tokens) {
    freq[t] = (freq[t] || 0) + 1;
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .map(([word]) => word);
}

/* ── Main analyser ─────────────────────────────────────────────────── */

function analyzeResume(resumeText, jobDesc) {
  const jobKeywords = [...new Set(extractKeywords(jobDesc))];
  const resumeTokens = tokenize(resumeText);
  const resumeTokenSet = new Set(resumeTokens);

  const matchedKeywords = [];
  const missingKeywords = [];

  for (const kw of jobKeywords) {
    if (resumeTokenSet.has(kw)) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const score =
    jobKeywords.length === 0
      ? 0
      : Math.round((matchedKeywords.length / jobKeywords.length) * 100);

  // ── Strengths ──
  const strengths = [];

  // Identify skill categories present
  for (const [category, skills] of Object.entries(SKILL_CATEGORIES)) {
    const found = skills.filter((s) => resumeTokenSet.has(s));
    if (found.length > 0) {
      strengths.push(`Strong ${category} skills: ${found.join(", ")}`);
    }
  }

  if (matchedKeywords.length >= 10) {
    strengths.push(`Excellent keyword coverage — ${matchedKeywords.length} keywords matched from the job description.`);
  } else if (matchedKeywords.length >= 5) {
    strengths.push(`Good keyword coverage — ${matchedKeywords.length} relevant keywords found.`);
  }

  if (resumeTokens.length > 200) {
    strengths.push("Resume has good detail and depth of content.");
  }

  if (strengths.length === 0) {
    strengths.push("Resume uploaded successfully for analysis.");
  }

  // ── Weaknesses ──
  const weaknesses = [];

  if (score < 40) {
    weaknesses.push("Low overall keyword match with the job description. Resume may not pass ATS screening.");
  }

  if (resumeText.length < 300) {
    weaknesses.push("Resume appears too short. Consider adding more detail about experience and projects.");
  }

  for (const [category, skills] of Object.entries(SKILL_CATEGORIES)) {
    const required = skills.filter((s) => jobKeywords.includes(s));
    const missing = required.filter((s) => !resumeTokenSet.has(s));
    if (missing.length > 0) {
      weaknesses.push(`Missing ${category}: ${missing.join(", ")}`);
    }
  }

  if (missingKeywords.length > jobKeywords.length * 0.5) {
    weaknesses.push(`More than half of the job description keywords are missing from the resume.`);
  }

  if (weaknesses.length === 0) {
    weaknesses.push("No major weaknesses identified. Great job!");
  }

  // ── Suggestions ──
  const suggestions = [];

  if (score < 40) {
    suggestions.push("Tailor your resume more closely to this specific role — mirror the language used in the job description.");
  } else if (score < 70) {
    suggestions.push("Good foundation! Incorporating a few more relevant keywords could significantly improve your match score.");
  } else {
    suggestions.push("Excellent alignment! Consider fine-tuning formatting and quantifying achievements for maximum impact.");
  }

  if (missingKeywords.length > 0) {
    const top = missingKeywords.slice(0, 8).join(", ");
    suggestions.push(`Add these high-priority missing keywords where they genuinely apply: ${top}`);
  }

  if (resumeText.length < 300) {
    suggestions.push("Expand your resume with more detail about your experience, projects, and technical skills.");
  }

  suggestions.push("Use action verbs and quantify results where possible (e.g., 'Reduced load time by 40%').");

  return { score, matchedKeywords, missingKeywords, strengths, weaknesses, suggestions };
}

module.exports = { analyzeResume };
