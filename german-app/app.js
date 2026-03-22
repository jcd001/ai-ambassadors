// ─── State ────────────────────────────────────────────────────────────────────
const DEFAULT_STATE = {
  screen: "home",         // home | lesson | result | profile
  xp: 0,
  level: 1,
  streak: 0,
  lastPlayedDate: null,
  completedLessons: [],
  perfectLessons: 0,
  currentLesson: null,
  currentExerciseIndex: 0,
  lives: 3,
  mistakes: 0,
  score: 0,
  selectedAnswer: null,
  answered: false,
  matchState: null,       // for word_match exercises
  unlockedAchievements: []
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem("deutschlingo_state");
    return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : { ...DEFAULT_STATE };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveState() {
  localStorage.setItem("deutschlingo_state", JSON.stringify(state));
}

function setState(updates) {
  state = { ...state, ...updates };
  saveState();
  render();
}

// ─── XP / Level helpers ───────────────────────────────────────────────────────
function xpForLevel(lvl) { return lvl * 50; }
function getLevelProgress() {
  const prev = xpForLevel(state.level - 1);
  const next = xpForLevel(state.level);
  return Math.min(100, Math.round(((state.xp - prev) / (next - prev)) * 100));
}

function addXP(amount) {
  let newXP = state.xp + amount;
  let newLevel = state.level;
  while (newXP >= xpForLevel(newLevel)) newLevel++;
  setState({ xp: newXP, level: newLevel });
}

function updateStreak() {
  const today = new Date().toDateString();
  if (state.lastPlayedDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const newStreak = state.lastPlayedDate === yesterday ? state.streak + 1 : 1;
  setState({ streak: newStreak, lastPlayedDate: today });
}

// ─── Achievement checker ──────────────────────────────────────────────────────
function checkAchievements() {
  const newlyUnlocked = [];
  ACHIEVEMENTS.forEach(a => {
    if (!state.unlockedAchievements.includes(a.id) && a.condition(state)) {
      newlyUnlocked.push(a);
    }
  });
  if (newlyUnlocked.length) {
    setState({ unlockedAchievements: [...state.unlockedAchievements, ...newlyUnlocked.map(a => a.id)] });
    newlyUnlocked.forEach(a => showToast(`${a.icon} Achievement: ${a.title}!`, "achievement"));
  }
}

// ─── Toast notifications ──────────────────────────────────────────────────────
function showToast(msg, type = "info") {
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => { el.classList.remove("show"); setTimeout(() => el.remove(), 400); }, 2500);
}

// ─── Screens ──────────────────────────────────────────────────────────────────
function renderHome() {
  const lessonsHTML = LESSONS.map((lesson, i) => {
    const isCompleted = state.completedLessons.includes(lesson.id);
    const isUnlocked = i === 0 || state.completedLessons.includes(LESSONS[i - 1].id);
    const isLocked = !isUnlocked;
    return `
      <div class="lesson-card ${isCompleted ? "completed" : ""} ${isLocked ? "locked" : ""}"
           onclick="${isLocked ? "" : `startLesson(${lesson.id})`}"
           style="--lesson-color: ${lesson.color}">
        <div class="lesson-icon">${isLocked ? "🔒" : lesson.icon}</div>
        <div class="lesson-info">
          <div class="lesson-title">${lesson.title}</div>
          <div class="lesson-subtitle">${lesson.subtitle}</div>
        </div>
        <div class="lesson-meta">
          ${isCompleted ? '<span class="badge completed">✓ Done</span>' : ""}
          ${isLocked ? '<span class="badge locked">Locked</span>' : ""}
          <span class="xp-badge">+${lesson.xpReward} XP</span>
        </div>
      </div>`;
  }).join("");

  return `
    <div class="screen home-screen">
      <header class="app-header">
        <div class="header-brand">
          <span class="logo">🇩🇪</span>
          <span class="app-name">DeutschLingo</span>
        </div>
        <div class="header-stats">
          <button class="icon-btn" onclick="goProfile()">
            <span class="stat-item">🔥 ${state.streak}</span>
            <span class="stat-item">⚡ ${state.xp}</span>
            <span class="stat-item level-badge">Lv.${state.level}</span>
          </button>
        </div>
      </header>

      <div class="hero">
        <h1 class="hero-title">Learn German</h1>
        <p class="hero-sub">Complete lessons to earn XP and level up!</p>
        <div class="xp-bar-wrap">
          <div class="xp-bar" style="width: ${getLevelProgress()}%"></div>
        </div>
        <small class="xp-label">${state.xp} XP · Level ${state.level}</small>
      </div>

      <div class="lessons-list">
        <h2 class="section-title">Lessons</h2>
        ${lessonsHTML}
      </div>
    </div>`;
}

function renderLesson() {
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  if (!lesson) return renderHome();

  const exercise = lesson.exercises[state.currentExerciseIndex];
  const total = lesson.exercises.length;
  const progress = ((state.currentExerciseIndex) / total) * 100;

  const livesHTML = Array.from({ length: 3 }, (_, i) =>
    `<span class="heart ${i < state.lives ? "alive" : "dead"}">❤️</span>`
  ).join("");

  let exerciseHTML = "";
  if (exercise.type === "translate") {
    exerciseHTML = renderTranslate(exercise);
  } else if (exercise.type === "multiple_choice") {
    exerciseHTML = renderMultipleChoice(exercise);
  } else if (exercise.type === "word_match") {
    exerciseHTML = renderWordMatch(exercise);
  }

  const feedbackHTML = state.answered ? renderFeedback(exercise) : "";

  return `
    <div class="screen lesson-screen" style="--lesson-color: ${lesson.color}">
      <div class="lesson-top">
        <button class="back-btn" onclick="exitLesson()">✕</button>
        <div class="progress-bar-wrap">
          <div class="progress-bar" style="width: ${progress}%; background: ${lesson.color}"></div>
        </div>
        <div class="lives">${livesHTML}</div>
      </div>

      <div class="exercise-area">
        <div class="exercise-count">${state.currentExerciseIndex + 1} / ${total}</div>
        ${exerciseHTML}
      </div>

      ${feedbackHTML}
    </div>`;
}

function renderTranslate(ex) {
  const label = ex.direction === "de-en"
    ? "Translate from German"
    : "Translate to German";
  const inputVal = state.selectedAnswer || "";
  const inputClass = state.answered
    ? (isCorrect(ex) ? "input-correct" : "input-wrong")
    : "";

  return `
    <div class="exercise translate-exercise">
      <div class="exercise-type">${label}</div>
      <div class="question-word">${ex.question}</div>
      ${ex.hint ? `<div class="hint">💡 ${ex.hint}</div>` : ""}
      <input
        class="translate-input ${inputClass}"
        type="text"
        placeholder="Type your answer..."
        value="${inputVal}"
        oninput="handleInput(this.value)"
        ${state.answered ? "disabled" : ""}
        id="translate-input"
      />
      ${!state.answered ? `<button class="btn-primary" onclick="checkTranslate()">Check</button>` : ""}
    </div>`;
}

function renderMultipleChoice(ex) {
  const optionsHTML = ex.options.map(opt => {
    let cls = "option-btn";
    if (state.answered) {
      if (opt === ex.answer) cls += " correct";
      else if (opt === state.selectedAnswer && opt !== ex.answer) cls += " wrong";
    } else if (opt === state.selectedAnswer) {
      cls += " selected";
    }
    return `<button class="${cls}" onclick="selectOption('${opt.replace(/'/g, "\\'")}')">${opt}</button>`;
  }).join("");

  return `
    <div class="exercise mc-exercise">
      <div class="exercise-type">Choose the correct answer</div>
      <div class="question-text">${ex.question}</div>
      <div class="options-grid">${optionsHTML}</div>
      ${state.selectedAnswer && !state.answered
        ? `<button class="btn-primary" onclick="checkMultipleChoice()">Check</button>`
        : ""}
    </div>`;
}

function renderWordMatch(ex) {
  const ms = state.matchState || initMatchState(ex);
  if (!state.matchState) setState({ matchState: ms });

  const leftHTML = ms.leftWords.map(w => {
    const isSelected = ms.selectedLeft === w;
    const isMatched = ms.matched.some(m => m.german === w);
    const isMismatched = ms.mismatch && ms.mismatch.german === w;
    return `<button class="match-btn ${isSelected ? "selected" : ""} ${isMatched ? "matched" : ""} ${isMismatched ? "mismatch" : ""}"
              onclick="${isMatched ? "" : `selectLeft('${w.replace(/'/g, "\\'")}')`}">${w}</button>`;
  }).join("");

  const rightHTML = ms.rightWords.map(w => {
    const isSelected = ms.selectedRight === w;
    const isMatched = ms.matched.some(m => m.english === w);
    const isMismatched = ms.mismatch && ms.mismatch.english === w;
    return `<button class="match-btn ${isSelected ? "selected" : ""} ${isMatched ? "matched" : ""} ${isMismatched ? "mismatch" : ""}"
              onclick="${isMatched ? "" : `selectRight('${w.replace(/'/g, "\\'")}')`}">${w}</button>`;
  }).join("");

  const allMatched = ms.matched.length === ex.pairs.length;

  return `
    <div class="exercise match-exercise">
      <div class="exercise-type">Match the pairs</div>
      <div class="question-text">${ex.question}</div>
      <div class="match-grid">
        <div class="match-col">${leftHTML}</div>
        <div class="match-col">${rightHTML}</div>
      </div>
      ${allMatched ? `<button class="btn-primary" onclick="advanceExercise()">Continue</button>` : ""}
    </div>`;
}

