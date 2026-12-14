const STORAGE_KEY = "pathpilot.workspace.v2";
const LEGACY_KEYS = ["pathpilot.workspace.v1", "careerpathr.workspace.v1"];
const ALL_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const starterData = {
  version: 2,
  remindersEnabled: true,
  compareToApril: false,
  selectedMonth: ALL_MONTHS[new Date().getMonth()],
  profile: {
    fullName: "",
    email: "admin@pathpilot.edu",
    major: "Computer Science & UX",
    academicYear: "Junior · 2026",
    bio: "Building front-end projects and preparing for upcoming internships.",
  },
  grades: [
    { id: "g-1", course: "Front-End Web Development", code: "CS 240", credits: 4, grade: "A", status: "Completed" },
    { id: "g-2", course: "Human-Computer Interaction", code: "HCI 210", credits: 3, grade: "A-", status: "Completed" },
    { id: "g-3", course: "Data Structures & Algorithms", code: "CS 220", credits: 4, grade: "B+", status: "Completed" },
    { id: "g-4", course: "Technical Communication", code: "ENG 205", credits: 3, grade: "A", status: "In progress" },
  ],
  assignments: [
    { id: "as-1", title: "Responsive Portfolio Layout", course: "CS 240 · Front-End Web", dueDate: "2026-12-18", points: 100, status: "Pending" },
    { id: "as-2", title: "User Interview Synthesis Report", course: "HCI 210 · Interaction Design", dueDate: "2026-12-20", points: 80, status: "Submitted" },
    { id: "as-3", title: "Algorithm Complexity Worksheet", course: "CS 220 · Data Structures", dueDate: "2026-12-15", points: 50, status: "Graded" },
    { id: "as-4", title: "Case Study Draft Review", course: "ENG 205 · Technical Comm", dueDate: "2026-12-22", points: 75, status: "Pending" },
  ],
  finances: [
    { id: "f-1", item: "Tuition & Registration", term: "December 2026", dueDate: "2026-12-01", amount: 2450, type: "charge", status: "Paid" },
    { id: "f-2", item: "Merit Academic Scholarship", term: "December 2026", dueDate: "2026-12-01", amount: 1200, type: "credit", status: "Paid" },
    { id: "f-3", item: "Digital Lab & Studio Fee", term: "December 2026", dueDate: "2026-12-20", amount: 185, type: "charge", status: "Upcoming" },
    { id: "f-4", item: "Career Readiness Workshop", term: "December 2026", dueDate: "2026-12-28", amount: 65, type: "charge", status: "Upcoming" },
  ],
  goals: [
    {
      id: "goal-frontend",
      title: "Become a front-end developer",
      shortName: "Front-end developer",
      category: "PRIMARY GOAL",
      icon: "flag",
      description: "Build a portfolio and get ready for junior front-end roles.",
      targetDate: "2026-08-30",
      primary: true,
      milestones: [
        { id: "m-fe-1", title: "Master semantic HTML and CSS fundamentals", done: true },
        { id: "m-fe-2", title: "Complete portfolio planning milestone", done: true },
        { id: "m-fe-3", title: "Set up GitHub repository and deployment", done: true },
        { id: "m-fe-4", title: "Create interactive JavaScript mini-projects", done: true },
        { id: "m-fe-5", title: "Build a responsive portfolio", done: false },
        { id: "m-fe-6", title: "Practice front-end technical interviews", done: false },
      ],
    },
    {
      id: "goal-ux",
      title: "Explore UX research",
      shortName: "UX research",
      category: "CAREER EXPLORATION",
      icon: "search",
      description: "Learn how researchers interview users and test prototypes.",
      targetDate: "2026-07-15",
      primary: false,
      milestones: [
        { id: "m-ux-1", title: "Read foundational user interview guides", done: true },
        { id: "m-ux-2", title: "Shadow one usability testing session", done: true },
        { id: "m-ux-3", title: "Draft an interview script for student users", done: false },
        { id: "m-ux-4", title: "Run three moderated prototype tests", done: false },
        { id: "m-ux-5", title: "Synthesize findings into a research summary", done: false },
      ],
    },
    {
      id: "goal-internships",
      title: "Prepare for internship applications",
      shortName: "Internship applications",
      category: "JOB READINESS",
      icon: "brief",
      description: "Update your résumé and shortlist five internships.",
      targetDate: "2026-06-30",
      primary: false,
      milestones: [
        { id: "m-int-1", title: "Audit current coursework projects", done: true },
        { id: "m-int-2", title: "Refresh résumé project descriptions", done: false },
        { id: "m-int-3", title: "Shortlist five summer/fall internships", done: false },
        { id: "m-int-4", title: "Submit first batch of applications", done: false },
      ],
    },
    {
      id: "goal-workspace",
      title: "Set up personal developer workspace",
      shortName: "Developer workspace",
      category: "TECHNICAL FOCUS",
      icon: "brief",
      description: "Configure Git, editor tooling, and starter templates for coursework.",
      targetDate: "2026-05-01",
      primary: false,
      milestones: [
        { id: "m-ws-1", title: "Configure Git and SSH keys", done: true },
        { id: "m-ws-2", title: "Set up linting and formatting presets", done: true },
        { id: "m-ws-3", title: "Create reusable starter project template", done: true },
      ],
    },
  ],
  tasks: [
    { id: "t-1", title: "Sketch portfolio homepage", goalId: "goal-frontend", dueDate: "2026-05-18", status: "in_progress", priority: "High", isToday: true, weekBucket: 3 },
    { id: "t-2", title: "Draft interview questions", goalId: "goal-ux", dueDate: "2026-05-20", status: "todo", priority: "Normal", weekBucket: 3 },
    { id: "t-3", title: "Update résumé project descriptions", goalId: "goal-internships", dueDate: "2026-05-22", status: "in_progress", priority: "High", weekBucket: 3 },
    { id: "t-4", title: "Practice CSS Grid layouts", goalId: "goal-frontend", dueDate: "2026-05-25", status: "todo", priority: "Normal", weekBucket: 3 },
    { id: "t-5", title: "Set up portfolio repository", goalId: "goal-frontend", dueDate: "2026-05-18", status: "done", priority: "Normal", weekBucket: 3 },
    { id: "t-6", title: "Review three internship postings", goalId: "goal-internships", dueDate: "2026-05-15", status: "done", priority: "Normal", weekBucket: 2 },
    { id: "t-7", title: "Outline case study structure", goalId: "goal-frontend", dueDate: "2026-05-14", status: "done", priority: "Normal", weekBucket: 2 },
    { id: "t-8", title: "Complete responsive flexbox drill", goalId: "goal-frontend", dueDate: "2026-05-12", status: "done", priority: "Normal", weekBucket: 2 },
    { id: "t-9", title: "Organize UX research notes", goalId: "goal-ux", dueDate: "2026-05-09", status: "done", priority: "Normal", weekBucket: 1 },
    { id: "t-10", title: "Clean up GitHub profile README", goalId: "goal-frontend", dueDate: "2026-05-06", status: "done", priority: "Normal", weekBucket: 1 },
    { id: "t-11", title: "Pick portfolio color palette", goalId: "goal-frontend", dueDate: "2026-05-03", status: "done", priority: "Normal", weekBucket: 0 },
    { id: "t-12", title: "Audit monthly coursework deadlines", goalId: "goal-internships", dueDate: "2026-04-29", status: "done", priority: "Normal", weekBucket: -1 },
  ],
  skills: [
    { id: "s-1", name: "HTML & CSS", goalId: "goal-frontend", category: "Technical", icon: "code", progress: 75, nextActivity: "Build a responsive portfolio section." },
    { id: "s-2", name: "JavaScript fundamentals", goalId: "goal-frontend", category: "Technical", icon: "code", progress: 50, nextActivity: "Create a simple to-do list with DOM events." },
    { id: "s-3", name: "Figma", goalId: "goal-ux", category: "Design", icon: "layout", progress: 45, nextActivity: "Prototype an interview scheduling flow." },
    { id: "s-4", name: "Technical writing", goalId: "goal-internships", category: "Communication", icon: "write", progress: 30, nextActivity: "Write a short case study for one project." },
  ],
  activities: [
    { id: "a-1", kind: "task", title: "Set up portfolio repository", dateLabel: "May 18" },
    { id: "a-2", kind: "milestone", title: "Finished the portfolio planning milestone", dateLabel: "May 15" },
  ],
};

function normalizeLegacyData(parsed) {
  const base = structuredClone(starterData);
  const goals = Array.isArray(parsed.goals)
    ? parsed.goals.map((g, index) => ({
        id: g.id || createId("goal"),
        title: g.title || "Untitled goal",
        shortName: g.shortName || g.title || "Goal",
        category: g.category || "CAREER EXPLORATION",
        icon: g.icon || (index === 0 ? "flag" : index % 2 === 1 ? "search" : "brief"),
        description: g.description || "Break this goal down into achievable milestones.",
        targetDate: g.targetDate || "",
        primary: typeof g.primary === "boolean" ? g.primary : index === 0,
        milestones: Array.isArray(g.milestones) ? g.milestones : [],
      }))
    : base.goals;

  const tasks = Array.isArray(parsed.tasks)
    ? parsed.tasks.map((t) => ({
        id: t.id || createId("task"),
        title: t.title || "Untitled task",
        goalId: t.goalId || "",
        dueDate: t.dueDate || "2026-05-20",
        status: t.status || (t.done ? "done" : "todo"),
        priority: t.priority || "Normal",
        isToday: Boolean(t.isToday),
        weekBucket: typeof t.weekBucket === "number" ? t.weekBucket : 3,
      }))
    : base.tasks;

  return {
    version: 2,
    remindersEnabled: typeof parsed.remindersEnabled === "boolean" ? parsed.remindersEnabled : true,
    compareToApril: Boolean(parsed.compareToApril),
    selectedMonth: ALL_MONTHS.includes(parsed.selectedMonth) ? parsed.selectedMonth : base.selectedMonth,
    profile: parsed.profile && typeof parsed.profile === "object" ? { ...base.profile, ...parsed.profile } : base.profile,
    grades: Array.isArray(parsed.grades) ? parsed.grades : base.grades,
    assignments: Array.isArray(parsed.assignments) ? parsed.assignments : base.assignments,
    finances: Array.isArray(parsed.finances) ? parsed.finances : base.finances,
    goals,
    tasks,
    skills: Array.isArray(parsed.skills) ? parsed.skills : base.skills,
    activities: Array.isArray(parsed.activities) ? parsed.activities : base.activities,
  };
}

