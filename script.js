

const careers = {
  software: {
    name: "Software Developer",
    category: "Software Development",
    activities: ["problem", "building", "automation"],
    work: ["coding", "investigation", "mixed"],
    math: "medium",
    skills: ["c", "python", "java", "problem"],
    learn: ["Programming fundamentals", "Data structures and algorithms", "Object-oriented programming", "Git and GitHub", "Software development"],
    projects: ["Student management application", "Expense tracker", "Library management system"],
    courses: [
      ["CS50x – Harvard", "https://cs50.harvard.edu/x/"],
      ["freeCodeCamp", "https://www.freecodecamp.org/"],
      ["GitHub Skills", "https://skills.github.com/"]
    ],
    certifications: ["Consider a recognised programming or software development course with a practical assessment. Build projects to demonstrate your skills."],
    internships: ["Search for software development internships and beginner-friendly open-source contributions."]
  },

  web: {
    name: "Web Developer",
    category: "Web Development",
    activities: ["building", "creative", "problem"],
    work: ["coding", "creative", "mixed"],
    math: "low",
    skills: ["html", "css", "javascript"],
    learn: ["HTML", "CSS", "JavaScript", "Responsive design", "Git and GitHub", "Frontend frameworks"],
    projects: ["Personal portfolio website", "College event website", "Interactive task manager"],
    courses: [
      ["MDN Web Docs", "https://developer.mozilla.org/"],
      ["freeCodeCamp Responsive Web Design", "https://www.freecodecamp.org/learn/"],
      ["The Odin Project", "https://www.theodinproject.com/"]
    ],
    certifications: ["freeCodeCamp certificates are available through project-based learning. Explore relevant web development certificates and verify their assessment requirements."],
    internships: ["Search for frontend, backend and web development internships. Include your portfolio link when applying."]
  },

  app: {
    name: "App Developer",
    category: "Application Development",
    activities: ["building", "problem", "creative"],
    work: ["coding", "mixed"],
    math: "medium",
    skills: ["java", "python", "javascript"],
    learn: ["Programming fundamentals", "Mobile application development", "User interface design", "APIs", "Databases", "Testing"],
    projects: ["Personal expense app", "Study planner app", "Campus information app"],
    courses: [
      ["Android Developers", "https://developer.android.com/"],
      ["Flutter Documentation", "https://docs.flutter.dev/"],
      ["freeCodeCamp", "https://www.freecodecamp.org/"]
    ],
    certifications: ["Explore Android or Flutter learning pathways. Focus on building and publishing demonstration projects."],
    internships: ["Search for Android, Flutter and mobile application development internships."]
  },

  data: {
    name: "Data Analyst",
    category: "Data and Analytics",
    activities: ["data", "problem", "research"],
    work: ["analysis", "investigation", "mixed"],
    math: "medium",
    skills: ["excel", "sql", "python"],
    learn: ["Excel", "SQL", "Data cleaning", "Statistics fundamentals", "Data visualisation", "Power BI or Tableau", "Python basics"],
    projects: ["Student performance analysis", "Sales dashboard", "Public dataset analysis"],
    courses: [
      ["Microsoft Learn", "https://learn.microsoft.com/training/"],
      ["Kaggle Learn", "https://www.kaggle.com/learn"],
      ["SQLBolt", "https://sqlbolt.com/"]
    ],
    certifications: ["Explore Microsoft Power BI Data Analyst certification (PL-300) when you have the required preparation. Also consider relevant beginner data analytics courses."],
    internships: ["Search for data analyst, business intelligence and reporting internships. Prepare an Excel or Power BI portfolio."]
  },

  scientist: {
    name: "Data Scientist",
    category: "Data Science",
    activities: ["data", "research", "problem"],
    work: ["analysis", "investigation"],
    math: "high",
    skills: ["python", "sql"],
    learn: ["Python", "Statistics", "Probability", "Linear algebra", "Data analysis", "Machine learning", "Model evaluation"],
    projects: ["Exploratory data analysis", "Student result prediction using a sample dataset", "Data visualisation project"],
    courses: [
      ["Kaggle Learn", "https://www.kaggle.com/learn"],
      ["StatQuest", "https://statquest.org/"],
      ["Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"]
    ],
    certifications: ["Consider recognised data science or machine learning programmes after building strong foundations. Course completion alone does not prove professional readiness."],
    internships: ["Look for data science research internships and beginner data analysis roles as stepping stones."]
  },

  ai: {
    name: "AI / Machine Learning Engineer",
    category: "Artificial Intelligence",
    activities: ["research", "problem", "data", "automation"],
    work: ["coding", "analysis", "investigation"],
    math: "high",
    skills: ["python", "sql"],
    learn: ["Python", "Statistics", "Linear algebra", "Data structures", "Machine learning", "Deep learning", "Model evaluation"],
    projects: ["Movie recommendation prototype", "Text classification project", "Simple image classification project"],
    courses: [
      ["Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"],
      ["Kaggle Learn", "https://www.kaggle.com/learn"],
      ["Hugging Face Learn", "https://huggingface.co/learn"]
    ],
    certifications: ["Explore reputable AI and cloud machine learning certification programmes after gaining foundational knowledge."],
    internships: ["Search for AI, machine learning and data science internships. Research assistant opportunities may also be useful."]
  },

  security: {
    name: "Cybersecurity Analyst",
    category: "Cybersecurity",
    activities: ["security", "problem", "research"],
    work: ["investigation", "coding", "mixed"],
    math: "medium",
    skills: ["linux", "python", "network"],
    learn: ["Computer networks", "Linux fundamentals", "Security principles", "Python basics", "Risk management", "Security monitoring"],
    projects: ["Personal security awareness guide", "Network concepts learning lab", "Security incident analysis using sample scenarios"],
    courses: [
      ["Cisco Networking Academy", "https://www.netacad.com/"],
      ["TryHackMe", "https://tryhackme.com/"],
      ["Microsoft Learn", "https://learn.microsoft.com/training/"]
    ],
    certifications: ["Explore CompTIA Security+ or Cisco security learning pathways after studying the fundamentals. Check exam costs and eligibility."],
    internships: ["Search for SOC analyst, IT security and information security internships. Check that any practical lab is legal and authorised."]
  },

  cloud: {
    name: "Cloud Engineer",
    category: "Cloud Computing",
    activities: ["problem", "automation", "building"],
    work: ["coding", "investigation", "mixed"],
    math: "medium",
    skills: ["linux", "python"],
    learn: ["Networking", "Linux", "Cloud computing basics", "Virtualisation", "Security", "Cloud architecture"],
    projects: ["Static website hosting demonstration", "Cloud architecture diagram", "Sample deployment documentation"],
    courses: [
      ["AWS Skill Builder", "https://skillbuilder.aws/"],
      ["Microsoft Learn", "https://learn.microsoft.com/training/"],
      ["Google Cloud Skills Boost", "https://www.cloudskillsboost.google/"]
    ],
    certifications: ["Explore AWS Certified Cloud Practitioner, Microsoft Azure Fundamentals (AZ-900), or Google Cloud introductory certification options. Check current exam fees."],
    internships: ["Search for cloud support, cloud operations and infrastructure internships."]
  },

  devops: {
    name: "DevOps Engineer",
    category: "DevOps and Automation",
    activities: ["automation", "problem", "building"],
    work: ["coding", "investigation"],
    math: "medium",
    skills: ["python", "linux"],
    learn: ["Linux", "Networking", "Git", "Scripting", "CI/CD concepts", "Containers", "Cloud fundamentals"],
    projects: ["Automated project build demonstration", "Simple CI workflow", "Containerised sample application"],
    courses: [
      ["GitHub Skills", "https://skills.github.com/"],
      ["Docker Getting Started", "https://docs.docker.com/get-started/"],
      ["Linux Journey", "https://linuxjourney.com/"]
    ],
    certifications: ["Explore cloud and container certifications after learning the underlying concepts."],
    internships: ["Search for DevOps, platform engineering and cloud operations internships."]
  },

  design: {
    name: "UI/UX Designer",
    category: "Design and User Experience",
    activities: ["creative", "communicating", "problem"],
    work: ["creative", "people", "mixed"],
    math: "low",
    skills: ["design", "communication"],
    learn: ["Design principles", "Colour and typography", "Wireframing", "Prototyping", "User research", "Accessibility"],
    projects: ["Redesign a college website", "Mobile app prototype", "User experience case study"],
    courses: [
      ["Figma Learn", "https://help.figma.com/hc/en-us/categories/360002051613-Learn-design"],
      ["Google UX Design information", "https://grow.google/certificates/ux-design/"],
      ["Interaction Design Foundation", "https://www.interaction-design.org/"]
    ],
    certifications: ["Google UX Design Professional Certificate is one option. Check the current programme cost and availability before enrolling."],
    internships: ["Search for UI design, UX design and product design internships. A portfolio is particularly important."]
  },

  game: {
    name: "Game Developer",
    category: "Game Development",
    activities: ["creative", "building", "problem"],
    work: ["coding", "creative", "mixed"],
    math: "medium",
    skills: ["c", "python", "java"],
    learn: ["Programming", "Game mechanics", "3D mathematics basics", "Game engines", "Physics concepts", "Testing"],
    projects: ["2D puzzle game", "Simple platform game", "Interactive game prototype"],
    courses: [
      ["Godot Documentation", "https://docs.godotengine.org/"],
      ["Unity Learn", "https://learn.unity.com/"],
      ["Unreal Engine Learning", "https://dev.epicgames.com/community/learning"]
    ],
    certifications: ["Build game projects and explore official engine learning programmes. Check current certification availability."],
    internships: ["Search for game development, game testing and technical art internships."]
  },

  database: {
    name: "Database Administrator",
    category: "Database Management",
    activities: ["data", "organising", "problem"],
    work: ["analysis", "investigation", "coding"],
    math: "medium",
    skills: ["sql", "python"],
    learn: ["SQL", "Database design", "Relational databases", "Backup concepts", "Database security", "Performance fundamentals"],
    projects: ["Library database", "Student record database", "Inventory database"],
    courses: [
      ["SQLBolt", "https://sqlbolt.com/"],
      ["PostgreSQL Tutorial", "https://www.postgresql.org/docs/current/tutorial.html"],
      ["Microsoft Learn", "https://learn.microsoft.com/training/"]
    ],
    certifications: ["Explore database-specific training and vendor certifications after practising SQL and database administration."],
    internships: ["Search for database, SQL developer and data operations internships."]
  },

  testing: {
    name: "Software Tester / QA Engineer",
    category: "Software Quality Assurance",
    activities: ["problem", "research", "organising"],
    work: ["investigation", "mixed", "analysis"],
    math: "low",
    skills: ["python", "javascript"],
    learn: ["Software testing fundamentals", "Test cases", "Bug reporting", "Manual testing", "Automation basics", "API testing"],
    projects: ["Test a sample website", "Write a test case document", "Create a simple automated test"],
    courses: [
      ["ISTQB", "https://www.istqb.org/"],
      ["Postman Learning Center", "https://learning.postman.com/"],
      ["freeCodeCamp", "https://www.freecodecamp.org/"]
    ],
    certifications: ["ISTQB Certified Tester Foundation Level is a recognised option. Check the exam fee and syllabus."],
    internships: ["Search for QA, software testing and quality assurance internships."]
  },

  network: {
    name: "Network Engineer",
    category: "Networking and IT Infrastructure",
    activities: ["problem", "hardware", "security"],
    work: ["investigation", "mixed"],
    math: "medium",
    skills: ["linux", "network"],
    learn: ["Networking fundamentals", "IP addressing", "Routing and switching", "Network security", "Linux", "Troubleshooting"],
    projects: ["Small network design diagram", "IP addressing exercise", "Network troubleshooting report"],
    courses: [
      ["Cisco Networking Academy", "https://www.netacad.com/"],
      ["Cloudflare Learning", "https://www.cloudflare.com/learning/"],
      ["Microsoft Learn", "https://learn.microsoft.com/training/"]
    ],
    certifications: ["Explore Cisco CCNA or introductory networking courses when ready. Check current exam requirements and costs."],
    internships: ["Search for network support, IT infrastructure and technical support internships."]
  },

  robotics: {
    name: "Robotics / IoT Engineer",
    category: "Robotics and Embedded Systems",
    activities: ["hardware", "building", "problem", "research"],
    work: ["hardware", "coding", "investigation"],
    math: "high",
    skills: ["c", "python"],
    learn: ["C/C++", "Python", "Electronics fundamentals", "Sensors", "Embedded systems", "Control systems"],
    projects: ["Sensor data dashboard", "Virtual robotics simulation", "Microcontroller concept project"],
    courses: [
      ["Arduino Documentation", "https://docs.arduino.cc/"],
      ["Raspberry Pi Projects", "https://projects.raspberrypi.org/"],
      ["MIT OpenCourseWare", "https://ocw.mit.edu/"]
    ],
    certifications: ["Explore embedded systems and electronics courses. Practical project experience is essential."],
    internships: ["Search for robotics, embedded systems, electronics and IoT internships."]
  },

  product: {
    name: "Technical Product Manager",
    category: "Technology Product Management",
    activities: ["organising", "communicating", "problem", "research"],
    work: ["people", "analysis", "mixed"],
    math: "medium",
    skills: ["communication", "excel"],
    learn: ["Product management fundamentals", "User research", "Problem definition", "Agile concepts", "Data interpretation", "Technical communication"],
    projects: ["Write a product requirements document", "Create a student app product plan", "Prepare a user journey map"],
    courses: [
      ["Atlassian Agile Coach", "https://www.atlassian.com/agile"],
      ["Google Project Management information", "https://grow.google/certificates/project-management/"],
      ["Figma Learn", "https://help.figma.com/"]
    ],
    certifications: ["Explore introductory product management and project management programmes. A certificate is optional; practical case studies matter."],
    internships: ["Search for product management, business analyst and product operations internships."]
  }
};