function renderFeedback(ex) {
  const correct = ex.type === "word_match" ? true : isCorrect(ex);
  return `
    <div class="feedback ${correct ? "feedback-correct" : "feedback-wrong"}">
      <div class="feedback-icon">${correct ? "✓" : "✗"}</div>
      <div class="feedback-text">
        <strong>${correct ? "Correct!" : "Incorrect"}</strong>
        ${!correct ? `<div class="correct-answer">Answer: <em>${ex.answer}</em></div>` : ""}
      </div>
      <button class="btn-continue" onclick="advanceExercise()">Continue</button>
    </div>`;
}

function renderResult() {
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const accuracy = Math.round(((lesson.exercises.length - state.mistakes) / lesson.exercises.length) * 100);
  const isPerfect = state.mistakes === 0;
  const xpEarned = isPerfect ? lesson.xpReward * 1.5 : lesson.xpReward;

  return `
    <div class="screen result-screen">
      <div class="result-content">
        <div class="result-icon">${isPerfect ? "⭐" : "🎉"}</div>
        <h2>${isPerfect ? "Perfect!" : "Lesson Complete!"}</h2>
        <p>${lesson.title} · ${lesson.subtitle}</p>

        <div class="result-stats">
          <div class="stat-box">
            <div class="stat-number">${accuracy}%</div>
            <div class="stat-label">Accuracy</div>
          </div>
          <div class="stat-box">
            <div class="stat-number">+${Math.round(xpEarned)}</div>
            <div class="stat-label">XP Earned</div>
          </div>
          <div class="stat-box">
            <div class="stat-number">${lesson.exercises.length - state.mistakes}</div>
            <div class="stat-label">Correct</div>
          </div>
        </div>

        ${isPerfect ? '<div class="perfect-badge">⭐ Perfect Score!</div>' : ""}

        <div class="result-actions">
          <button class="btn-primary" onclick="goHome()">Continue</button>
          <button class="btn-secondary" onclick="startLesson(${state.currentLesson})">Try Again</button>
        </div>
      </div>
    </div>`;
}