function loadData() {
  try {
    const savedV2 = localStorage.getItem(STORAGE_KEY);
    if (savedV2) {
      const parsed = JSON.parse(savedV2);
      if (parsed && Array.isArray(parsed.goals) && Array.isArray(parsed.tasks)) {
        return normalizeLegacyData(parsed);
      }
    }
    for (const key of LEGACY_KEYS) {
      const legacy = localStorage.getItem(key);
      if (legacy) {
        const parsed = JSON.parse(legacy);
        if (parsed && Array.isArray(parsed.goals) && Array.isArray(parsed.tasks)) {
          return normalizeLegacyData(parsed);
        }
      }
    }
    return structuredClone(starterData);
  } catch (error) {
    console.error("Could not load PathPilot workspace data.", error);
    return structuredClone(starterData);
  }
}

let data = loadData();
let currentView = "overview";
let goalFilter = "active"; // active | completed | all
let taskFilter = "all"; // all | todo | in_progress | done
let showCompletedTasks = true;
let taskSearchQuery = "";
let taskPage = 0;
const TASKS_PER_PAGE = 6;
let skillFilter = "all"; // all | Technical | Design | Communication
let assignmentFilter = "all"; // all | Pending | Submitted | Graded

let editingGoalId = null;
let detailGoalId = null;
let editingSkillId = null;
let toastTimer;

let aiRecommendations = null;
let recommendationsLoading = false;
let recommendationsError = "";
let recommendationsRequestId = 0;

const REMEMBERED_USER_KEY = "pathpilot.remembered_username";

let currentAdminUser = null;

const loginScreenEl = document.querySelector("#login-screen");
const appShellEl = document.querySelector("#app-shell");
const floatingShortcutsEl = document.querySelector("#floating-shortcuts");
const loginFormEl = document.querySelector("#login-form");
const loginUsernameEl = document.querySelector("#login-username");
const loginPasswordEl = document.querySelector("#login-password");
const loginRememberEl = document.querySelector("#login-remember");
const loginSubmitBtn = document.querySelector("#login-submit-btn");
const loginFeedbackEl = document.querySelector("#login-feedback");
const adminUsernameLabelEl = document.querySelector("#admin-username-label");
const sidebarAdminNameEl = document.querySelector("#sidebar-admin-name");
const sidebarMonthSelectEl = document.querySelector("#sidebar-month-select");
const signoutButtonEl = document.querySelector("#signout-button");
const mobileMenuButtonEl = document.querySelector("#mobile-menu-btn");
const profileButtonEl = document.querySelector("#profile-button");

const viewRoot = document.querySelector("#view-root");
const pageTitleEl = document.querySelector("#page-title");
const remindersToggleEl = document.querySelector("#reminders-toggle");
const sidebarEl = document.querySelector(".sidebar");
const sidebarBackdropEl = document.querySelector("#sidebar-backdrop");

const goalDialog = document.querySelector("#goal-dialog");
const goalDetailDialog = document.querySelector("#goal-detail-dialog");
const taskDialog = document.querySelector("#task-dialog");
const skillDialog = document.querySelector("#skill-dialog");
const helpDialog = document.querySelector("#help-dialog");
const gradeDialog = document.querySelector("#grade-dialog");
const assignmentDialog = document.querySelector("#assignment-dialog");

const recommendationsButton = document.querySelector("#get-recommendations-button");
const recommendationsStatus = document.querySelector("#recommendations-status");
const recommendationsList = document.querySelector("#recommendations-list");

const VIEW_META = {
  overview: { title: "Overview", theme: "light" },
  "career-goals": { title: "Career goals", theme: "light" },
  tasks: { title: "Tasks", theme: "light" },
  skills: { title: "Skills", theme: "light" },
  progress: { title: "Progress", theme: "light" },
  "my-grades": { title: "My Grades", theme: "light" },
  "edit-profile": { title: "Edit Profile", theme: "light" },
  assignments: { title: "Assignments", theme: "light" },
  "financial-services": { title: "Financial Services", theme: "light" },
};

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function getDisplayName() {
  return (data.profile?.fullName || "").trim() || currentAdminUser || "Admin";
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

function saveData() {
  recommendationsRequestId += 1;
  aiRecommendations = null;
  recommendationsLoading = false;
  recommendationsError = "";
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Could not save PathPilot workspace data.", error);
    showToast("Your changes could not be saved in this browser.");
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

function goalProgress(goal) {
  if (!goal.milestones.length) return 0;
  const doneCount = goal.milestones.filter((m) => m.done).length;
  return Math.round((doneCount / goal.milestones.length) * 100);
}

function isGoalComplete(goal) {
  return goal.milestones.length > 0 && goal.milestones.every((m) => m.done);
}

function nextMilestoneText(goal) {
  const next = goal.milestones.find((m) => !m.done);
  if (next) return next.title;
  return goal.milestones.length ? "All milestones complete" : "Add your first milestone";
}

function formatShortDate(iso) {
  if (!iso) return "No date";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(d);
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function recordCompletionActivity(kind, title) {
  const date = getLocalDateKey();
  data.activities.unshift({
    id: createId("a"),
    kind,
    title,
    date,
    dateLabel: formatShortDate(date),
  });
}

function getStreakSummary() {
  const today = new Date();
  const todayKey = getLocalDateKey(today);
  const completedDays = new Set(data.activities
    .filter((activity) => (
      ["task", "milestone"].includes(activity.kind)
      && typeof activity.date === "string"
      && /^\d{4}-\d{2}-\d{2}$/.test(activity.date)
      && getLocalDateKey(new Date(`${activity.date}T12:00:00`)) === activity.date
      && activity.date <= todayKey
    ))
    .map((activity) => activity.date));

  let currentStreak = 0;
  const currentDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!completedDays.has(todayKey)) currentDate.setDate(currentDate.getDate() - 1);
  while (completedDays.has(getLocalDateKey(currentDate))) {
    currentStreak += 1;
    currentDate.setDate(currentDate.getDate() - 1);
  }

  let bestStreak = 0;
  let runningStreak = 0;
  let previousDayNumber = null;
  Array.from(completedDays).sort().forEach((date) => {
    const [year, month, day] = date.split("-").map(Number);
    const dayNumber = Date.UTC(year, month - 1, day) / 86_400_000;
    runningStreak = previousDayNumber === dayNumber - 1 ? runningStreak + 1 : 1;
    bestStreak = Math.max(bestStreak, runningStreak);
    previousDayNumber = dayNumber;
  });

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6 + index);
    const dateKey = getLocalDateKey(date);
    return {
      label: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date),
      dateLabel: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date),
      complete: completedDays.has(dateKey),
      today: dateKey === todayKey,
    };
  });

  return { currentStreak, bestStreak, completedToday: completedDays.has(todayKey), week };
}

function formatFullDate(iso) {
  if (!iso) return "No target date";
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(d);
}

function getGoalShortLabel(goalId) {
  const g = data.goals.find((item) => item.id === goalId);
  return g ? (g.shortName || g.title) : "General";
}

function getPrimaryGoal() {
  const active = data.goals.filter((g) => !isGoalComplete(g));
  return active.find((g) => g.primary) || active[0] || data.goals[0] || null;
}

function getSkillIconPath(iconName, theme) {
  if (theme === "light") {
    if (iconName === "layout") return "assets/163820803960ed4f.svg";
    if (iconName === "write") return "assets/e992babcfcdbee46.svg";
    return "assets/d2e7ebcc1af6a9b6.svg";
  }
  if (iconName === "layout") return "assets/f49f1dc7eae20989.svg";
  if (iconName === "write") return "assets/dc9339ab20918383.svg";
  return "assets/82fc6f20875bf0d2.svg";
}

function getGoalCardIconPath(iconName) {
  if (iconName === "search") return "assets/search-purple.svg";
  if (iconName === "brief") return "assets/brief-purple.svg";
  return "assets/16cc994b689a64f2.svg";
}

function renderFeaturedGoalBanner(goal, kickerLabel, actionLabel) {
  if (!goal) {
    return `
      <div class="featured-banner">
        <div class="featured-details">
          <div class="featured-kicker">${kickerLabel}</div>
          <h2 class="featured-title">Set your first career goal</h2>
          <p class="featured-desc">Give your next career move a clear direction and break it into milestones.</p>
          <button class="featured-action" type="button" data-open-new-goal>
            <span>Create goal</span>
            <img src="assets/34c3f810937eb0df.svg" width="15" height="15" alt="" />
          </button>
        </div>
      </div>`;
  }

  const pct = goalProgress(goal);
  return `
    <section class="featured-banner">
      <div class="featured-details">
        <div class="featured-kicker">${kickerLabel}</div>
        <h2 class="featured-title">${escapeHtml(goal.title)}</h2>
        <p class="featured-desc">${escapeHtml(goal.description || "Turn this ambition into clear weekly actions.")}</p>
        <button class="featured-action" type="button" data-view-goal="${escapeHtml(goal.id)}">
          <span>${actionLabel}</span>
          <img src="assets/34c3f810937eb0df.svg" width="15" height="15" alt="" />
        </button>
      </div>
      <div class="featured-progress-box">
        <div class="featured-progress-head">
          <span class="featured-progress-label">GOAL COMPLETION</span>
          <strong class="featured-progress-pct">${pct}%</strong>
        </div>
        <div class="featured-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="featured-track-fill" style="width: ${pct}%"></div>
        </div>
        <div class="featured-next">
          <img src="assets/b2d410415a3615d8.svg" width="14" height="14" alt="" />
          <span>${escapeHtml(nextMilestoneText(goal))}</span>
        </div>
      </div>
    </section>`;
}