const skillLabels = {
  html: "HTML",
  css: "CSS",
  javascript: "JavaScript",
  python: "Python",
  c: "C / C++",
  java: "Java",
  sql: "SQL",
  excel: "Excel",
  design: "Design tools",
  communication: "Communication",
  linux: "Linux",
  problem: "Problem-solving",
  network: "Networking"
};

const learningPlans = [
  "Build your foundations and understand the basic concepts.",
  "Practise the essential skills through guided exercises.",
  "Create a small project and document your work.",
  "Build a larger portfolio project and seek feedback."
];

const form = document.getElementById("careerForm");
const modeInputs = document.querySelectorAll('input[name="mode"]');
const goalField = document.getElementById("goalField");
const goalSelect = document.getElementById("goal");

modeInputs.forEach(input => {
  input.addEventListener("change", () => {
    const hasGoal = document.querySelector('input[name="mode"]:checked').value === "goal";
    goalField.classList.toggle("hidden", !hasGoal);
    goalSelect.required = hasGoal;
  });
});

function checkedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)]
    .map(input => input.value);
}

function mathScore(studentMath, careerMath) {
  const levels = { low: 1, medium: 2, high: 3, veryhigh: 4 };
  const difference = Math.abs(levels[studentMath] - levels[careerMath]);
  return Math.max(0, 3 - difference);
}