function renderProfile() {
  const achievementsHTML = ACHIEVEMENTS.map(a => {
    const unlocked = state.unlockedAchievements.includes(a.id);
    return `
      <div class="achievement-card ${unlocked ? "unlocked" : "locked"}">
        <div class="ach-icon">${a.icon}</div>
        <div class="ach-info">
          <div class="ach-title">${a.title}</div>
          <div class="ach-desc">${a.desc}</div>
        </div>
        ${unlocked ? '<span class="ach-check">✓</span>' : '<span class="ach-lock">🔒</span>'}
      </div>`;
  }).join("");

  return `
    <div class="screen profile-screen">
      <div class="profile-header">
        <button class="back-btn" onclick="goHome()">← Back</button>
        <h2>Your Progress</h2>
      </div>
      <div class="profile-avatar">
        <div class="avatar">🧑‍🎓</div>
        <div class="level-display">Level ${state.level}</div>
      </div>
      <div class="profile-stats">
        <div class="pstat">
          <div class="pstat-val">🔥 ${state.streak}</div>
          <div class="pstat-key">Day Streak</div>
        </div>
        <div class="pstat">
          <div class="pstat-val">⚡ ${state.xp}</div>
          <div class="pstat-key">Total XP</div>
        </div>
        <div class="pstat">
          <div class="pstat-val">📚 ${state.completedLessons.length}</div>
          <div class="pstat-key">Lessons Done</div>
        </div>
        <div class="pstat">
          <div class="pstat-val">⭐ ${state.perfectLessons}</div>
          <div class="pstat-key">Perfect Scores</div>
        </div>
      </div>
      <div class="xp-bar-wrap">
        <div class="xp-bar" style="width: ${getLevelProgress()}%"></div>
      </div>
      <small class="xp-label">${state.xp} XP · ${xpForLevel(state.level) - state.xp} XP to Level ${state.level + 1}</small>

      <h3 class="section-title">Achievements</h3>
      <div class="achievements-list">${achievementsHTML}</div>

      <div class="profile-actions">
        <button class="btn-danger" onclick="confirmReset()">Reset Progress</button>
      </div>
    </div>`;
}