function renderOverview() {
  const activeGoals = data.goals.filter((g) => !isGoalComplete(g));
  const doneTasks = data.tasks.filter((t) => t.status === "done");
  const primary = getPrimaryGoal();
  const streak = getStreakSummary();

  const upcomingTasks = data.tasks
    .filter((t) => t.status !== "done")
    .slice(0, 3);
  const topSkills = data.skills.slice(0, 3);

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">CAREER PLANNER    /    01</div>
        <h1 class="page-title">Your career at a glance</h1>
        <p class="page-subtitle">Pick up where you left off and see what’s coming up.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-goal>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>New goal</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="welcome-greeting">
        <div class="welcome-greeting-left">
          <img class="admin-avatar-logo" src="assets/admin-avatar.svg" width="38" height="38" alt="Admin avatar" />
          <div class="welcome-greeting-copy">
            <strong>${escapeHtml(getTimeGreeting())}, ${escapeHtml(getDisplayName())}! Welcome back to PathPilot.</strong>
            <span>Here is your career, coursework, and monthly planning snapshot for ${escapeHtml(data.selectedMonth)} 2026.</span>
          </div>
        </div>
        <span class="pill pill-light-purple pill-white-bg">${escapeHtml(data.selectedMonth)} 2026</span>
      </div>

      ${renderFeaturedGoalBanner(primary, "YOUR CURRENT FOCUS", "View goal")}

      <div class="metrics-grid">
        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/16cc994b689a64f2.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Active goals</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${activeGoals.length}</strong>
            <span class="metric-context">across your plan</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/36d2c78120294ab6.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Tasks complete</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${doneTasks.length} / ${data.tasks.length}</strong>
            <span class="metric-context">this month</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/ba5e668cf13d244f.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Skills in progress</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${data.skills.length}</strong>
            <span class="metric-context">in your learning plan</span>
          </div>
        </article>
      </div>

      <section class="streak-card" aria-labelledby="streak-title">
        <div class="streak-card-main">
          <div class="streak-intro">
            <span class="streak-flame" aria-hidden="true">🔥</span>
            <div class="streak-copy">
              <span class="streak-kicker">DAILY STREAK</span>
              <h2 id="streak-title">Build your momentum</h2>
              <p>Complete a task or milestone each day.</p>
            </div>
          </div>
          <div class="streak-count" aria-label="${streak.currentStreak} ${streak.currentStreak === 1 ? "day" : "days"} streak">
            <strong>${streak.currentStreak}</strong>
            <span>day streak</span>
          </div>
        </div>

        <div class="streak-week" role="list" aria-label="Activity for the last seven days">
          ${streak.week.map((day) => `
            <div class="streak-day${day.complete ? " is-complete" : ""}${day.today ? " is-today" : ""}"
              role="listitem" aria-label="${day.dateLabel}: ${day.complete ? "completed an activity" : "no activity"}">
              <span class="streak-day-label">${day.label}</span>
              <span class="streak-day-marker" aria-hidden="true">${day.complete ? "✓" : ""}</span>
            </div>
          `).join("")}
        </div>

        <div class="streak-footer">
          <span>Best streak <strong>${streak.bestStreak} ${streak.bestStreak === 1 ? "day" : "days"}</strong></span>
          <span>${streak.completedToday ? "You made progress today." : streak.currentStreak ? "Complete something today to keep it going." : "Your streak starts with your next completion."}</span>
        </div>
      </section>

      <div class="two-col-grid">
        <section class="panel-card">
          <div class="panel-header">
            <div class="panel-title-group">
              <h2 class="panel-title">Upcoming tasks</h2>
              <p class="panel-subtitle">Your next three deadlines.</p>
            </div>
            <button class="link-action" type="button" data-nav="tasks">
              <span>All tasks</span>
              <img src="assets/e3ad8d6c48839583.svg" width="15" height="15" alt="" />
            </button>
          </div>

          ${upcomingTasks.length ? upcomingTasks.map((task) => `
            <div class="divider"></div>
            <div class="overview-task-row">
              <button class="task-checkbox-btn ${task.status === "done" ? "checked" : ""}" type="button" data-toggle-task="${escapeHtml(task.id)}" aria-label="Toggle ${escapeHtml(task.title)}">
                ${task.status === "done" ? `<img src="assets/76e93a074d807f8d.svg" width="12" height="12" alt="" />` : ""}
              </button>
              <div class="overview-task-details">
                <span class="overview-task-title ${task.status === "done" ? "is-done" : ""}">${escapeHtml(task.title)}</span>
                <span class="overview-task-goal">${escapeHtml(getGoalShortLabel(task.goalId))}</span>
              </div>
              <span class="pill ${task.isToday ? "pill-today" : "pill-date-light"}">${task.isToday ? "Today" : escapeHtml(formatShortDate(task.dueDate))}</span>
            </div>
          `).join("") : `
            <div class="divider"></div>
            <div class="empty-state">All upcoming tasks are complete. Add a new task to keep momentum going.</div>
          `}
        </section>

        <section class="panel-card">
          <div class="panel-header">
            <div class="panel-title-group">
              <h2 class="panel-title">Learning snapshot</h2>
              <p class="panel-subtitle">Pick up where you left off.</p>
            </div>
            <button class="link-action" type="button" data-nav="skills">
              <span>All skills</span>
              <img src="assets/e3ad8d6c48839583.svg" width="15" height="15" alt="" />
            </button>
          </div>

          ${topSkills.length ? topSkills.map((skill) => `
            <div class="divider"></div>
            <div class="snapshot-row">
              <span class="icon-badge"><img src="${getSkillIconPath(skill.icon, "light")}" width="17" height="17" alt="" /></span>
              <span class="snapshot-name">${escapeHtml(skill.name)}</span>
              <strong class="snapshot-pct">${skill.progress}%</strong>
            </div>
          `).join("") : `
            <div class="divider"></div>
            <div class="empty-state">No skills tracked yet. Add a skill in the Skills view.</div>
          `}
        </section>
      </div>
    </div>`;
}

function renderCareerGoals() {
  const activeGoals = data.goals.filter((g) => !isGoalComplete(g));
  const completedGoals = data.goals.filter((g) => isGoalComplete(g));
  const primary = getPrimaryGoal();

  let listGoals = [];
  let sectionTitle = "Other active goals";
  if (goalFilter === "active") {
    listGoals = activeGoals.filter((g) => !primary || g.id !== primary.id);
    sectionTitle = "Other active goals";
  } else if (goalFilter === "completed") {
    listGoals = completedGoals;
    sectionTitle = "Completed goals";
  } else {
    listGoals = data.goals;
    sectionTitle = "All career goals";
  }

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">CAREER PLANNER    /    02</div>
        <h1 class="page-title">Career goals</h1>
        <p class="page-subtitle">Turn the roles you’re aiming for into clear milestones.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-goal>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>New goal</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="filters-bar">
        <div class="filter-tabs" role="tablist" aria-label="Filter career goals">
          <button class="filter-tab ${goalFilter === "active" ? "active" : ""}" type="button" data-goal-filter="active">Active · ${activeGoals.length}</button>
          <button class="filter-tab ${goalFilter === "completed" ? "active" : ""}" type="button" data-goal-filter="completed">Completed · ${completedGoals.length}</button>
          <button class="filter-tab ${goalFilter === "all" ? "active" : ""}" type="button" data-goal-filter="all">All goals</button>
        </div>
      </div>

      ${goalFilter === "active" ? renderFeaturedGoalBanner(primary, "PRIMARY GOAL", "View milestones") : ""}

      <h2 class="section-subheading">${sectionTitle}</h2>

      ${listGoals.length ? `
        <div class="cards-grid-2">
          ${listGoals.map((goal) => {
            const pct = goalProgress(goal);
            const complete = isGoalComplete(goal);
            return `
              <article class="goal-card-dark">
                <div class="goal-card-top">
                  <span class="icon-badge"><img src="${getGoalCardIconPath(goal.icon)}" width="17" height="17" alt="" /></span>
                  <span class="goal-cat-label">${escapeHtml(goal.category || "CAREER GOAL")}</span>
                  <span class="pill ${complete ? "pill-light-blue" : "pill-light-purple"}">${complete ? "Completed" : "In progress"}</span>
                </div>
                <h3 class="goal-card-title">${escapeHtml(goal.title)}</h3>
                <p class="goal-card-desc">${escapeHtml(goal.description || "Break this goal down into milestones.")}</p>
                <div class="progress-block">
                  <div class="progress-labels">
                    <span>Milestones complete</span>
                    <strong>${pct}%</strong>
                  </div>
                  <div class="progress-track-dark" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                    <div class="progress-fill-gradient" style="width: ${pct}%"></div>
                  </div>
                </div>
                <div class="divider"></div>
                <div class="goal-card-footer">
                  <img src="assets/4df3c71687935aa0.svg" width="15" height="15" alt="" />
                  <span class="goal-card-date">${escapeHtml(formatFullDate(goal.targetDate))}</span>
                  <button class="link-action" type="button" data-view-goal="${escapeHtml(goal.id)}">
                    <span>View goal</span>
                    <img src="assets/e3ad8d6c48839583.svg" width="15" height="15" alt="" />
                  </button>
                </div>
              </article>`;
          }).join("")}
        </div>
      ` : `<div class="empty-state">No goals match this filter yet.</div>`}
    </div>`;
}