function calculateMatch(career, profile) {
  let score = 0;
  let possible = 0;

  career.activities.forEach(activity => {
    possible += 3;
    if (profile.activities.includes(activity)) score += 3;
  });

  career.work.forEach(work => {
    possible += 3;
    if (profile.workStyle === work || profile.workStyle === "mixed" || profile.workStyle === "unsure") score += 2;
  });

  possible += 3;
  score += mathScore(profile.math, career.math);

  career.skills.forEach(skill => {
    possible += 1;
    if (profile.skills.includes(skill)) score += 1;
  });

  if (profile.problemSolving === "good" || profile.problemSolving === "strong") score += 2;
  possible += 2;

  return Math.round((score / possible) * 100);
}

function makeProfile() {
  return {
    name: document.getElementById("name").value.trim(),
    education: document.getElementById("education").value,
    level: document.getElementById("level").value,
    mode: document.querySelector('input[name="mode"]:checked').value,
    goal: document.getElementById("goal").value,
    activities: checkedValues("activities"),
    workStyle: document.getElementById("workStyle").value,
    math: document.querySelector('input[name="math"]:checked').value,
    problemSolving: document.getElementById("problemSolving").value,
    skills: checkedValues("skills").filter(skill => skill !== "none"),
    hours: Number(document.getElementById("hours").value),
    extra: document.getElementById("goalDescription").value.trim()
  };
}