// ─── Match exercise helpers ───────────────────────────────────────────────────
function initMatchState(ex) {
  const shuffled = [...ex.pairs].sort(() => Math.random() - 0.5);
  return {
    leftWords: shuffled.map(p => p.german),
    rightWords: [...ex.pairs].sort(() => Math.random() - 0.5).map(p => p.english),
    selectedLeft: null,
    selectedRight: null,
    matched: [],
    mismatch: null
  };
}

function selectLeft(word) {
  const ms = { ...state.matchState, selectedLeft: word, mismatch: null };
  setState({ matchState: ms });
  tryMatch();
}

function selectRight(word) {
  const ms = { ...state.matchState, selectedRight: word, mismatch: null };
  setState({ matchState: ms });
  tryMatch();
}

function tryMatch() {
  const ms = state.matchState;
  if (!ms.selectedLeft || !ms.selectedRight) return;

  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const exercise = lesson.exercises[state.currentExerciseIndex];
  const pair = exercise.pairs.find(p => p.german === ms.selectedLeft && p.english === ms.selectedRight);

  if (pair) {
    const newMatched = [...ms.matched, pair];
    setState({ matchState: { ...ms, matched: newMatched, selectedLeft: null, selectedRight: null, mismatch: null } });
    if (newMatched.length === exercise.pairs.length) {
      // All matched - show continue button
    }
  } else {
    setState({ matchState: { ...ms, mismatch: { german: ms.selectedLeft, english: ms.selectedRight }, selectedLeft: null, selectedRight: null } });
    setTimeout(() => {
      setState({ matchState: { ...state.matchState, mismatch: null } });
    }, 600);
    loseLife();
  }
}

// ─── Exercise logic ───────────────────────────────────────────────────────────
function handleInput(val) {
  state = { ...state, selectedAnswer: val };
}

function selectOption(opt) {
  if (state.answered) return;
  setState({ selectedAnswer: opt });
}

function normalise(str) {
  return str.trim().toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss");
}

function isCorrect(ex) {
  if (ex.type === "translate") {
    const userAns = normalise(state.selectedAnswer || "");
    const correct = normalise(ex.answer);
    // also accept without article
    const withoutArticle = correct.replace(/^(der|die|das|the)\s+/i, "");
    return userAns === correct || userAns === withoutArticle;
  }
  return state.selectedAnswer === ex.answer;
}