function renderTasks() {
  const counts = {
    all: data.tasks.length,
    todo: data.tasks.filter((t) => t.status === "todo").length,
    in_progress: data.tasks.filter((t) => t.status === "in_progress").length,
    done: data.tasks.filter((t) => t.status === "done").length,
  };

  const query = taskSearchQuery.trim().toLowerCase();
  const filtered = data.tasks.filter((task) => {
    if (!showCompletedTasks && task.status === "done" && taskFilter !== "done") return false;
    if (taskFilter !== "all" && task.status !== taskFilter) return false;
    if (query) {
      const goalLabel = getGoalShortLabel(task.goalId).toLowerCase();
      return task.title.toLowerCase().includes(query) || goalLabel.includes(query);
    }
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / TASKS_PER_PAGE));
  if (taskPage >= totalPages) taskPage = totalPages - 1;
  const start = taskPage * TASKS_PER_PAGE;
  const pageItems = filtered.slice(start, start + TASKS_PER_PAGE);
  const rangeStart = filtered.length ? start + 1 : 0;
  const rangeEnd = start + pageItems.length;

  const statusMeta = {
    in_progress: { label: "In progress", cls: "pill-light-blue" },
    todo: { label: "To do", cls: "pill-light-muted" },
    done: { label: "Done", cls: "pill-light-purple" },
  };

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">CAREER PLANNER    /    03</div>
        <h1 class="page-title">Tasks</h1>
        <p class="page-subtitle">See what’s due and check off the steps you’ve finished.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-task>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>New task</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="filters-bar">
        <div class="filter-tabs" role="tablist" aria-label="Filter tasks">
          <button class="filter-tab ${taskFilter === "all" ? "active" : ""}" type="button" data-task-filter="all">All tasks · ${counts.all}</button>
          <button class="filter-tab ${taskFilter === "todo" ? "active" : ""}" type="button" data-task-filter="todo">To do · ${counts.todo}</button>
          <button class="filter-tab ${taskFilter === "in_progress" ? "active" : ""}" type="button" data-task-filter="in_progress">In progress · ${counts.in_progress}</button>
          <button class="filter-tab ${taskFilter === "done" ? "active" : ""}" type="button" data-task-filter="done">Done · ${counts.done}</button>
        </div>

        <div class="filters-right">
          <button class="toggle-control" id="show-completed-toggle" type="button" role="switch" aria-checked="${showCompletedTasks}">
            <span>Show completed</span>
            <span class="switch-img-wrap">
              <img class="switch-on" src="assets/b3d679d733d1c3bb.svg" width="34" height="20" alt="" />
              <img class="switch-off" src="assets/switch-off-light.svg" width="34" height="20" alt="" />
            </span>
          </button>

          <label class="search-box" aria-label="Search tasks">
            <img src="assets/search-muted.svg" width="15" height="15" alt="" />
            <input id="task-search-input" type="search" placeholder="Search tasks" value="${escapeHtml(taskSearchQuery)}" />
          </label>
        </div>
      </div>

      <section class="table-card">
        <div class="table-card-header">
          <div class="panel-title-group">
            <h2 class="panel-title">${escapeHtml(data.selectedMonth)} task list</h2>
            <p class="panel-subtitle">Showing ${pageItems.length} of ${filtered.length} tasks, with upcoming deadlines first.</p>
          </div>
        </div>

        <div class="tasks-table-wrap">
          <div class="tasks-table-head">
            <div></div>
            <div>Task</div>
            <div>Career goal</div>
            <div>Due date</div>
            <div>Status</div>
            <div>Priority</div>
          </div>

          ${pageItems.length ? pageItems.map((task) => {
            const st = statusMeta[task.status] || statusMeta.todo;
            const isDone = task.status === "done";
            return `
              <div class="tasks-table-row">
                <div>
                  <button class="task-checkbox-btn ${isDone ? "checked" : ""}" type="button" data-toggle-task="${escapeHtml(task.id)}" aria-label="Toggle ${escapeHtml(task.title)}">
                    ${isDone ? `<img src="assets/76e93a074d807f8d.svg" width="12" height="12" alt="" />` : ""}
                  </button>
                </div>
                <div class="task-name-cell ${isDone ? "is-done" : ""}">${escapeHtml(task.title)}</div>
                <div class="task-muted-cell">${escapeHtml(getGoalShortLabel(task.goalId))}</div>
                <div class="task-muted-cell">${escapeHtml(formatShortDate(task.dueDate))}</div>
                <div>
                  <button class="status-btn ${st.cls}" type="button" data-cycle-task="${escapeHtml(task.id)}" title="Click to change status">${st.label}</button>
                </div>
                <div class="${task.priority === "High" ? "priority-high" : "priority-normal"}">${escapeHtml(task.priority || "Normal")}</div>
              </div>`;
          }).join("") : `<div class="empty-state">No tasks match your current filters.</div>`}
        </div>

        <div class="table-pagination">
          <span>${rangeStart}–${rangeEnd} of ${filtered.length} tasks</span>
          <div class="pagination-actions">
            ${taskPage > 0 ? `<button class="pagination-btn" type="button" data-task-page="prev">← Previous</button>` : ""}
            <button class="pagination-btn" type="button" data-task-page="next" ${taskPage >= totalPages - 1 ? "disabled" : ""}>
              <span>Next page</span>
              <img src="assets/e3ad8d6c48839583.svg" width="15" height="15" alt="" />
            </button>
          </div>
        </div>
      </section>
    </div>`;
}

function renderSkills() {
  const counts = {
    all: data.skills.length,
    Technical: data.skills.filter((s) => s.category === "Technical").length,
    Design: data.skills.filter((s) => s.category === "Design").length,
    Communication: data.skills.filter((s) => s.category === "Communication").length,
  };

  const visibleSkills = skillFilter === "all"
    ? data.skills
    : data.skills.filter((s) => s.category === skillFilter);

  const badgeClassForCategory = (cat) => {
    if (cat === "Design") return "pill-light-blue";
    if (cat === "Communication") return "pill-light-pink";
    return "pill-light-purple";
  };

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">CAREER PLANNER    /    04</div>
        <h1 class="page-title">Skills</h1>
        <p class="page-subtitle">Track what you’re learning and choose what to practice next.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-skill>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>Add skill</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="learning-banner">
        <span class="icon-badge light-surface"><img src="assets/ba5e668cf13d244f.svg" width="17" height="17" alt="" /></span>
        <div class="learning-banner-copy">
          <strong>Your learning plan</strong>
          <span>${data.skills.length} skills in progress across your career goals</span>
        </div>
        <span class="pill pill-light-purple pill-white-bg">${escapeHtml(data.selectedMonth)} 2026</span>
      </div>

      <div class="filters-bar">
        <div class="filter-tabs" role="tablist" aria-label="Filter skills">
          <button class="filter-tab ${skillFilter === "all" ? "active" : ""}" type="button" data-skill-filter="all">All skills · ${counts.all}</button>
          <button class="filter-tab ${skillFilter === "Technical" ? "active" : ""}" type="button" data-skill-filter="Technical">Technical · ${counts.Technical}</button>
          <button class="filter-tab ${skillFilter === "Design" ? "active" : ""}" type="button" data-skill-filter="Design">Design · ${counts.Design}</button>
          <button class="filter-tab ${skillFilter === "Communication" ? "active" : ""}" type="button" data-skill-filter="Communication">Communication · ${counts.Communication}</button>
        </div>
      </div>

      ${visibleSkills.length ? `
        <div class="cards-grid-2">
          ${visibleSkills.map((skill) => `
            <article class="skill-card" data-edit-skill="${escapeHtml(skill.id)}" title="Click to update progress or next practice">
              <div class="skill-head">
                <span class="icon-badge"><img src="${getSkillIconPath(skill.icon, "light")}" width="17" height="17" alt="" /></span>
                <div class="skill-title-group">
                  <h3 class="skill-title">${escapeHtml(skill.name)}</h3>
                  <span class="skill-goal">${escapeHtml(getGoalShortLabel(skill.goalId))}</span>
                </div>
                <span class="pill ${badgeClassForCategory(skill.category)}">${escapeHtml(skill.category)}</span>
              </div>

              <div class="progress-block">
                <div class="progress-labels">
                  <span>Learning progress</span>
                  <strong>${skill.progress}%</strong>
                </div>
                <div class="progress-track-dark" role="progressbar" aria-valuenow="${skill.progress}" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-fill-gradient" style="width: ${skill.progress}%"></div>
                </div>
              </div>

              <div class="divider"></div>

              <div class="skill-next">
                <strong>NEXT</strong>
                <span>${escapeHtml(skill.nextActivity)}</span>
              </div>
            </article>
          `).join("")}
        </div>
      ` : `<div class="empty-state">No skills in this category yet.</div>`}
    </div>`;
}