function skillGap(career, profile) {
  return career.learn.filter(item => {
    const related = {
      "HTML": ["html"],
      "CSS": ["css"],
      "JavaScript": ["javascript"],
      "Python": ["python"],
      "SQL": ["sql"],
      "Excel": ["excel"],
      "Linux": ["linux"]
    };

    const mapped = related[item] || [];
    return !mapped.some(skill => profile.skills.includes(skill));
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function list(items) {
  return `<ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
}

function links(items) {
  return `<ul>${items.map(item =>
    `<li><a class="resource-link" href="${item[1]}" target="_blank" rel="noopener noreferrer">${escapeHTML(item[0])}</a></li>`
  ).join("")}</ul>`;
}

function renderCareerCard(id, career, score, profile) {
  const gaps = skillGap(career, profile);
  return `
    <div class="report-card">
      <h3>${escapeHTML(career.name)}</h3>
      <p><strong>Interest alignment: ${score}%</strong></p>
      <p>${escapeHTML(career.category)}</p>
      <p>Why it appeared: This career shares some of the activities and work preferences you selected. This is a starting suggestion, not a test of your ability or a guarantee of job suitability.</p>
      <h4>Skills to develop</h4>
      ${list(gaps.length ? gaps : career.learn)}
      <h4>Suggested learning resources</h4>
      ${links(career.courses)}
      <h4>Project ideas</h4>
      ${list(career.projects)}
      <h4>Certification guidance</h4>
      ${list(career.certifications)}
      <h4>Internship guidance</h4>
      ${list(career.internships)}
    </div>
  `;
}

function makeRoadmap(career, profile) {
  const weeks = Math.max(4, Math.min(16, Math.ceil(12 / Math.max(1, profile.hours / 3))));
  return `
    <div class="report-card">
      <h3>Your suggested learning roadmap</h3>
      <p>This is a flexible ${weeks}-week starting plan. Adjust it according to your course schedule and learning pace.</p>
      <h4>Phase 1 – Foundations</h4>
      <p>${learningPlans[0]}</p>
      <h4>Phase 2 – Core skills</h4>
      <p>${learningPlans[1]}</p>
      <h4>Phase 3 – Practical experience</h4>
      <p>${learningPlans[2]}</p>
      <h4>Phase 4 – Portfolio and applications</h4>
      <p>${learningPlans[3]}</p>
      <h4>Recommended focus areas</h4>
      ${list(career.learn)}
    </div>
  `;
}

function internshipGuidance(career) {
  return `
    <div class="report-card">
      <h3>Finding internships</h3>
      <p>Start building skills and projects before applying. Check each opportunity's age, education, eligibility, payment, duties and application requirements.</p>
      ${list(career.internships)}
      <p>Places to explore:</p>
      ${links([
        ["AICTE Internship Portal", "https://internship.aicte-india.org/"],
        ["Internshala", "https://internshala.com/"],
        ["LinkedIn Jobs", "https://www.linkedin.com/jobs/"],
        ["GitHub Explore", "https://github.com/explore"]
      ])}
      <p>Never pay an employer to receive an internship offer. Verify the organisation and its terms before sharing personal information.</p>
    </div>
  `;
}

function showReport(profile) {
  const results = document.getElementById("results");
  const report = document.getElementById("reportContent");
  const title = document.getElementById("reportTitle");
  const intro = document.getElementById("reportIntro");

  let ranked = Object.entries(careers).map(([id, career]) => ({
    id, career, score: calculateMatch(career, profile)
  })).sort((a, b) => b.score - a.score);

  if (profile.mode === "goal") {
    const chosen = ranked.find(item => item.id === profile.goal);
    ranked = [chosen, ...ranked.filter(item => item.id !== profile.goal).slice(0, 2)];
    title.textContent = `Your ${chosen.career.name} roadmap`;
    intro.textContent = `Hello ${profile.name}, let's turn your career goal into a practical learning plan.`;
  } else {
    ranked = ranked.slice(0, 3);
    title.textContent = "Your career discovery results";
    intro.textContent = `Hello ${profile.name}, here are three career paths worth exploring based on your answers.`;
  }

  const selected = ranked[0];
  const career = selected.career;

  const profileSummary = `
    <div class="report-card">
      <h3>Your starting point</h3>
      <p><strong>Education:</strong> ${escapeHTML(profile.education)}</p>
      <p><strong>Technology level:</strong> ${escapeHTML(profile.level)}</p>
      <p><strong>Weekly learning time:</strong> ${profile.hours} hours</p>
      <p><strong>Current skills:</strong> ${profile.skills.length ? profile.skills.map(skill => escapeHTML(skillLabels[skill] || skill)).join(", ") : "No technical skills selected yet"}</p>
      <p><strong>Math comfort:</strong> ${escapeHTML(profile.math)}</p>
      <p><strong>Problem-solving:</strong> ${escapeHTML(profile.problemSolving)}</p>
    </div>
  `;

  const matches = `
    <div class="report-card">
      <h3>${profile.mode === "goal" ? "Your selected career" : "Your suggested career matches"}</h3>
      <p>These percentages show alignment with the answers you provided. They are not scientific aptitude scores, admission chances or predictions of future success.</p>
      <div class="match-list">
        ${ranked.map(item => `
          <div class="match-row">
            <strong>${escapeHTML(item.career.name)}</strong>
            <p>${item.score}% answer alignment</p>
            <span class="tag">${escapeHTML(item.career.category)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  const careerDetail = renderCareerCard(selected.id, career, selected.score, profile);
  const roadmap = makeRoadmap(career, profile);
  const internships = internshipGuidance(career);

  report.innerHTML = profileSummary + matches + careerDetail + roadmap + internships;
addProgressTracking();
  results.classList.remove("hidden");
  results.scrollIntoView({ behavior: "smooth" });
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const profile = makeProfile();

  if (profile.mode === "goal" && !profile.goal) {
    alert("Please select your career goal.");
    return;
  }

  if (profile.skills.includes("none")) profile.skills = [];

  showReport(profile);
});
function addProgressTracking() {
  const tasks = [
    "Complete the foundation topics",
    "Learn the core career skills",
    "Build your first practical project",
    "Create a portfolio and prepare applications"
  ];

  const savedProgress = JSON.parse(
    localStorage.getItem("pathfinderProgress") || "[]"
  );

  const completed = new Set(savedProgress);

  const progressHTML = `
    <div class="report-card">
      <h3>My Career Progress</h3>
      <p>Track your learning journey as you complete each phase.</p>

      <h4 id="progressText">
        ${completed.size} of 4 phases completed
      </h4>

      <progress id="careerProgress" value="${completed.size}" max="4"></progress>

      <div id="progressTasks">
        ${tasks.map((task, index) => `
          <label>
            <input
              type="checkbox"
              class="progress-checkbox"
              value="${index}"
              ${completed.has(index) ? "checked" : ""}
            >
            ${task}
          </label>
          <br>
        `).join("")}
      </div>
    </div>
  `;

  const report = document.getElementById("report");

  if (report && !document.getElementById("progressTasks")) {
    report.insertAdjacentHTML("beforeend", progressHTML);
  }

  document.querySelectorAll(".progress-checkbox").forEach(box => {
    box.addEventListener("change", () => {
      const checked = [...document.querySelectorAll(".progress-checkbox:checked")]
        .map(item => Number(item.value));

      localStorage.setItem("pathfinderProgress", JSON.stringify(checked));

      document.getElementById("careerProgress").value = checked.length;
      document.getElementById("progressText").textContent =
        `${checked.length} of 4 phases completed`;
    });
  });
}
