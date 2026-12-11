const stages = window.QUEST_STAGES;
const modes = window.QUEST_MODES;
const STORAGE_KEY = "kotoba-quest-progress-v1";
const PAGE_TITLES = {
  home: "ホーム",
  adventure: "冒険マップ",
  review: "まちがい復習",
  growth: "成長記録",
  awards: "実績コレクション",
  play: "ミッション",
  weekly: "総合チャレンジ"
};
const BADGES = [
  { id: "first-clear", icon: "🌱", name: "はじめの一歩", rule: "はじめてステージをクリア" },
  { id: "five-stages", icon: "🧭", name: "森の探検家", rule: "5ステージをクリア" },
  { id: "all-stages", icon: "👑", name: "ことばの勇者", rule: "15ステージをクリア" },
  { id: "hint-helper", icon: "💡", name: "ヒント名人", rule: "ヒントを使って3問正解" },
  { id: "five-days", icon: "📅", name: "コツコツ名人", rule: "5日学習" },
  { id: "word-solver", icon: "📚", name: "読解マスター", rule: "50問正解" }
];

function emptyProgress() {
  return {
    points: 0,
    stageProgress: {},
    solvedQuestionIds: [],
    history: [],
    wrongQuestions: {},
    studyDates: [],
    badges: [],
    collections: [],
    weeklyRuns: {},
    completedWeeks: [],
    activeStageId: null
  };
}

let storageReadFailed = false;
let progress = loadProgress();
let currentPage = "home";
let selectedMode = "all";
let toastTimer;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return emptyProgress();
    const defaults = emptyProgress();
    return {
      ...defaults,
      points: Number.isFinite(saved.points) && saved.points >= 0 ? saved.points : 0,
      stageProgress: saved.stageProgress && typeof saved.stageProgress === "object" ? saved.stageProgress : {},
      solvedQuestionIds: Array.isArray(saved.solvedQuestionIds) ? saved.solvedQuestionIds : [],
      history: Array.isArray(saved.history) ? saved.history : [],
      wrongQuestions: saved.wrongQuestions && typeof saved.wrongQuestions === "object" ? saved.wrongQuestions : {},
      studyDates: Array.isArray(saved.studyDates) ? saved.studyDates : [],
      badges: Array.isArray(saved.badges) ? saved.badges : [],
      collections: Array.isArray(saved.collections) ? saved.collections : [],
      weeklyRuns: saved.weeklyRuns && typeof saved.weeklyRuns === "object" ? saved.weeklyRuns : {},
      completedWeeks: Array.isArray(saved.completedWeeks) ? saved.completedWeeks : [],
      activeStageId: typeof saved.activeStageId === "string" ? saved.activeStageId : null
    };
  } catch (error) {
    storageReadFailed = true;
    console.error("学習データを読み込めませんでした。", error);
    return emptyProgress();
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("学習データを保存できませんでした。", error);
    showToast("記録を保存できませんでした。ブラウザの保存容量を確認してください。");
  }
  updateHeader();
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function normalizeAnswer(value) {
  return String(value ?? "").toLowerCase().replace(/[\s、。,.！？!?「」『』：:]/g, "");
}

function todayKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function dateFromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function weekKey() {
  const date = new Date();
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  return todayKey(date);
}

function getStage(stageId) {
  return stages.find(stage => stage.id === stageId);
}

function getMode(modeId) {
  return modes.find(mode => mode.id === modeId);
}

function getStageProgress(stageId) {
  if (!progress.stageProgress[stageId]) {
    progress.stageProgress[stageId] = {
      status: "new", index: 0, attempts: 0, feedback: null, bonusAwarded: false
    };
  }
  return progress.stageProgress[stageId];
}

function clearedStages() {
  return stages.filter(stage => progress.stageProgress[stage.id]?.status === "cleared");
}

function recommendedStage() {
  return stages.find(stage => progress.stageProgress[stage.id]?.status !== "cleared") || stages[0];
}

function getLevel() {
  return Math.floor(progress.points / 100) + 1;
}

function getTitle() {
  const level = getLevel();
  if (level >= 11) return "ことばマスター";
  if (level >= 6) return "読解の冒険家";
  if (level >= 3) return "ことばハンター";
  return "ことばのたまご";
}