function renderProgress() {
  const totalTasks = data.tasks.length;
  const doneTasks = data.tasks.filter((t) => t.status === "done");
  const taskCompletionPct = totalTasks ? Math.round((doneTasks.length / totalTasks) * 100) : 0;

  const milestonesReached = data.goals
    .filter((g) => !isGoalComplete(g))
    .reduce((acc, g) => acc + g.milestones.filter((m) => m.done).length, 0);

  const shortMonth = data.selectedMonth.slice(0, 3);
  const weekBuckets = [
    { label: `${shortMonth} 1–3`, april: 1, bucket: 0 },
    { label: `${shortMonth} 4–10`, april: 2, bucket: 1 },
    { label: `${shortMonth} 11–17`, april: 2, bucket: 2 },
    { label: `${shortMonth} 18–24`, april: 1, bucket: 3, current: true },
  ];

  const countsByBucket = weekBuckets.map((w) => {
    const count = doneTasks.filter((t) => t.weekBucket === w.bucket).length;
    return { ...w, count };
  });
  const maxBar = Math.max(3, ...countsByBucket.map((b) => b.count));

  const activeGoals = data.goals.filter((g) => !isGoalComplete(g));
  const monthFinishedCount = doneTasks.filter((t) => t.weekBucket >= 0).length;

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">CAREER PLANNER    /    05</div>
        <h1 class="page-title">Progress</h1>
        <p class="page-subtitle">Review your activity and see how far you’ve come.</p>
      </div>
      <select class="month-select-light" id="progress-month-select" aria-label="Select month">
        ${ALL_MONTHS.map((m) => `<option value="${m}" ${m === data.selectedMonth ? "selected" : ""}>${m} 2026</option>`).join("")}
      </select>
    </div>

    <div class="screen-modules">
      <div class="metrics-grid">
        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/36d2c78120294ab6.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Task completion</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${taskCompletionPct}%</strong>
            <span class="metric-context">${doneTasks.length} of ${totalTasks} planned</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/16cc994b689a64f2.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Milestones reached</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${milestonesReached >= 2 ? 2 : milestonesReached}</strong>
            <span class="metric-context">this month</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/ba5e668cf13d244f.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Skills in progress</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${data.skills.length}</strong>
            <span class="metric-context">this month</span>
          </div>
        </article>
      </div>

      <div class="two-col-grid">
        <section class="panel-card">
          <div class="panel-header">
            <div class="panel-title-group">
              <h2 class="panel-title">Weekly task completions</h2>
              <p class="panel-subtitle">${monthFinishedCount} tasks finished in ${escapeHtml(data.selectedMonth)} so far.</p>
            </div>
            <button class="toggle-control" id="compare-april-toggle" type="button" role="switch" aria-checked="${data.compareToApril}">
              <span>Compare to April</span>
              <span class="switch-img-wrap">
                <img class="switch-on" src="assets/b3d679d733d1c3bb.svg" width="34" height="20" alt="" />
                <img class="switch-off" src="assets/switch-off-light.svg" width="34" height="20" alt="" />
              </span>
            </button>
          </div>

          <div class="bar-chart">
            ${countsByBucket.map((item) => {
              const heightPx = Math.max(12, Math.round((item.count / maxBar) * 102));
              return `
                <div class="bar-col">
                  <div class="bar-well">
                    <span class="bar-count">${item.count}${data.compareToApril ? `<span class="bar-compare-count"> (Apr ${item.april})</span>` : ""}</span>
                    <div class="bar-fill ${item.current ? "current" : ""}" style="height: ${heightPx}px"></div>
                  </div>
                  <span class="bar-label">${item.label}</span>
                </div>`;
            }).join("")}
          </div>

          <p class="chart-footnote">Week of ${escapeHtml(shortMonth)} 18 is in progress.</p>
        </section>

        <section class="panel-card">
          <div class="panel-header">
            <div class="panel-title-group">
              <h2 class="panel-title">Progress by goal</h2>
              <p class="panel-subtitle">Milestone completion for each active goal.</p>
            </div>
          </div>

          ${activeGoals.length ? activeGoals.map((goal) => {
            const pct = goalProgress(goal);
            return `
              <div class="goal-progress-row">
                <div class="progress-labels">
                  <span>${escapeHtml(goal.title)}</span>
                  <strong>${pct}%</strong>
                </div>
                <div class="progress-track-dark" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="progress-fill-gradient" style="width: ${pct}%"></div>
                </div>
              </div>`;
          }).join("") : `<div class="empty-state">No active goals right now.</div>`}
        </section>
      </div>

      <section class="panel-card">
        <div class="panel-header">
          <div class="panel-title-group">
            <h2 class="panel-title">Recent activity</h2>
          </div>
        </div>
        ${data.activities.slice(0, 4).map((act) => `
          <div class="activity-row">
            <span class="icon-badge">
              <img src="${act.kind === "milestone" ? "assets/16cc994b689a64f2.svg" : "assets/36d2c78120294ab6.svg"}" width="17" height="17" alt="" />
            </span>
            <span class="activity-title">${escapeHtml(act.title)}</span>
            <span class="activity-date">${escapeHtml(act.dateLabel)}</span>
          </div>
        `).join("")}
      </section>
    </div>`;
}

function renderMyGrades() {
  const gpaPoints = { A: 4.0, "A-": 3.7, "B+": 3.3, B: 3.0, "B-": 2.7, "C+": 2.3, C: 2.0 };
  const totalCredits = data.grades.reduce((sum, g) => sum + Number(g.credits || 0), 0);
  const earnedCredits = data.grades.filter((g) => g.status === "Completed").reduce((sum, g) => sum + Number(g.credits || 0), 0);
  const weightedSum = data.grades.reduce((sum, g) => sum + (gpaPoints[g.grade] || 3.5) * Number(g.credits || 0), 0);
  const gpa = totalCredits ? (weightedSum / totalCredits).toFixed(2) : "0.00";

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">ADMIN    /    06</div>
        <h1 class="page-title">My Grades</h1>
        <p class="page-subtitle">Track your academic performance, credit hours, and GPA across courses.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-grade>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>Add grade</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="metrics-grid">
        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/award-purple.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Cumulative GPA</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${gpa}</strong>
            <span class="metric-context">on a 4.00 scale</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/ba5e668cf13d244f.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Credits earned</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${earnedCredits} / ${totalCredits}</strong>
            <span class="metric-context">credit hours</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/36d2c78120294ab6.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Active standing</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${Number(gpa) >= 3.5 ? "Dean’s List" : "Good Standing"}</strong>
            <span class="metric-context">${escapeHtml(data.selectedMonth)} 2026</span>
          </div>
        </article>
      </div>

      <section class="table-card">
        <div class="table-card-header">
          <div class="panel-title-group">
            <h2 class="panel-title">Course grade record</h2>
            <p class="panel-subtitle">Click a course status pill to toggle Completed or In progress.</p>
          </div>
        </div>
        <div class="tasks-table-wrap">
          <div class="grades-table-head">
            <div>Course</div>
            <div>Code</div>
            <div>Credits</div>
            <div>Grade</div>
            <div>Status</div>
          </div>
          ${data.grades.map((g) => `
            <div class="grades-table-row">
              <div class="task-name-cell">${escapeHtml(g.course)}</div>
              <div class="task-muted-cell">${escapeHtml(g.code)}</div>
              <div class="task-muted-cell">${g.credits}</div>
              <div><span class="pill pill-light-purple">${escapeHtml(g.grade)}</span></div>
              <div>
                <button class="status-btn ${g.status === "Completed" ? "pill-light-blue" : "pill-light-muted"}" type="button" data-toggle-grade-status="${escapeHtml(g.id)}">
                  ${escapeHtml(g.status)}
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    </div>`;
}

function renderEditProfile() {
  const p = data.profile || {};
  const displayName = getDisplayName();
  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">ADMIN    /    07</div>
        <h1 class="page-title">Edit Profile</h1>
        <p class="page-subtitle">Update your admin profile details, academic track, and personal bio.</p>
      </div>
    </div>

    <div class="screen-modules">
      <section class="profile-card">
        <div class="profile-card-head">
          <img src="assets/admin-avatar.svg" width="56" height="56" alt="Admin avatar" />
          <div>
            <h2>${escapeHtml(displayName)}</h2>
            <p>${escapeHtml(p.major || "Career & Academic Workspace")} · ${escapeHtml(data.selectedMonth)} 2026</p>
          </div>
        </div>

        <div class="divider"></div>

        <form id="profile-form" class="profile-form-grid">
          <div class="profile-field">
            <label for="profile-fullname">Display name</label>
            <input id="profile-fullname" name="fullName" value="${escapeHtml(p.fullName || currentAdminUser || "")}" placeholder="e.g. Sai29" maxlength="60" />
          </div>
          <div class="profile-field">
            <label for="profile-email">Email address</label>
            <input id="profile-email" name="email" type="email" value="${escapeHtml(p.email || "")}" placeholder="admin@pathpilot.edu" maxlength="100" />
          </div>
          <div class="profile-field">
            <label for="profile-major">Major / Career track</label>
            <input id="profile-major" name="major" value="${escapeHtml(p.major || "")}" placeholder="Computer Science & UX" maxlength="80" />
          </div>
          <div class="profile-field">
            <label for="profile-year">Academic standing</label>
            <input id="profile-year" name="academicYear" value="${escapeHtml(p.academicYear || "")}" placeholder="Junior · 2026" maxlength="40" />
          </div>
          <div class="profile-field full">
            <label for="profile-bio">Bio</label>
            <textarea id="profile-bio" name="bio" maxlength="300">${escapeHtml(p.bio || "")}</textarea>
          </div>
          <div class="profile-field full profile-actions">
            <button class="primary-cta" type="submit">Save profile</button>
          </div>
        </form>
      </section>
    </div>`;
}