function checkTranslate() {
  if (!state.selectedAnswer || !state.selectedAnswer.trim()) return;
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const exercise = lesson.exercises[state.currentExerciseIndex];
  const correct = isCorrect(exercise);
  setState({ answered: true });
  if (!correct) loseLife();
}

function checkMultipleChoice() {
  if (!state.selectedAnswer) return;
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const exercise = lesson.exercises[state.currentExerciseIndex];
  const correct = isCorrect(exercise);
  setState({ answered: true });
  if (!correct) loseLife();
}

function loseLife() {
  const newLives = state.lives - 1;
  setState({ lives: newLives, mistakes: state.mistakes + 1 });
  if (newLives <= 0) {
    setTimeout(() => {
      showToast("💔 Out of lives! Try again!", "error");
      setState({ screen: "result", answered: false });
    }, 1000);
  }
}

function advanceExercise() {
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const nextIndex = state.currentExerciseIndex + 1;

  if (state.lives <= 0) {
    setState({ screen: "result", answered: false });
    return;
  }

  if (nextIndex >= lesson.exercises.length) {
    // Lesson complete
    const isPerfect = state.mistakes === 0;
    const xpEarned = isPerfect ? lesson.xpReward * 1.5 : lesson.xpReward;
    const completedLessons = state.completedLessons.includes(lesson.id)
      ? state.completedLessons
      : [...state.completedLessons, lesson.id];
    const perfectLessons = isPerfect ? state.perfectLessons + 1 : state.perfectLessons;

    addXP(Math.round(xpEarned));
    updateStreak();
    setState({ screen: "result", completedLessons, perfectLessons, answered: false });
    checkAchievements();
  } else {
    setState({
      currentExerciseIndex: nextIndex,
      selectedAnswer: null,
      answered: false,
      matchState: null
    });
  }
}

// ─── Navigation ───────────────────────────────────────────────────────────────
function startLesson(id) {
  setState({
    screen: "lesson",
    currentLesson: id,
    currentExerciseIndex: 0,
    lives: 3,
    mistakes: 0,
    score: 0,
    selectedAnswer: null,
    answered: false,
    matchState: null
  });
  // Focus input on translate exercises
  setTimeout(() => {
    const input = document.getElementById("translate-input");
    if (input) input.focus();
  }, 100);
}

function exitLesson() {
  if (confirm("Exit lesson? Your progress will be lost.")) goHome();
}

function goHome() {
  setState({ screen: "home", currentLesson: null });
}

function goProfile() {
  setState({ screen: "profile" });
}

function confirmReset() {
  if (confirm("Reset all progress? This cannot be undone.")) {
    state = { ...DEFAULT_STATE };
    saveState();
    render();
    showToast("Progress reset.", "info");
  }
}

// ─── Keyboard support ─────────────────────────────────────────────────────────
document.addEventListener("keydown", (e) => {
  if (state.screen !== "lesson") return;
  const lesson = LESSONS.find(l => l.id === state.currentLesson);
  const exercise = lesson?.exercises[state.currentExerciseIndex];
  if (!exercise) return;

  if (e.key === "Enter") {
    if (state.answered) {
      advanceExercise();
    } else if (exercise.type === "translate") {
      checkTranslate();
    } else if (exercise.type === "multiple_choice" && state.selectedAnswer) {
      checkMultipleChoice();
    }
  }
});

// ─── Render ───────────────────────────────────────────────────────────────────
function render() {
  const app = document.getElementById("app");
  switch (state.screen) {
    case "home":    app.innerHTML = renderHome();    break;
    case "lesson":  app.innerHTML = renderLesson();  break;
    case "result":  app.innerHTML = renderResult();  break;
    case "profile": app.innerHTML = renderProfile(); break;
    default:        app.innerHTML = renderHome();
  }

  // Re-focus input if on lesson translate screen
  if (state.screen === "lesson") {
    const input = document.getElementById("translate-input");
    if (input && !state.answered) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
}

render();