function getStreak() {
  const days = new Set(progress.studyDates);
  const today = todayKey(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  let cursor = days.has(today) ? dateFromKey(today) : dateFromKey(todayKey(yesterdayDate));
  if (!days.has(todayKey(cursor))) return 0;
  let streak = 0;
  while (days.has(todayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function markStudyDay() {
  const date = todayKey(new Date());
  if (!progress.studyDates.includes(date)) progress.studyDates.push(date);
}

function updateHeader() {
  const level = document.getElementById("header-level");
  const points = document.getElementById("header-points");
  if (level) level.textContent = `Lv. ${getLevel()}`;
  if (points) points.textContent = String(progress.points);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function updateBadges() {
  const totalCleared = clearedStages().length;
  const hintCorrect = new Set(progress.history.filter(item => item.correct && item.usedHint).map(item => item.questionId)).size;
  const correctCount = progress.solvedQuestionIds.length;
  const earned = [];
  if (totalCleared >= 1) earned.push("first-clear");
  if (totalCleared >= 5) earned.push("five-stages");
  if (totalCleared >= 15) earned.push("all-stages");
  if (hintCorrect >= 3) earned.push("hint-helper");
  if (progress.studyDates.length >= 5) earned.push("five-days");
  if (correctCount >= 50) earned.push("word-solver");
  for (const id of earned) {
    if (!progress.badges.includes(id)) {
      progress.badges.push(id);
      const badge = BADGES.find(item => item.id === id);
      showToast(`バッジをゲット！ ${badge.icon} ${badge.name}`);
    }
  }
}

function render() {
  const view = document.getElementById("app-view");
  const title = PAGE_TITLES[currentPage] || "ミッション";
  document.title = `${title} | ことばクエスト`;
  updateHeader();
  document.querySelectorAll(".bottom-nav-item").forEach(button => {
    const active = button.dataset.page === currentPage || (["play", "weekly"].includes(currentPage) && button.dataset.page === "adventure");
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (currentPage === "home") view.innerHTML = renderHome();
  else if (currentPage === "adventure") view.innerHTML = renderAdventure();
  else if (currentPage === "awards") view.innerHTML = renderAwards();
  else if (currentPage === "review") view.innerHTML = renderReview();
  else if (currentPage === "growth") view.innerHTML = renderGrowth();
  else if (currentPage === "play") view.innerHTML = renderPlay();
  else if (currentPage === "weekly") view.innerHTML = renderWeekly();
}

function navigate(page) {
  currentPage = page;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function modeStageCounts(modeId) {
  const modeStages = stages.filter(stage => stage.modeId === modeId);
  const done = modeStages.filter(stage => progress.stageProgress[stage.id]?.status === "cleared").length;
  return { done, total: modeStages.length };
}

function renderHome() {
  const next = recommendedStage();
  const nextMode = getMode(next.modeId);
  const cleared = clearedStages().length;
  const solved = new Set(progress.history.map(item => item.questionId)).size;
  const today = todayKey(new Date());
  const studiedToday = progress.studyDates.includes(today);
  return `
    <section class="welcome-banner">
      <div class="welcome-copy">
        <p class="eyebrow">YOUR NEXT ADVENTURE</p>
        <h1>読んで、考えて、<br>ことばの冒険へ！</h1>
        <p>動物や科学、物語の世界を楽しみながら、読む力を育てよう。</p>
        <button class="button button-light" data-start-stage="${next.id}">${cleared ? "つづきから冒険する" : "冒険をはじめる"} <span>→</span></button>
      </div>
      <div class="welcome-art" aria-hidden="true"><span>🌙</span><span>🦊</span><span>✨</span></div>
    </section>

    <section class="stat-grid" aria-label="学習の記録">
      <article class="stat-card"><span class="stat-icon yellow">⭐</span><div><strong>${progress.points} pt</strong><small>学習ポイント</small></div></article>
      <article class="stat-card"><span class="stat-icon lavender">🏅</span><div><strong>Lv. ${getLevel()}</strong><small>${escapeHtml(getTitle())}</small></div></article>
      <article class="stat-card"><span class="stat-icon mint">🔥</span><div><strong>${getStreak()}日</strong><small>連続学習日数</small></div></article>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><p class="eyebrow">TODAY'S MISSION</p><h2>今日のおすすめミッション</h2></div><span class="section-note">${studiedToday ? "今日もいい調子！" : "1問からでも大丈夫"}</span></div>
      <article class="mission-card mode-${nextMode.color}">
        <div class="mission-icon">${next.icon}</div>
        <div class="mission-info"><span class="tag">${escapeHtml(nextMode.name)} ・ ${escapeHtml(next.difficulty)}</span><h3>${escapeHtml(next.title)}</h3><p>${escapeHtml(next.intro)}</p></div>
        <button class="button button-primary" data-start-stage="${next.id}">挑戦する <span>→</span></button>
      </article>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><p class="eyebrow">ADVENTURE MAP</p><h2>冒険マップ</h2></div><button class="text-button" data-page="adventure">ステージをえらぶ →</button></div>
      <div class="map-grid">${modes.map(mode => {
        const counts = modeStageCounts(mode.id);
        return `<button class="map-card mode-${mode.color}" data-open-mode="${mode.id}">
          <span class="map-icon">${mode.icon}</span><span class="map-name">${escapeHtml(mode.name)}</span>
          <span class="map-count">${counts.done} / ${counts.total} クリア</span>
          <span class="mini-track"><i style="width:${counts.done / counts.total * 100}%"></i></span>
        </button>`;
      }).join("")}</div>
    </section>

    <section class="challenge-banner">
      <div class="challenge-emoji">🎯</div><div><p class="eyebrow">TODAY'S CHALLENGE</p><h2>今日のチャレンジ</h2><p>おすすめミッションで、文章の手がかりを見つけよう。正解の理由まで読めたら大成功！</p></div>
      <button class="button button-ghost" data-start-stage="${next.id}">チャレンジする →</button>
    </section>
    <section class="weekend-card">
      <div><p class="eyebrow">WEEKEND SPECIAL</p><h2>週末の総合チャレンジ</h2><p>5つの分野から1問ずつ。ぜんぶの冒険をめぐってみよう！</p></div>
      <button class="button button-primary" data-action="start-weekly">${progress.completedWeeks.includes(weekKey()) ? "もう一度挑戦" : "チャレンジへ →"}</button>
    </section>
    <p class="kind-note">お休みした日があっても大丈夫。ポイントは減らないよ 🌷</p>
    <p class="home-summary">これまで ${cleared} / 15 ステージをクリア ・ ${solved} 問に挑戦</p>
  `;
}

function renderAdventure() {
  const filteredModes = selectedMode === "all" ? modes : modes.filter(mode => mode.id === selectedMode);
  return `
    <section class="page-intro"><p class="eyebrow">CHOOSE YOUR PATH</p><h1>冒険マップ</h1><p>気になる分野を選んでステージへ。どのステージからでも挑戦できます。</p></section>
    <section class="weekend-card compact-weekend">
      <div><p class="eyebrow">5 MODES · 5 QUESTIONS</p><h2>週末の総合チャレンジ</h2><p>5つの分野を一気にめぐる特別ミッション。</p></div>
      <button class="button button-primary" data-action="start-weekly">挑戦する →</button>
    </section>
    <div class="mode-filter" role="group" aria-label="学習モードを選ぶ">
      <button class="filter-chip ${selectedMode === "all" ? "selected" : ""}" data-mode-filter="all">ぜんぶ</button>
      ${modes.map(mode => `<button class="filter-chip ${selectedMode === mode.id ? "selected" : ""}" data-mode-filter="${mode.id}">${mode.icon} ${escapeHtml(mode.name)}</button>`).join("")}
    </div>
    ${filteredModes.map(mode => {
      const modeStages = stages.filter(stage => stage.modeId === mode.id);
      const counts = modeStageCounts(mode.id);
      return `<section class="mode-section mode-${mode.color}">
        <div class="mode-heading"><span class="mode-emoji">${mode.icon}</span><div><h2>${escapeHtml(mode.name)}</h2><p>${escapeHtml(mode.description)}</p></div><span class="mode-progress">${counts.done}/${counts.total}</span></div>
        <div class="stage-grid">${modeStages.map(stage => renderStageCard(stage)).join("")}</div>
      </section>`;
    }).join("")}
  `;
}

function renderStageCard(stage) {
  const record = progress.stageProgress[stage.id];
  const status = record?.status === "cleared" ? "クリア済み" : record?.status === "started" ? "挑戦中" : "未挑戦";
  const statusClass = record?.status === "cleared" ? "cleared" : record?.status === "started" ? "started" : "";
  const buttonText = record?.status === "cleared" ? "もう一度" : record?.status === "started" ? "つづきから" : "挑戦する";
  return `<article class="stage-card mode-${getMode(stage.modeId).color}">
    <div class="stage-card-top"><span class="stage-emoji">${stage.icon}</span><span class="stage-status ${statusClass}">${status}</span></div>
    <span class="tag">${escapeHtml(stage.difficulty)}</span><h3>${escapeHtml(stage.title)}</h3>
    <p>${escapeHtml(stage.intro)}</p>
    <div class="stage-card-bottom"><span>🪙 ${stage.questions.reduce((sum, item) => sum + (item.points || 10), 0) + stage.clearPoints} pt まで</span><button class="button button-small" data-start-stage="${stage.id}">${buttonText} →</button></div>
  </article>`;
}

function renderAwards() {
  const done = clearedStages();
  const solved = progress.history.filter(item => item.correct).length;
  const collections = progress.collections.map(id => getStage(id)).filter(Boolean);
  return `
    <section class="page-intro"><p class="eyebrow">YOUR TROPHIES</p><h1>実績とコレクション</h1><p>読んで考えた分だけ、ポイントやバッジがたまるよ。</p></section>
    <section class="level-card"><div class="level-orb">Lv.<strong>${getLevel()}</strong></div><div><span class="eyebrow">いまの称号</span><h2>${escapeHtml(getTitle())}</h2><p>あと ${100 - progress.points % 100} pt でレベルアップ！</p><div class="level-track"><i style="width:${progress.points % 100}%"></i></div></div><span class="level-total">⭐ ${progress.points} pt</span></section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">BADGES</p><h2>獲得バッジ</h2></div><span class="section-note">${progress.badges.length} / ${BADGES.length} 個</span></div>
      <div class="badge-grid">${BADGES.map(badge => {
        const earned = progress.badges.includes(badge.id);
        return `<article class="badge-card ${earned ? "earned" : "locked"}"><span>${earned ? badge.icon : "🔒"}</span><div><strong>${escapeHtml(badge.name)}</strong><small>${escapeHtml(badge.rule)}</small></div></article>`;
      }).join("")}</div>
    </section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">COLLECTION</p><h2>冒険のコレクション</h2></div><span class="section-note">${collections.length} / 15 枚</span></div>
      ${collections.length ? `<div class="collection-grid">${collections.map(stage => {
        const mode = getMode(stage.modeId);
        return `<article class="collection-card mode-${mode.color}"><span>${stage.icon}</span><small>${escapeHtml(mode.card)}</small><strong>${escapeHtml(stage.title)}</strong></article>`;
      }).join("")}</div>` : `<div class="empty-state"><span>🗂️</span><strong>コレクションは冒険のあとで！</strong><p>ステージをクリアすると、カードがここにふえるよ。</p><button class="button button-primary" data-page="adventure">冒険へ行く →</button></div>`}
    </section>
    <section class="achievement-summary"><span>🏁</span><div><strong>${done.length} ステージクリア ・ ${solved} 問正解</strong><p>ヒントを使って正解した問題も、すてきな一歩だよ。</p></div></section>
    <button class="text-button reset-button" data-action="reset">学習データをリセット</button>
  `;
}

function renderReview() {
  const entries = Object.entries(progress.wrongQuestions).sort((a, b) => b[1].lastDate.localeCompare(a[1].lastDate));
  if (!entries.length) {
    return `<section class="page-intro"><p class="eyebrow">TRY AGAIN, GROW AGAIN</p><h1>まちがい復習</h1><p>まちがいは、考え方を見つけるチャンス。ここに記録されるよ。</p></section>
      <div class="empty-state"><span>🌟</span><strong>まだ復習する問題はないよ</strong><p>冒険で問題に挑戦すると、まちがえた問題がここに集まります。</p><button class="button button-primary" data-page="adventure">冒険へ行く →</button></div>`;
  }
  return `<section class="page-intro"><p class="eyebrow">TRY AGAIN, GROW AGAIN</p><h1>まちがい復習</h1><p>前にまちがえた問題を、もう一度考えてみよう。解けた問題も記録に残るよ。</p></section>
    <div class="review-summary"><span>🔎</span><strong>${entries.length} 問</strong><small>復習リスト</small><span class="review-encourage">まちがいに気づけたことが成長の一歩！</span></div>
    <div class="review-list">${entries.map(([questionId, item]) => {
      const found = findQuestion(questionId);
      if (!found) return "";
      const mode = getMode(found.stage.modeId);
      return `<article class="review-card"><div class="review-card-head"><span class="tag">${mode.icon} ${escapeHtml(mode.name)}</span><span class="review-date">${escapeHtml(item.lastDate)}</span></div>
        <h3>${escapeHtml(found.question.prompt)}</h3><p>${escapeHtml(found.stage.title)} ・ ${item.count} 回まちがえたことがあるよ</p>
        <div class="review-evidence"><strong>見直すところ</strong>${renderEvidence(found.question.evidence)}</div>
        <div class="review-card-bottom"><span class="review-state ${item.solved ? "solved" : ""}">${item.solved ? "あとで復習して正解！" : "もう一度チャレンジ"}</span><button class="button button-small" data-review="${questionId}">再挑戦 →</button></div>
      </article>`;
    }).join("")}</div>`;
}

function modeAccuracy(modeId, history) {
  const attempts = history.filter(item => item.modeId === modeId);
  if (!attempts.length) return null;
  return Math.round(attempts.filter(item => item.correct).length / attempts.length * 100);
}

function renderGrowth() {
  const uniqueAnswered = new Set(progress.history.map(item => item.questionId)).size;
  const correct = progress.history.filter(item => item.correct).length;
  const overall = progress.history.length ? Math.round(correct / progress.history.length * 100) : null;
  const accuracies = modes.map(mode => ({ mode, accuracy: modeAccuracy(mode.id, progress.history) })).filter(item => item.accuracy !== null);
  const weakest = accuracies.length ? accuracies.reduce((lowest, item) => item.accuracy < lowest.accuracy ? item : lowest) : null;
  const lastDays = [];
  const today = new Date();
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    const key = todayKey(date);
    lastDays.push({ key, label: `${date.getMonth() + 1}/${date.getDate()}`, count: progress.history.filter(item => item.date === key).length });
  }
  const maxDaily = Math.max(1, ...lastDays.map(item => item.count));
  return `<section class="page-intro"><p class="eyebrow">YOUR GROWTH</p><h1>成長記録</h1><p>毎日の小さな挑戦をふり返ろう。学習しなかった日があってもポイントは減らないよ。</p></section>
    <section class="stat-grid growth-stats">
      <article class="stat-card"><span class="stat-icon lavender">📅</span><div><strong>${progress.studyDates.length} 日</strong><small>学習した日</small></div></article>
      <article class="stat-card"><span class="stat-icon yellow">✏️</span><div><strong>${uniqueAnswered} 問</strong><small>挑戦した問題</small></div></article>
      <article class="stat-card"><span class="stat-icon mint">🎯</span><div><strong>${overall === null ? "—" : `${overall}%`}</strong><small>正答率</small></div></article>
    </section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">SKILL MAP</p><h2>分野別の正答率</h2></div></div>
      <div class="accuracy-list">${modes.map(mode => {
        const accuracy = modeAccuracy(mode.id, progress.history);
        return `<div class="accuracy-row"><span>${mode.icon} ${escapeHtml(mode.name)}</span><div class="accuracy-track"><i class="mode-${mode.color}" style="width:${accuracy ?? 0}%"></i></div><strong>${accuracy === null ? "—" : `${accuracy}%`}</strong></div>`;
      }).join("")}</div>
    </section>
    <section class="section-block"><div class="section-heading"><div><p class="eyebrow">LAST 7 DAYS</p><h2>この7日間の挑戦</h2></div></div>
      <div class="chart-card">${lastDays.map(day => `<div class="chart-day"><strong>${day.count || ""}</strong><span class="chart-bar"><i style="height:${day.count ? Math.max(8, day.count / maxDaily * 100) : 0}%"></i></span><small>${day.label}</small></div>`).join("")}</div>
    </section>
    <section class="weakness-card"><span>🧩</span><div><strong>次にのばしたい分野</strong><p>${weakest ? `${escapeHtml(weakest.mode.name)}（正答率 ${weakest.accuracy}%）。ヒントを使って、もう一度読んでみよう。` : "まずは気になる分野に挑戦して、記録をつくろう！"}</p></div><button class="button button-small" data-page="adventure">冒険へ →</button></section>`;
}

function findQuestion(questionId) {
  for (const stage of stages) {
    const question = stage.questions.find(item => item.id === questionId);
    if (question) return { stage, question };
  }
  return null;
}

function startStage(stageId, questionIndex) {
  const stage = getStage(stageId);
  if (!stage) return;
  const run = getStageProgress(stageId);
  if (Number.isInteger(questionIndex)) {
    run.index = Math.min(Math.max(questionIndex, 0), stage.questions.length - 1);
    run.attempts = 0;
    run.feedback = null;
  } else if (run.status === "cleared") {
    run.index = 0;
    run.attempts = 0;
    run.feedback = null;
  }
  if (run.status !== "cleared") run.status = "started";
  progress.activeStageId = stageId;
  progress.lastModeId = stage.modeId;
  saveProgress();
  navigate("play");
}

function startWeekly() {
  const key = weekKey();
  const run = progress.weeklyRuns[key] || { index: 0, attempts: 0, feedback: null, complete: false };
  if (run.complete) {
    run.index = 0;
    run.attempts = 0;
    run.feedback = null;
    run.complete = false;
  }
  progress.weeklyRuns[key] = run;
  saveProgress();
  navigate("weekly");
}

function weeklyQuestions() {
  return modes.map(mode => {
    const stage = stages.filter(item => item.modeId === mode.id)[1];
    return { stage, question: stage.questions[3] };
  });
}

function currentContext() {
  if (currentPage === "weekly") {
    const run = progress.weeklyRuns[weekKey()];
    const questions = weeklyQuestions();
    if (!run || run.complete) return null;
    const item = questions[run.index];
    return item ? { type: "weekly", run, stage: item.stage, question: item.question, index: run.index, total: questions.length } : null;
  }
  if (currentPage === "play") {
    const stage = getStage(progress.activeStageId);
    if (!stage) return null;
    const run = getStageProgress(stage.id);
    if (run.index >= stage.questions.length) return null;
    return { type: "stage", run, stage, question: stage.questions[run.index], index: run.index, total: stage.questions.length };
  }
  return null;
}

function renderPlay() {
  const stage = getStage(progress.activeStageId);
  if (!stage) return `<div class="empty-state"><p>ミッションが見つかりませんでした。</p><button class="button button-primary" data-page="adventure">冒険マップへ</button></div>`;
  const run = getStageProgress(stage.id);
  if (run.index >= stage.questions.length) return renderStageComplete(stage);
  const question = stage.questions[run.index];
  return renderQuestionScreen(stage, question, run, run.index, stage.questions.length, "play");
}

function renderWeekly() {
  const key = weekKey();
  const run = progress.weeklyRuns[key];
  const questions = weeklyQuestions();
  if (!run || run.complete || run.index >= questions.length) return renderWeeklyComplete();
  const item = questions[run.index];
  return `<div class="weekly-intro"><span>🌈</span><div><p class="eyebrow">WEEKEND SPECIAL</p><h1>週末の総合チャレンジ</h1><p>5つの分野から1問ずつ。ヒントを使っても、立派なチャレンジだよ。</p></div></div>
    ${renderQuestionScreen(item.stage, item.question, run, run.index, questions.length, "weekly")}`;
}

function renderQuestionScreen(stage, question, run, index, total, sessionType) {
  const mode = getMode(stage.modeId);
  const progressPercent = Math.round((index / total) * 100);
  const answersLocked = run.feedback && ["correct", "reveal"].includes(run.feedback.type);
  return `<section class="quest-topline"><button class="back-button" data-page="${sessionType === "weekly" ? "home" : "adventure"}">← もどる</button><span class="tag">${mode.icon} ${escapeHtml(mode.name)}</span><span class="quest-count">${index + 1} / ${total} 問</span></section>
    <div class="quest-progress"><i style="width:${progressPercent}%"></i></div>
    <article class="reading-card"><div class="reading-card-title"><span>📖</span><div><small>STAGE READING</small><h2>${escapeHtml(stage.title)}</h2></div><span class="difficulty">${escapeHtml(stage.difficulty)}</span></div>
      <p class="intro-text">${escapeHtml(stage.intro)}</p><div class="passage">${escapeHtml(stage.passage)}</div>
    </article>
    <article class="question-card">
      <div class="question-label"><span>Q${index + 1}</span><span>${question.type === "short" ? "自分の言葉で答えよう" : question.type === "order" ? "順番を考えよう" : "文章を読んで答えよう"}</span></div>
      <h2>${escapeHtml(question.prompt)}</h2>
      ${answersLocked ? "" : renderQuestionInput(question, run)}
      <div id="answer-feedback">${run.feedback ? renderFeedback(question, run.feedback, run.attempts) : ""}</div>
    </article>
    <aside class="quest-tip"><span>💡</span><p>答えをえらぶ前に、文章の中に手がかりがないか探してみよう。</p></aside>`;
}

function renderQuestionInput(question, run) {
  const response = run.feedback?.response;
  if (question.type === "choice" || question.type === "evidence") {
    return `<div class="answer-options">${question.options.map((option, index) => `<button class="answer-option" data-pick="${index}"><span>${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}</button>`).join("")}</div>`;
  }
  if (question.type === "truefalse") {
    return `<div class="answer-options truefalse-options"><button class="answer-option" data-pick="true"><span>○</span>正しい</button><button class="answer-option" data-pick="false"><span>×</span>ちがう</button></div>`;
  }
  if (question.type === "fill") {
    return `<form class="answer-form"><label for="free-answer">答えを書こう</label><input id="free-answer" name="answer" class="answer-input" type="text" autocomplete="off" placeholder="ここに入力" value="${escapeHtml(response || "")}" required><button class="button button-primary" type="submit">答えをたしかめる →</button></form>`;
  }
  if (question.type === "short") {
    return `<form class="answer-form"><label for="free-answer">自分の言葉で書こう</label><textarea id="free-answer" name="answer" class="answer-input answer-textarea" rows="3" placeholder="文章の手がかりを使って書いてみよう" required>${escapeHtml(response || "")}</textarea><small>送ったあとに、お手本と見比べられるよ。</small><button class="button button-primary" type="submit">答えをたしかめる →</button></form>`;
  }
  if (question.type === "order") {
    return `<form class="answer-form order-form"><p>それぞれの文が何番目か、選んでね。</p>${question.items.map((item, index) => `<label class="order-row"><select class="order-select" data-order-slot="${index}" aria-label="${index + 1}番目の文"><option value="">?</option>${question.items.map((_, optionIndex) => `<option value="${optionIndex}" ${Array.isArray(response) && response[index] === optionIndex ? "selected" : ""}>${optionIndex + 1}番目</option>`).join("")}</select><span>${escapeHtml(item)}</span></label>`).join("")}<button class="button button-primary" type="submit">順番をたしかめる →</button></form>`;
  }
  return "";
}

function correctAnswerText(question) {
  if (question.type === "choice" || question.type === "evidence") return question.options[question.answer];
  if (question.type === "truefalse") return question.answer ? "正しい" : "ちがう";
  if (question.type === "order") return question.answer.join(" → ");
  if (question.type === "short") return question.model;
  return question.answer;
}

function renderFeedback(question, feedback, attempts) {
  if (feedback.type === "hint") {
    const hint = question.hints[Math.min(feedback.hintIndex, question.hints.length - 1)];
    return `<div class="feedback-box hint-feedback"><strong>おしい！文章をもう一度見てみよう 🔍</strong><p>ヒント ${Math.min(attempts, 2)}：${escapeHtml(hint)}</p><p class="try-again">もう一度考えて答えてみてね。</p></div>`;
  }
  const correct = feedback.type === "correct";
  return `<div class="feedback-box ${correct ? "correct-feedback" : "reveal-feedback"}">
    <strong>${correct ? "正解！よく読めたね 🎉" : "答えを見て、考え方をたしかめよう"}</strong>
    ${feedback.points > 0 ? `<p class="points-earned">⭐ ${feedback.points} pt${feedback.usedHint ? "（ヒントを使って解けたね！）" : ""}</p>` : correct ? `<p>復習で正解！前にもらったポイントはそのままだよ。</p>` : ""}
    ${question.type === "short" ? `<div class="answer-reveal"><b>答えの例</b><p>${escapeHtml(question.model)}</p></div>` : `<div class="answer-reveal"><b>答え</b><p>${escapeHtml(correctAnswerText(question))}</p></div>`}
    <div class="explanation"><b>解説</b><p>${escapeHtml(question.explanation)}</p></div>
    <blockquote class="evidence"><b>📌 文章の根拠</b>${renderEvidence(question.evidence)}</blockquote>
    <button class="button button-primary feedback-next" data-action="next-question">${feedback.nextLabel || "次の問題へ"} →</button>
  </div>`;
}

function renderEvidence(evidence) {
  const passages = Array.isArray(evidence) ? evidence : [evidence];
  return passages.map(text => `<p>「${escapeHtml(text)}」</p>`).join("");
}

function renderStageComplete(stage) {
  const record = getStageProgress(stage.id);
  const mode = getMode(stage.modeId);
  const correctInStage = progress.history.filter(item => item.stageId === stage.id && item.correct).length;
  return `<section class="complete-card mode-${mode.color}"><span class="complete-confetti">🎉</span><p class="eyebrow">STAGE CLEAR</p><h1>${escapeHtml(stage.title)}</h1><p>ステージクリア！文章の手がかりを見つけたね。</p><div class="complete-stats"><span>正解した記録 <strong>${correctInStage} 回</strong></span><span>獲得コレクション <strong>${stage.icon}</strong></span></div>
    ${record.bonusAwarded ? `<p class="bonus-note">クリアボーナスは前回ゲット済みだよ。</p>` : `<p class="bonus-note">ステージクリアボーナス +20 pt！</p>`}
    <div class="complete-actions"><button class="button button-primary" data-page="adventure">次の冒険へ →</button><button class="button button-secondary" data-page="home">ホームへ</button></div></section>`;
}

function renderWeeklyComplete() {
  const key = weekKey();
  const rewarded = progress.weeklyRuns[key]?.rewarded;
  return `<section class="complete-card mode-purple"><span class="complete-confetti">🌈</span><p class="eyebrow">WEEKEND CHALLENGE</p><h1>5つの分野を大冒険！</h1><p>動物・科学・物語・雑学・ことば、ぜんぶの分野に挑戦したね。</p><p class="bonus-note">${rewarded ? "チャレンジボーナス +30 pt をゲット！" : "チャレンジボーナスはゲット済みだよ。ポイントは減らないから、何度でも挑戦してね。"}</p><div class="complete-actions"><button class="button button-primary" data-page="adventure">冒険マップへ →</button><button class="button button-secondary" data-page="home">ホームへ</button></div></section>`;
}

function renderQuestionAnswer(question, answer) {
  if (question.type === "truefalse") return String(answer) === String(question.answer);
  if (question.type === "choice" || question.type === "evidence") return Number(answer) === question.answer;
  if (question.type === "order") {
    if (!Array.isArray(answer) || answer.some(value => value === "" || value === null)) return false;
    if (new Set(answer).size !== question.items.length) return false;
    const expected = question.answer.map(item => question.items.indexOf(item));
    return answer.every((value, index) => Number(value) === expected[index]);
  }
  const normalized = normalizeAnswer(answer);
  if (!normalized) return false;
  if (question.type === "fill") return question.accepted.some(item => normalized === normalizeAnswer(item));
  if (question.type === "short") return question.keywords.every(keyword => normalized.includes(normalizeAnswer(keyword)));
  return false;
}

function currentRunContext() {
  return currentContext();
}

function submitAnswer(answer) {
  const context = currentRunContext();
  if (!context || context.run.feedback && ["correct", "reveal"].includes(context.run.feedback.type)) return;
  const { stage, question, run, type } = context;
  const correct = renderQuestionAnswer(question, answer);
  const today = todayKey(new Date());
  const response = Array.isArray(answer) ? answer.map(item => question.items[Number(item)]).join(" / ") : String(answer);
  const savedResponse = Array.isArray(answer) ? answer.map(Number) : response;
  progress.history.push({
    questionId: question.id, stageId: stage.id, modeId: stage.modeId,
    correct, usedHint: run.attempts > 0, date: today, response: response.slice(0, 500)
  });
  markStudyDay();
  if (correct) {
    let points = 0;
    if (!progress.solvedQuestionIds.includes(question.id)) {
      progress.solvedQuestionIds.push(question.id);
      points = Math.max(4, (question.points || 10) - run.attempts * 3);
      progress.points += points;
    }
    if (progress.wrongQuestions[question.id]) progress.wrongQuestions[question.id].solved = true;
    run.feedback = { type: "correct", points, usedHint: run.attempts > 0, response: savedResponse };
  } else {
    const missed = progress.wrongQuestions[question.id] || { count: 0, firstDate: today, lastDate: today, solved: false };
    missed.count += 1;
    missed.lastDate = today;
    missed.solved = false;
    progress.wrongQuestions[question.id] = missed;
    run.attempts += 1;
    run.feedback = run.attempts >= 3
      ? { type: "reveal", response: savedResponse }
      : { type: "hint", hintIndex: run.attempts - 1, response: savedResponse };
  }
  updateBadges();
  saveProgress();
  render();
}

function advanceQuestion() {
  const context = currentRunContext();
  if (!context || !context.run.feedback || !["correct", "reveal"].includes(context.run.feedback.type)) return;
  const { type, run, stage, index, total } = context;
  if (type === "weekly") {
    if (index + 1 >= total) {
      run.complete = true;
      if (!progress.completedWeeks.includes(weekKey())) {
        progress.completedWeeks.push(weekKey());
        progress.points += 30;
        run.rewarded = true;
      } else {
        run.rewarded = false;
      }
      saveProgress();
      currentPage = "weekly";
      render();
      return;
    }
    run.index += 1;
  } else {
    if (index + 1 >= total) {
      run.status = "cleared";
      if (!run.bonusAwarded) {
        progress.points += stage.clearPoints;
        run.bonusAwarded = true;
      }
      run.index = total;
      if (!progress.collections.includes(stage.id)) progress.collections.push(stage.id);
      updateBadges();
      saveProgress();
      currentPage = "play";
      render();
      return;
    }
    run.index += 1;
  }
  run.attempts = 0;
  run.feedback = null;
  saveProgress();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderAnswerForm(event) {
  const form = event.target.closest(".answer-form");
  if (!form) return;
  event.preventDefault();
  const context = currentRunContext();
  if (!context) return;
  if (context.question.type === "order") {
    const answer = Array.from(form.querySelectorAll("[data-order-slot]")).map(select => select.value);
    if (answer.some(value => value === "")) {
      showToast("ぜんぶの順番を選んでね。");
      return;
    }
    submitAnswer(answer);
  } else {
    const answer = new FormData(form).get("answer");
    if (!String(answer || "").trim()) {
      showToast("答えを書いてから送ってね。");
      return;
    }
    submitAnswer(String(answer).trim());
  }
}

function renderReviewQuestion(questionId) {
  const result = findQuestion(questionId);
  if (!result) return;
  startStage(result.stage.id, result.stage.questions.findIndex(question => question.id === questionId));
}

function resetProgress() {
  if (!window.confirm("ことばクエストのポイント、進み具合、回答履歴をすべて消します。この操作は元に戻せません。リセットしますか？")) return;
  progress = emptyProgress();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("学習データを削除できませんでした。", error);
    showToast("記録を消せませんでした。ブラウザの設定を確認してください。");
    return;
  }
  navigate("home");
  showToast("新しい冒険を始めよう！");
}

document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.page) {
    if (target.dataset.page === "adventure") selectedMode = "all";
    navigate(target.dataset.page);
    return;
  }
  if (target.dataset.modeFilter) {
    selectedMode = target.dataset.modeFilter;
    render();
    return;
  }
  if (target.dataset.openMode) {
    selectedMode = target.dataset.openMode;
    navigate("adventure");
    return;
  }
  if (target.dataset.startStage) {
    startStage(target.dataset.startStage);
    return;
  }
  if (target.dataset.pick !== undefined) {
    const context = currentRunContext();
    if (!context) return;
    const answer = context.question.type === "truefalse" ? target.dataset.pick === "true" : Number(target.dataset.pick);
    submitAnswer(answer);
    return;
  }
  if (target.dataset.review) {
    renderReviewQuestion(target.dataset.review);
    return;
  }
  if (target.dataset.action === "next-question") {
    advanceQuestion();
    return;
  }
  if (target.dataset.action === "start-weekly") {
    startWeekly();
    return;
  }
  if (target.dataset.action === "reset") resetProgress();
});

document.addEventListener("submit", renderAnswerForm);

render();
if (storageReadFailed) showToast("保存データを読み込めませんでした。新しい冒険として始めます。");