function renderAssignments() {
  const counts = {
    all: data.assignments.length,
    Pending: data.assignments.filter((a) => a.status === "Pending").length,
    Submitted: data.assignments.filter((a) => a.status === "Submitted").length,
    Graded: data.assignments.filter((a) => a.status === "Graded").length,
  };
  const visible = assignmentFilter === "all"
    ? data.assignments
    : data.assignments.filter((a) => a.status === assignmentFilter);

  const pillClass = (st) => {
    if (st === "Graded") return "pill-light-purple";
    if (st === "Submitted") return "pill-light-blue";
    return "pill-light-pink";
  };

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">ADMIN    /    08</div>
        <h1 class="page-title">Assignments</h1>
        <p class="page-subtitle">Manage upcoming coursework, submissions, and point totals.</p>
      </div>
      <button class="primary-cta" type="button" data-open-new-assignment>
        <img src="assets/08471ebe4070198b.svg" width="16" height="16" alt="" />
        <span>New assignment</span>
      </button>
    </div>

    <div class="screen-modules">
      <div class="filters-bar">
        <div class="filter-tabs" role="tablist" aria-label="Filter assignments">
          <button class="filter-tab ${assignmentFilter === "all" ? "active" : ""}" type="button" data-assignment-filter="all">All · ${counts.all}</button>
          <button class="filter-tab ${assignmentFilter === "Pending" ? "active" : ""}" type="button" data-assignment-filter="Pending">Pending · ${counts.Pending}</button>
          <button class="filter-tab ${assignmentFilter === "Submitted" ? "active" : ""}" type="button" data-assignment-filter="Submitted">Submitted · ${counts.Submitted}</button>
          <button class="filter-tab ${assignmentFilter === "Graded" ? "active" : ""}" type="button" data-assignment-filter="Graded">Graded · ${counts.Graded}</button>
        </div>
      </div>

      <section class="table-card">
        <div class="table-card-header">
          <div class="panel-title-group">
            <h2 class="panel-title">${escapeHtml(data.selectedMonth)} assignments</h2>
            <p class="panel-subtitle">Click a status pill to cycle Pending → Submitted → Graded.</p>
          </div>
        </div>
        <div class="tasks-table-wrap">
          <div class="assignments-table-head">
            <div>Assignment</div>
            <div>Course</div>
            <div>Due date</div>
            <div>Points</div>
            <div>Status</div>
          </div>
          ${visible.length ? visible.map((a) => `
            <div class="assignments-table-row">
              <div class="task-name-cell">${escapeHtml(a.title)}</div>
              <div class="task-muted-cell">${escapeHtml(a.course)}</div>
              <div class="task-muted-cell">${escapeHtml(formatShortDate(a.dueDate))}</div>
              <div class="task-muted-cell">${a.points} pts</div>
              <div>
                <button class="status-btn ${pillClass(a.status)}" type="button" data-cycle-assignment="${escapeHtml(a.id)}">${escapeHtml(a.status)}</button>
              </div>
            </div>
          `).join("") : `<div class="empty-state">No assignments match this filter.</div>`}
        </div>
      </section>
    </div>`;
}

function renderFinancialServices() {
  const unpaidTotal = data.finances
    .filter((f) => f.type === "charge" && f.status !== "Paid")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const creditsTotal = data.finances
    .filter((f) => f.type === "credit")
    .reduce((sum, f) => sum + Number(f.amount || 0), 0);
  const nextDue = data.finances.find((f) => f.status !== "Paid");

  return `
    <div class="page-heading">
      <div class="page-intro">
        <div class="page-kicker">ADMIN    /    09</div>
        <h1 class="page-title">Financial Services</h1>
        <p class="page-subtitle">Review tuition charges, scholarships, and upcoming fee due dates.</p>
      </div>
    </div>

    <div class="screen-modules">
      <div class="metrics-grid">
        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/wallet-purple.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Current balance due</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">$${unpaidTotal.toLocaleString()}</strong>
            <span class="metric-context">${unpaidTotal === 0 ? "all settled" : "remaining"}</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/award-purple.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Scholarships & aid</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">$${creditsTotal.toLocaleString()}</strong>
            <span class="metric-context">applied</span>
          </div>
        </article>

        <article class="metric-card">
          <div class="metric-head">
            <span class="icon-badge"><img src="assets/4df3c71687935aa0.svg" width="17" height="17" alt="" /></span>
            <span class="metric-label">Next due date</span>
          </div>
          <div class="metric-value-row">
            <strong class="metric-value">${nextDue ? escapeHtml(formatShortDate(nextDue.dueDate)) : "Paid"}</strong>
            <span class="metric-context">${escapeHtml(data.selectedMonth)} 2026</span>
          </div>
        </article>
      </div>

      <section class="table-card">
        <div class="table-card-header">
          <div class="panel-title-group">
            <h2 class="panel-title">Account statement</h2>
            <p class="panel-subtitle">Manage tuition, fees, and financial aid entries.</p>
          </div>
        </div>
        <div class="tasks-table-wrap">
          <div class="finance-table-head">
            <div>Description</div>
            <div>Month</div>
            <div>Due date</div>
            <div>Amount</div>
            <div>Status</div>
          </div>
          ${data.finances.map((f) => `
            <div class="finance-table-row">
              <div class="task-name-cell">${escapeHtml(f.item)}</div>
              <div class="task-muted-cell">${escapeHtml(data.selectedMonth)} 2026</div>
              <div class="task-muted-cell">${escapeHtml(formatShortDate(f.dueDate))}</div>
              <div class="task-muted-cell">${f.type === "credit" ? "-" : ""}$${Number(f.amount).toLocaleString()}</div>
              <div>
                ${f.status === "Paid"
                  ? `<span class="pill pill-light-blue">Paid</span>`
                  : `<button class="inline-pay-btn" type="button" data-pay-finance="${escapeHtml(f.id)}">Mark paid</button>`}
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    </div>`;
}

function render() {
  const meta = VIEW_META[currentView] || VIEW_META.overview;
  document.body.classList.toggle("theme-light", meta.theme === "light");
  document.body.classList.toggle("theme-dark", meta.theme === "dark");
  pageTitleEl.textContent = meta.title;

  const displayName = getDisplayName();
  if (sidebarAdminNameEl) sidebarAdminNameEl.textContent = displayName;
  if (adminUsernameLabelEl) adminUsernameLabelEl.textContent = currentAdminUser || "admin";
  if (sidebarMonthSelectEl && sidebarMonthSelectEl.value !== data.selectedMonth) {
    sidebarMonthSelectEl.value = data.selectedMonth;
  }

  document.querySelectorAll(".nav-link").forEach((link) => {
    const active = link.dataset.view === currentView;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  remindersToggleEl.setAttribute("aria-checked", String(Boolean(data.remindersEnabled)));

  if (currentView === "overview") viewRoot.innerHTML = renderOverview();
  else if (currentView === "career-goals") viewRoot.innerHTML = renderCareerGoals();
  else if (currentView === "tasks") viewRoot.innerHTML = renderTasks();
  else if (currentView === "skills") viewRoot.innerHTML = renderSkills();
  else if (currentView === "progress") viewRoot.innerHTML = renderProgress();
  else if (currentView === "my-grades") viewRoot.innerHTML = renderMyGrades();
  else if (currentView === "edit-profile") viewRoot.innerHTML = renderEditProfile();
  else if (currentView === "assignments") viewRoot.innerHTML = renderAssignments();
  else if (currentView === "financial-services") viewRoot.innerHTML = renderFinancialServices();

  const searchInput = document.querySelector("#task-search-input");
  if (searchInput && document.activeElement === searchInput) {
    searchInput.focus();
  }
}

function setNavigationOpen(isOpen) {
  const wasOpen = sidebarEl.classList.contains("open");
  sidebarEl.classList.toggle("open", isOpen);
  sidebarEl.setAttribute("aria-hidden", String(!isOpen));
  sidebarBackdropEl.classList.toggle("visible", isOpen);
  mobileMenuButtonEl.setAttribute("aria-expanded", String(isOpen));
  mobileMenuButtonEl.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  if (isOpen) {
    requestAnimationFrame(() => {
      if (sidebarEl.classList.contains("open")) sidebarEl.querySelector(".nav-link")?.focus();
    });
  } else if (wasOpen) {
    requestAnimationFrame(() => {
      if (!sidebarEl.classList.contains("open")) mobileMenuButtonEl.focus();
    });
  }
}

function animateViewEntry() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  Array.from(viewRoot.children).forEach((section, index) => {
    const animation = section.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 380,
        delay: Math.min(index * 45, 180),
        easing: "cubic-bezier(0.2, 0.75, 0.25, 1)",
        fill: "both",
      },
    );
    animation.addEventListener("finish", () => animation.cancel(), { once: true });
  });
}

function setView(viewId, pushHistory = true) {
  currentView = VIEW_META[viewId] ? viewId : "overview";
  if (pushHistory) history.pushState(null, "", `#${currentView}`);
  setNavigationOpen(false);
  render();
  animateViewEntry();
  window.scrollTo(0, 0);
}

function populateGoalSelect(selectEl, includeEmpty = false) {
  const options = data.goals.map((g) => `<option value="${escapeHtml(g.id)}">${escapeHtml(g.title)}</option>`).join("");
  selectEl.innerHTML = (includeEmpty ? `<option value="">General</option>` : "") + options;
}

function openGoalDialog(goal = null) {
  editingGoalId = goal ? goal.id : null;
  const form = document.querySelector("#goal-form");
  form.reset();
  if (goal) {
    document.querySelector("#goal-dialog-kicker").textContent = "UPDATE GOAL";
    document.querySelector("#goal-dialog-title").textContent = "Edit career goal";
    document.querySelector("#goal-dialog-copy").textContent = "Update your goal details without losing your milestones.";
    document.querySelector("#goal-submit-button").textContent = "Save changes →";
    document.querySelector("#goal-title").value = goal.title;
    document.querySelector("#goal-description").value = goal.description || "";
    document.querySelector("#goal-category").value = goal.category || "CAREER EXPLORATION";
    document.querySelector("#goal-date").value = goal.targetDate || "";
  } else {
    document.querySelector("#goal-dialog-kicker").textContent = "CAREER PLANNER";
    document.querySelector("#goal-dialog-title").textContent = "Create a career goal";
    document.querySelector("#goal-dialog-copy").textContent = "Turn the role you’re aiming for into clear milestones.";
    document.querySelector("#goal-submit-button").textContent = "Create goal →";
  }
  goalDialog.showModal();
  document.querySelector("#goal-title").focus();
}

function openGoalDetailDialog(goalId) {
  const goal = data.goals.find((g) => g.id === goalId);
  if (!goal) return;
  detailGoalId = goal.id;
  const pct = goalProgress(goal);
  document.querySelector("#detail-kicker").textContent = goal.primary ? "PRIMARY GOAL" : (goal.category || "CAREER GOAL");
  document.querySelector("#detail-title").textContent = goal.title;
  document.querySelector("#detail-description").textContent = goal.description || "";
  document.querySelector("#detail-meta").textContent = `${pct}% complete · Target: ${formatFullDate(goal.targetDate)}`;

  const list = document.querySelector("#detail-milestones");
  list.innerHTML = goal.milestones.length
    ? goal.milestones.map((m) => `
        <label class="milestone-item ${m.done ? "done" : ""}">
          <input type="checkbox" data-toggle-milestone="${escapeHtml(m.id)}" ${m.done ? "checked" : ""} />
          <span>${escapeHtml(m.title)}</span>
        </label>
      `).join("")
    : `<div class="empty-state">No milestones yet. Add your first step below.</div>`;

  if (!goalDetailDialog.open) goalDetailDialog.showModal();
}

function openTaskDialog() {
  const form = document.querySelector("#task-form");
  form.reset();
  populateGoalSelect(document.querySelector("#task-goal"), true);
  document.querySelector("#task-due").value = "2026-05-18";
  taskDialog.showModal();
  document.querySelector("#task-title").focus();
}

function openSkillDialog(skill = null) {
  editingSkillId = skill ? skill.id : null;
  const form = document.querySelector("#skill-form");
  form.reset();
  populateGoalSelect(document.querySelector("#skill-goal"), true);
  if (skill) {
    document.querySelector("#skill-dialog-title").textContent = "Update skill";
    document.querySelector("#skill-name").value = skill.name;
    document.querySelector("#skill-category").value = skill.category;
    document.querySelector("#skill-progress").value = skill.progress;
    document.querySelector("#skill-goal").value = skill.goalId || "";
    document.querySelector("#skill-next").value = skill.nextActivity || "";
    document.querySelector("#skill-submit-btn").textContent = "Save changes →";
  } else {
    document.querySelector("#skill-dialog-title").textContent = "Add skill";
    document.querySelector("#skill-submit-btn").textContent = "Add skill →";
  }
  skillDialog.showModal();
  document.querySelector("#skill-name").focus();
}

function renderRecommendations() {
  recommendationsButton.disabled = recommendationsLoading || data.goals.length === 0;
  recommendationsButton.textContent = recommendationsLoading ? "Generating…" : "✦ Get recommendations";
  recommendationsStatus.classList.toggle("error", Boolean(recommendationsError));
  recommendationsStatus.textContent = recommendationsError
    || (recommendationsLoading ? "Reviewing your plan and preparing tailored suggestions…"
      : aiRecommendations ? "Recommendations are based on the goals and progress you shared."
        : data.goals.length ? "Request tailored advice for your current goals and tasks." : "Create a career goal before requesting recommendations.");

  if (!aiRecommendations?.length) {
    recommendationsList.innerHTML = "";
    return;
  }

  recommendationsList.innerHTML = aiRecommendations.map((rec) => {
    const goal = data.goals.find((g) => g.id === rec.goalId);
    if (!goal) return "";
    const isMilestone = rec.actionType === "add_milestone";
    return `
      <article class="coach-card">
        <div class="coach-card-tag">${isMilestone ? "Milestone suggestion" : "Task suggestion"} · ${escapeHtml(goal.title)}</div>
        <h3>${escapeHtml(rec.actionTitle)}</h3>
        <p>${escapeHtml(rec.reason)}</p>
        <button class="btn-secondary btn-compact" type="button"
          data-apply-rec="${isMilestone ? "milestone" : "task"}"
          data-goal-id="${escapeHtml(goal.id)}"
          data-rec-title="${escapeHtml(rec.actionTitle)}">
          ${isMilestone ? "＋ Add milestone" : "＋ Add task"}
        </button>
      </article>`;
  }).join("");
}

async function getAIRecommendations() {
  if (recommendationsLoading || !data.goals.length) return;
  const requestId = ++recommendationsRequestId;
  recommendationsLoading = true;
  recommendationsError = "";
  renderRecommendations();

  try {
    const response = await fetch("/api/recommendations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        goals: data.goals.slice(0, 20).map((g) => ({
          id: g.id,
          title: g.title,
          targetDate: g.targetDate || "",
          milestones: g.milestones.map(({ title, done }) => ({ title, done })),
        })),
        tasks: data.tasks.slice(0, 100).map(({ title, goalId, status }) => ({
          title,
          goalId: goalId || "",
          done: status === "done",
        })),
      }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || `Request failed (${response.status}).`);
    if (requestId !== recommendationsRequestId) return;
    aiRecommendations = result.recommendations;
  } catch (error) {
    console.error("Could not get AI career recommendations.", error);
    if (requestId === recommendationsRequestId) {
      recommendationsError = error.message || "Could not get recommendations.";
    }
  } finally {
    if (requestId === recommendationsRequestId) {
      recommendationsLoading = false;
      renderRecommendations();
    }
  }
}

// Form handlers
document.querySelector("#goal-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(event.currentTarget);
  const title = String(fd.get("title") || "").trim();
  if (!title) return;
  const description = String(fd.get("description") || "").trim();
  const category = String(fd.get("category") || "CAREER EXPLORATION");
  const targetDate = String(fd.get("date") || "");

  if (editingGoalId) {
    const goal = data.goals.find((g) => g.id === editingGoalId);
    if (goal) {
      goal.title = title;
      goal.shortName = title.length > 26 ? `${title.slice(0, 24)}…` : title;
      goal.description = description;
      goal.category = category;
      goal.targetDate = targetDate;
      showToast("Goal updated.");
    }
  } else {
    data.goals.unshift({
      id: createId("goal"),
      title,
      shortName: title.length > 26 ? `${title.slice(0, 24)}…` : title,
      category,
      icon: category === "JOB READINESS" ? "brief" : "search",
      description: description || "Break this goal down into milestones.",
      targetDate,
      primary: data.goals.length === 0,
      milestones: [],
    });
    showToast("New career goal created.");
  }

  saveData();
  render();
  if (detailGoalId && detailGoalId === editingGoalId) openGoalDetailDialog(detailGoalId);
  goalDialog.close();
  editingGoalId = null;
});

document.querySelector("#milestone-inline-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#milestone-inline-input");
  const title = input.value.trim();
  const goal = data.goals.find((g) => g.id === detailGoalId);
  if (!title || !goal) return;
  goal.milestones.push({ id: createId("m"), title, done: false });
  input.value = "";
  saveData();
  render();
  openGoalDetailDialog(goal.id);
  showToast("Milestone added.");
});

document.querySelector("#detail-edit-btn").addEventListener("click", () => {
  const goal = data.goals.find((g) => g.id === detailGoalId);
  if (!goal) return;
  goalDetailDialog.close();
  openGoalDialog(goal);
});

document.querySelector("#detail-delete-btn").addEventListener("click", () => {
  const goal = data.goals.find((g) => g.id === detailGoalId);
  if (!goal) return;
  if (!window.confirm(`Delete "${goal.title}" and unlink its tasks?`)) return;
  data.goals = data.goals.filter((g) => g.id !== goal.id);
  data.tasks = data.tasks.map((t) => (t.goalId === goal.id ? { ...t, goalId: "" } : t));
  saveData();
  render();
  goalDetailDialog.close();
  detailGoalId = null;
  showToast("Goal removed.");
});

document.querySelector("#task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(event.currentTarget);
  const title = String(fd.get("title") || "").trim();
  if (!title) return;
  const status = String(fd.get("status") || "todo");
  const dueDate = String(fd.get("dueDate") || "2026-05-18");
  const newTask = {
    id: createId("t"),
    title,
    goalId: String(fd.get("goalId") || ""),
    dueDate,
    status,
    priority: String(fd.get("priority") || "Normal"),
    isToday: dueDate === "2026-05-18",
    weekBucket: 3,
  };
  data.tasks.unshift(newTask);
  if (status === "done") {
    recordCompletionActivity("task", title);
  }
  saveData();
  render();
  taskDialog.close();
  showToast("Task added.");
});

document.querySelector("#skill-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const fd = new FormData(event.currentTarget);
  const name = String(fd.get("name") || "").trim();
  if (!name) return;
  const category = String(fd.get("category") || "Technical");
  const progress = Math.max(0, Math.min(100, Number(fd.get("progress") || 0)));
  const goalId = String(fd.get("goalId") || "");
  const nextActivity = String(fd.get("nextActivity") || "").trim();
  const icon = category === "Design" ? "layout" : category === "Communication" ? "write" : "code";

  if (editingSkillId) {
    const skill = data.skills.find((s) => s.id === editingSkillId);
    if (skill) {
      skill.name = name;
      skill.category = category;
      skill.progress = progress;
      skill.goalId = goalId;
      skill.nextActivity = nextActivity;
      skill.icon = icon;
      showToast("Skill updated.");
    }
  } else {
    data.skills.push({
      id: createId("s"),
      name,
      category,
      progress,
      goalId,
      nextActivity,
      icon,
    });
    showToast("Skill added to learning plan.");
  }

  saveData();
  render();
  skillDialog.close();
  editingSkillId = null;
});

// Global click delegation
document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const closeBtn = target.closest("[data-close-dialog]");
  if (closeBtn) {
    closeBtn.closest("dialog")?.close();
    return;
  }

  const navLink = target.closest("[data-view], [data-nav]");
  if (navLink) {
    event.preventDefault();
    const viewId = navLink.dataset.view || navLink.dataset.nav;
    if (viewId) setView(viewId, true);
    return;
  }

  if (target.closest("[data-open-new-goal]")) {
    openGoalDialog(null);
    return;
  }

  if (target.closest("[data-open-new-task]")) {
    openTaskDialog();
    return;
  }

  if (target.closest("[data-open-new-skill]")) {
    openSkillDialog(null);
    return;
  }

  const viewGoalBtn = target.closest("[data-view-goal]");
  if (viewGoalBtn) {
    openGoalDetailDialog(viewGoalBtn.dataset.viewGoal);
    return;
  }

  const goalFilterBtn = target.closest("[data-goal-filter]");
  if (goalFilterBtn) {
    goalFilter = goalFilterBtn.dataset.goalFilter;
    render();
    return;
  }

  const taskFilterBtn = target.closest("[data-task-filter]");
  if (taskFilterBtn) {
    taskFilter = taskFilterBtn.dataset.taskFilter;
    taskPage = 0;
    render();
    return;
  }

  if (target.closest("#show-completed-toggle")) {
    showCompletedTasks = !showCompletedTasks;
    taskPage = 0;
    render();
    return;
  }

  const pageBtn = target.closest("[data-task-page]");
  if (pageBtn && !pageBtn.hasAttribute("disabled")) {
    taskPage += pageBtn.dataset.taskPage === "next" ? 1 : -1;
    if (taskPage < 0) taskPage = 0;
    render();
    return;
  }

  const toggleTaskBtn = target.closest("[data-toggle-task]");
  if (toggleTaskBtn) {
    const task = data.tasks.find((t) => t.id === toggleTaskBtn.dataset.toggleTask);
    if (!task) return;
    task.status = task.status === "done" ? "todo" : "done";
    if (task.status === "done") {
      recordCompletionActivity("task", task.title);
    }
    saveData();
    render();
    return;
  }

  const cycleTaskBtn = target.closest("[data-cycle-task]");
  if (cycleTaskBtn) {
    const task = data.tasks.find((t) => t.id === cycleTaskBtn.dataset.cycleTask);
    if (!task) return;
    const order = ["todo", "in_progress", "done"];
    task.status = order[(order.indexOf(task.status) + 1) % order.length];
    if (task.status === "done") {
      recordCompletionActivity("task", task.title);
    }
    saveData();
    render();
    return;
  }

  const skillFilterBtn = target.closest("[data-skill-filter]");
  if (skillFilterBtn) {
    skillFilter = skillFilterBtn.dataset.skillFilter;
    render();
    return;
  }

  const editSkillCard = target.closest("[data-edit-skill]");
  if (editSkillCard) {
    const skill = data.skills.find((s) => s.id === editSkillCard.dataset.editSkill);
    if (skill) openSkillDialog(skill);
    return;
  }

  if (target.closest("#compare-april-toggle")) {
    data.compareToApril = !data.compareToApril;
    saveData();
    render();
    return;
  }

  if (target.closest("[data-open-new-grade]")) {
    document.querySelector("#grade-form").reset();
    gradeDialog.showModal();
    document.querySelector("#grade-course").focus();
    return;
  }

  const toggleGradeStatusBtn = target.closest("[data-toggle-grade-status]");
  if (toggleGradeStatusBtn) {
    const grade = data.grades.find((g) => g.id === toggleGradeStatusBtn.dataset.toggleGradeStatus);
    if (!grade) return;
    grade.status = grade.status === "Completed" ? "In progress" : "Completed";
    saveData();
    render();
    return;
  }

  if (target.closest("[data-open-new-assignment]")) {
    document.querySelector("#assignment-form").reset();
    document.querySelector("#assignment-due").value = "2026-12-20";
    assignmentDialog.showModal();
    document.querySelector("#assignment-title").focus();
    return;
  }

  const assignmentFilterBtn = target.closest("[data-assignment-filter]");
  if (assignmentFilterBtn) {
    assignmentFilter = assignmentFilterBtn.dataset.assignmentFilter;
    render();
    return;
  }

  const cycleAssignmentBtn = target.closest("[data-cycle-assignment]");
  if (cycleAssignmentBtn) {
    const item = data.assignments.find((a) => a.id === cycleAssignmentBtn.dataset.cycleAssignment);
    if (!item) return;
    const order = ["Pending", "Submitted", "Graded"];
    item.status = order[(order.indexOf(item.status) + 1) % order.length];
    saveData();
    render();
    return;
  }

  const payFinanceBtn = target.closest("[data-pay-finance]");
  if (payFinanceBtn) {
    const item = data.finances.find((f) => f.id === payFinanceBtn.dataset.payFinance);
    if (!item) return;
    item.status = "Paid";
    saveData();
    render();
    showToast(`Marked "${item.item}" as paid.`);
    return;
  }

  const applyRecBtn = target.closest("[data-apply-rec]");
  if (applyRecBtn) {
    const kind = applyRecBtn.dataset.applyRec;
    const goalId = applyRecBtn.dataset.goalId;
    const title = applyRecBtn.dataset.recTitle;
    const goal = data.goals.find((g) => g.id === goalId);
    if (!goal || !title) return;
    if (kind === "milestone") {
      goal.milestones.push({ id: createId("m"), title, done: false });
      showToast("Milestone added to goal.");
    } else {
      data.tasks.unshift({ id: createId("t"), title, goalId, dueDate: "2026-05-21", status: "todo", priority: "Normal", weekBucket: 3 });
      showToast("Task added to task list.");
    }
    saveData();
    render();
    renderRecommendations();
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target instanceof HTMLSelectElement && target.id === "progress-month-select") {
    data.selectedMonth = target.value;
    saveData();
    render();
    return;
  }
  if (!(target instanceof HTMLInputElement)) return;
  if (target.matches("[data-toggle-milestone]")) {
    const goal = data.goals.find((g) => g.id === detailGoalId);
    const milestone = goal?.milestones.find((m) => m.id === target.dataset.toggleMilestone);
    if (!milestone) return;
    milestone.done = target.checked;
    if (milestone.done) {
      recordCompletionActivity("milestone", `Completed milestone: ${milestone.title}`);
    }
    saveData();
    render();
    openGoalDetailDialog(goal.id);
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target instanceof HTMLInputElement && target.id === "task-search-input") {
    const pos = target.selectionStart ?? target.value.length;
    taskSearchQuery = target.value;
    taskPage = 0;
    render();
    const restored = document.querySelector("#task-search-input");
    if (restored) {
      restored.focus();
      restored.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;

  if (form.id === "profile-form") {
    event.preventDefault();
    const fd = new FormData(form);
    data.profile = {
      fullName: String(fd.get("fullName") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      major: String(fd.get("major") || "").trim(),
      academicYear: String(fd.get("academicYear") || "").trim(),
      bio: String(fd.get("bio") || "").trim(),
    };
    saveData();
    render();
    showToast("Profile updated.");
    return;
  }

  if (form.id === "grade-form") {
    event.preventDefault();
    const fd = new FormData(form);
    const course = String(fd.get("course") || "").trim();
    const code = String(fd.get("code") || "").trim();
    if (!course || !code) return;
    data.grades.unshift({
      id: createId("g"),
      course,
      code,
      credits: Number(fd.get("credits") || 3),
      grade: String(fd.get("grade") || "A"),
      status: String(fd.get("status") || "Completed"),
    });
    saveData();
    render();
    gradeDialog.close();
    showToast("Course grade added.");
    return;
  }

  if (form.id === "assignment-form") {
    event.preventDefault();
    const fd = new FormData(form);
    const title = String(fd.get("title") || "").trim();
    const course = String(fd.get("course") || "").trim();
    if (!title || !course) return;
    data.assignments.unshift({
      id: createId("as"),
      title,
      course,
      dueDate: String(fd.get("dueDate") || "2026-12-20"),
      points: Number(fd.get("points") || 100),
      status: "Pending",
    });
    saveData();
    render();
    assignmentDialog.close();
    showToast("Assignment added.");
  }
});

if (sidebarMonthSelectEl) {
  sidebarMonthSelectEl.innerHTML = ALL_MONTHS.map((m) => `<option value="${m}">${m} 2026</option>`).join("");
  sidebarMonthSelectEl.value = data.selectedMonth;
  sidebarMonthSelectEl.addEventListener("change", () => {
    data.selectedMonth = sidebarMonthSelectEl.value;
    saveData();
    render();
  });
}

remindersToggleEl.addEventListener("click", () => {
  data.remindersEnabled = !data.remindersEnabled;
  saveData();
  render();
  showToast(data.remindersEnabled ? "Reminders turned on." : "Reminders paused.");
});

document.querySelector("#quick-capture-button").addEventListener("click", openTaskDialog);
document.querySelector("#help-button").addEventListener("click", () => {
  renderRecommendations();
  helpDialog.showModal();
});
recommendationsButton.addEventListener("click", getAIRecommendations);

mobileMenuButtonEl.addEventListener("click", () => {
  setNavigationOpen(!sidebarEl.classList.contains("open"));
});

profileButtonEl.addEventListener("click", () => setView("edit-profile"));
sidebarBackdropEl.addEventListener("click", () => setNavigationOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sidebarEl.classList.contains("open")) {
    setNavigationOpen(false);
  }
});

window.addEventListener("popstate", () => {
  setView(location.hash.slice(1) || "overview", false);
});

function showLoginFeedback(message, isSuccess = false) {
  if (!message) {
    loginFeedbackEl.classList.add("hidden");
    loginFeedbackEl.classList.remove("success");
    loginFeedbackEl.textContent = "";
    return;
  }
  loginFeedbackEl.textContent = message;
  loginFeedbackEl.classList.toggle("success", isSuccess);
  loginFeedbackEl.classList.remove("hidden");
}

function applyAuthState(authenticated, username = "") {
  currentAdminUser = authenticated ? username : null;
  loginScreenEl.classList.toggle("hidden", authenticated);
  appShellEl.classList.toggle("hidden", !authenticated);
  floatingShortcutsEl.classList.toggle("hidden", !authenticated);

  if (authenticated) {
    adminUsernameLabelEl.textContent = username || "admin";
    const initialHash = location.hash.slice(1);
    setView(VIEW_META[initialHash] ? initialHash : "overview", false);
  } else {
    const remembered = localStorage.getItem(REMEMBERED_USER_KEY);
    if (remembered) {
      loginUsernameEl.value = remembered;
      loginRememberEl.checked = true;
    }
    loginPasswordEl.value = "";
  }
}

loginFormEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = loginUsernameEl.value.trim();
  const password = loginPasswordEl.value;
  const rememberMe = loginRememberEl.checked;
  if (!username || !password) {
    showLoginFeedback("Please enter both username and password.");
    return;
  }

  loginSubmitBtn.disabled = true;
  showLoginFeedback("");

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, rememberMe }),
    });
    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Authentication failed.");
    }

    if (rememberMe) localStorage.setItem(REMEMBERED_USER_KEY, result.username);
    else localStorage.removeItem(REMEMBERED_USER_KEY);

    applyAuthState(true, result.username);
    showToast(`Welcome back, ${result.username}.`);
  } catch (error) {
    showLoginFeedback(error.message || "Could not sign in. Please try again.");
  } finally {
    loginSubmitBtn.disabled = false;
  }
});

signoutButtonEl.addEventListener("click", async () => {
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } catch {
    // Still clear client view if network request fails
  }
  applyAuthState(false);
  showToast("Signed out.");
});

async function initAuth() {
  try {
    const response = await fetch("/api/auth/session");
    const session = await response.json();
    if (session?.authenticated) {
      applyAuthState(true, session.username);
      return;
    }
  } catch {
    // Fall back to login screen
  }
  applyAuthState(false);
}

void initAuth();
