// Keep or Pass — classroom quiz and mystery boxes
const MYSTERY_REWARDS = [
  { points: 10,  icon: "⭐", badge: "POINT GAIN",   text: "+10 POINTS" },
  { points: 20,  icon: "🌟", badge: "POINT GAIN",   text: "+20 POINTS" },
  { points: 30,  icon: "💎", badge: "SUPER REWARD", text: "+30 POINTS" },
  { points: 40,  icon: "🔥", badge: "HOT BONUS",    text: "+40 POINTS" },
  { points: 50,  icon: "🎁", badge: "BIG BONUS",    text: "+50 POINTS" },
  { points: 100, icon: "🏆", badge: "MEGA PRIZE",   text: "+100 POINTS" },
  { points: 20,  icon: "💰", badge: "POINT GAIN",   text: "+20 POINTS" },
  { points: 30,  icon: "✨", badge: "SUPER REWARD", text: "+30 POINTS" },
  { points: 50,  icon: "🍀", badge: "LUCKY GAIN",   text: "+50 POINTS" },
  { points: 200, icon: "👑", badge: "JACKPOT",      text: "+200 POINTS" }
];

// ==========================================
// 4. PERSISTENT QUESTION DECK & SESSION NON-REPETITION
// ==========================================
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function drawQuiz(grade, topic, count) {
  const pool = CLASSROOM_BANK.filter(q => grade === "all" || String(q.grade) === grade);
  function pick(category, n) {
    const available = pool.filter(q => q.category === category);
    return drawFresh("keep-" + category, available, q => q.question, n);
  }
  const vocabCount = topic === "grammar" ? 0 : topic === "vocabulary" ? count :
    Math.floor(count / 2) + (count % 2 && Math.random() < 0.5 ? 1 : 0);
  const questions = [...pick("Vocabulary", vocabCount), ...pick("Grammar", count - vocabCount)];
  return shuffle(questions).map(q => {
    const shuffledOptions = shuffle(q.options);
    return {...q, shuffledOptions, correctOptionIndex: shuffledOptions.indexOf(q.answer)};
  });
}

// 5. PROCEDURAL SOUND EFFECTS
// ==========================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }
  playFanfare() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    [440, 554.37, 659.25, 880].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.1 + 0.35);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.1);
      osc.stop(this.ctx.currentTime + i * 0.1 + 0.35);
    });
  }
  playBoom() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
  }
  playChime() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.setValueAtTime(900, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }
}

const sfx = new SoundFX();

// ==========================================
// 6. GAME STATE & DOM CONTROLLERS
// ==========================================
let gameState = {
  numTeams: 2,
  totalRounds: 10,
  currentQuestionIdx: 0,
  activeTeamIdx: 0,
  teams: [],
  questions: [],
  pendingReward: null,
  answered: false
};

// DOM Elements (Initialized in browser)
let setupScreen, questionScreen, decisionScreen, revealScreen, podiumScreen;
let scoreboardBar, decisionScoreboard, activeTeamTurnEl, questionProgressEl, questionCategoryEl, questionTextEl, optionsGridEl, explanationBoxEl, explanationTextEl;
let decisionTeamTitle, choiceButtonsGroup, passTargetSelection, passTeamsGrid;
let revealCard, revealBadge, revealActionTag, revealTargetTeam, revealIcon, revealPointsText, revealDescText;

function initDomElements() {
  if (typeof document === "undefined") return;

  setupScreen = document.getElementById("setupScreen");
  questionScreen = document.getElementById("questionScreen");
  decisionScreen = document.getElementById("decisionScreen");
  revealScreen = document.getElementById("revealScreen");
  podiumScreen = document.getElementById("podiumScreen");

  scoreboardBar = document.getElementById("scoreboardBar");
  decisionScoreboard = document.getElementById("decisionScoreboard");
  activeTeamTurnEl = document.getElementById("activeTeamTurn");
  questionProgressEl = document.getElementById("questionProgress");
  questionCategoryEl = document.getElementById("questionCategory");
  questionTextEl = document.getElementById("questionText");
  optionsGridEl = document.getElementById("optionsGrid");
  explanationBoxEl = document.getElementById("explanationBox");
  explanationTextEl = document.getElementById("explanationText");

  decisionTeamTitle = document.getElementById("decisionTeamTitle");
  choiceButtonsGroup = document.getElementById("choiceButtonsGroup");
  passTargetSelection = document.getElementById("passTargetSelection");
  passTeamsGrid = document.getElementById("passTeamsGrid");

  revealCard = document.getElementById("revealCard");
  revealBadge = document.getElementById("revealBadge");
  revealActionTag = document.getElementById("revealActionTag");
  revealTargetTeam = document.getElementById("revealTargetTeam");
  revealIcon = document.getElementById("revealIcon");
  revealPointsText = document.getElementById("revealPointsText");
  revealDescText = document.getElementById("revealDescText");
}

let rewardBag = [];
function getRandomReward() {
  if (!rewardBag.length) {
    // Each block contains five gains and five losses in random order.
    rewardBag = shuffle([...shuffle([...MYSTERY_REWARDS]).slice(0,5),
      ...shuffle([10,20,30,40,50,100]).slice(0,5).map(n => ({
        points:-n, icon:'💥', badge:'POINT LOSS', text:'-'+n+' POINTS'
      }))]);
  }
  return rewardBag.pop();
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    initDomElements();
    setupPills();
    initEvents();
  });
}

function setupPills() {
  document.querySelectorAll(".option-pills").forEach(group => {
    group.querySelectorAll(".pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        group.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  });
}

function initEvents() {
  const btnSound = document.getElementById("btnSoundToggle");
  if (btnSound) {
    btnSound.addEventListener("click", (e) => {
      sfx.muted = !sfx.muted;
      e.currentTarget.textContent = sfx.muted ? "🔇" : "🔊";
    });
  }

  document.getElementById("btnStartGame").addEventListener("click", startMatch);
  document.getElementById("btnAnswerCorrect").addEventListener("click", () => onAnswerJudge(true));
  document.getElementById("btnAnswerWrong").addEventListener("click", () => onAnswerJudge(false));
  document.getElementById("btnChoiceKeep").addEventListener("click", handleKeepChoice);
  document.getElementById("btnChoicePass").addEventListener("click", handlePassChoice);
  document.getElementById("btnNextQuestion").addEventListener("click", nextQuestion);
  document.getElementById("btnPlayAgain").addEventListener("click", resetMatch);
}

function startMatch() {
  rewardBag = [];
  sfx.init();
  const teamBtn = document.querySelector("#teamOptions .pill-btn.active");
  const teamCount = teamBtn ? parseInt(teamBtn.dataset.teams, 10) : 2;

  const roundBtn = document.querySelector("#roundOptions .pill-btn.active");
  const roundCount = roundBtn ? parseInt(roundBtn.dataset.rounds, 10) : 10;

  const gradeBtn = document.querySelector("#gradeOptions .pill-btn.active");
  const selectedGrade = gradeBtn ? gradeBtn.dataset.grade : "7";

  const selectedTopic = document.querySelector("#topicOptions .active").dataset.topic;

  gameState.numTeams = teamCount;
  gameState.totalRounds = roundCount;
  gameState.currentQuestionIdx = 0;
  gameState.activeTeamIdx = 0;

  const defaultNames = ["Team 1", "Team 2", "Team 3", "Team 4"];
  gameState.teams = [];
  for (let i = 0; i < teamCount; i++) {
    gameState.teams.push({ name: defaultNames[i] || `Team ${i + 1}`, score: 0 });
  }

  gameState.questions = drawQuiz(selectedGrade, selectedTopic, roundCount);

  setupScreen.classList.add("hidden");
  podiumScreen.classList.add("hidden");
  showQuestionScreen();
}

function renderScoreboard(container) {
  if (!container) return;
  container.innerHTML = "";
  gameState.teams.forEach((t, idx) => {
    const chip = document.createElement("div");
    chip.className = `score-chip ${idx === gameState.activeTeamIdx ? "active-team" : ""}`;
    chip.innerHTML = `<span class="team-name">${t.name}</span><span class="team-pts">${t.score} pts</span>`;
    container.appendChild(chip);
  });
}

function showQuestionScreen() {
  gameState.answered = false;
  questionScreen.classList.remove("hidden");
  decisionScreen.classList.add("hidden");
  revealScreen.classList.add("hidden");

  renderScoreboard(scoreboardBar);

  const curQ = gameState.questions[gameState.currentQuestionIdx];
  activeTeamTurnEl.textContent = `${gameState.teams[gameState.activeTeamIdx].name}'s Turn`;
  questionProgressEl.textContent = `Question ${gameState.currentQuestionIdx + 1} / ${gameState.totalRounds}`;
  questionCategoryEl.textContent = curQ.category || "English Grammar";
  questionTextEl.textContent = curQ.question;

  // Hide explanation box initially
  if (explanationBoxEl) {
    explanationBoxEl.classList.add("hidden");
    if (explanationTextEl) explanationTextEl.textContent = "";
  }

  // Render multiple-choice options with randomized ordering
  if (optionsGridEl) {
    optionsGridEl.innerHTML = "";
    const letters = ["A", "B", "C", "D"];

    curQ.shuffledOptions.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-card-btn";
      btn.innerHTML = `
        <span class="option-letter">${letters[idx]}</span>
        <span class="option-text">${optionText}</span>
      `;

      btn.addEventListener("click", () => {
        if (gameState.answered) return;
        handleOptionSelected(idx, btn, curQ);
      });

      optionsGridEl.appendChild(btn);
    });
  }
}

function handleOptionSelected(selectedIndex, clickedBtn, questionObj) {
  gameState.answered = true;
  const isCorrect = selectedIndex === questionObj.correctOptionIndex;

  const allBtns = optionsGridEl.querySelectorAll(".option-card-btn");
  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === questionObj.correctOptionIndex) {
      b.classList.add("is-revealed-correct");
    }
  });

  // Reveal teacher-friendly explanation immediately
  if (explanationBoxEl && questionObj.explanation) {
    explanationBoxEl.classList.remove("hidden");
    if (explanationTextEl) explanationTextEl.textContent = questionObj.explanation;
  }

  if (isCorrect) {
    clickedBtn.classList.add("is-correct");
    sfx.playChime();
    setTimeout(() => {
      onAnswerCorrect();
    }, 1400);
  } else {
    clickedBtn.classList.add("is-wrong");
    sfx.playBoom();
    setTimeout(() => {
      onAnswerWrong();
    }, 1600);
  }
}

function onAnswerJudge(isCorrect) {
  if (gameState.answered) return;
  gameState.answered = true;

  const curQ = gameState.questions[gameState.currentQuestionIdx];
  if (explanationBoxEl && curQ && curQ.explanation) {
    explanationBoxEl.classList.remove("hidden");
    if (explanationTextEl) explanationTextEl.textContent = curQ.explanation;
  }

  if (isCorrect) {
    sfx.playChime();
    setTimeout(() => {
      onAnswerCorrect();
    }, 1400);
  } else {
    sfx.playBoom();
    setTimeout(() => {
      onAnswerWrong();
    }, 1600);
  }
}

function onAnswerCorrect() {
  // Generate random hidden point reward
  gameState.pendingReward = getRandomReward();

  questionScreen.classList.add("hidden");
  decisionScreen.classList.remove("hidden");

  // Reset choice buttons & pass target section
  if (choiceButtonsGroup) choiceButtonsGroup.classList.remove("hidden");
  if (passTargetSelection) passTargetSelection.classList.add("hidden");

  renderScoreboard(decisionScoreboard);
  decisionTeamTitle.textContent = `${gameState.teams[gameState.activeTeamIdx].name}, what will you do?`;
}

function onAnswerWrong() {
  // Wrong answer: Reward = 0, no score change, move directly to next team turn
  advanceTurn();
  if (gameState.currentQuestionIdx >= gameState.totalRounds) {
    showPodium();
  } else {
    showQuestionScreen();
  }
}

// KEEP: The current team keeps the entire reward
function handleKeepChoice() {
  const currentTeam = gameState.teams[gameState.activeTeamIdx];
  const rew = gameState.pendingReward;

  // Add entire reward to current team
  currentTeam.score += rew.points;

  showRevealScreen({
    actionTag: `${currentTeam.name} KEPT THE REWARD!`,
    targetTeamName: currentTeam.name,
    descText: `${currentTeam.name} kept the box and ${rew.points > 0 ? "gained" : "lost"} ${Math.abs(rew.points)} points.`,
    isGain: rew.points > 0
  });
}

// PASS: Display other teams to pass to
function handlePassChoice() {
  if (!choiceButtonsGroup || !passTargetSelection || !passTeamsGrid) return;

  choiceButtonsGroup.classList.add("hidden");
  passTargetSelection.classList.remove("hidden");

  // Populate OTHER teams only (current team is NOT selectable)
  passTeamsGrid.innerHTML = "";

  gameState.teams.forEach((team, idx) => {
    if (idx === gameState.activeTeamIdx) return; // Skip current active team

    const teamBtn = document.createElement("button");
    teamBtn.type = "button";
    teamBtn.className = "btn-pass-team";
    teamBtn.innerHTML = `
      <span>${team.name}</span>
      <span class="team-score-preview">${team.score} pts</span>
    `;

    teamBtn.addEventListener("click", () => {
      executePassToTeam(idx);
    });

    passTeamsGrid.appendChild(teamBtn);
  });
}

// Execute the full transfer of the reward to the chosen opponent team
function executePassToTeam(targetTeamIdx) {
  const activeTeam = gameState.teams[gameState.activeTeamIdx];
  const recipientTeam = gameState.teams[targetTeamIdx];
  const rew = gameState.pendingReward;

  // Transfer the ENTIRE reward to the recipient team
  recipientTeam.score += rew.points;

  showRevealScreen({
    actionTag: `PASSED TO ${recipientTeam.name.toUpperCase()}!`,
    targetTeamName: recipientTeam.name,
    descText: `${activeTeam.name} passed the box! ${recipientTeam.name} ${rew.points > 0 ? "gained" : "lost"} ${Math.abs(rew.points)} points.`,
    isGain: rew.points > 0
  });
}

function showRevealScreen({ actionTag, targetTeamName, descText, isGain }) {
  decisionScreen.classList.add("hidden");
  revealScreen.classList.remove("hidden");

  revealActionTag.textContent = actionTag;
  revealTargetTeam.textContent = `${targetTeamName} receives:`;

  const rew = gameState.pendingReward;

  // Trigger smooth card pop animation
  revealCard.classList.remove("is-gain", "is-loss");
  void revealCard.offsetWidth; // Reflow
  revealCard.classList.add(isGain ? "is-gain" : "is-loss");

  revealIcon.textContent = rew.icon || "⭐";
  revealPointsText.textContent = rew.text || `+${rew.points} POINTS`;
  revealBadge.className = isGain ? "reveal-badge gain-badge" : "reveal-badge loss-badge";
  revealBadge.textContent = rew.badge || "GAIN";
  revealDescText.textContent = descText;

  isGain ? sfx.playFanfare() : sfx.playBoom();
}

function nextQuestion() {
  advanceTurn();
  if (gameState.currentQuestionIdx >= gameState.totalRounds) {
    showPodium();
  } else {
    showQuestionScreen();
  }
}

function advanceTurn() {
  gameState.currentQuestionIdx++;
  gameState.activeTeamIdx = (gameState.activeTeamIdx + 1) % gameState.numTeams;
}

function showPodium() {
  revealScreen.classList.add("hidden");
  questionScreen.classList.add("hidden");
  decisionScreen.classList.add("hidden");
  podiumScreen.classList.remove("hidden");

  sfx.playFanfare();
  const podiumEl = document.getElementById("finalPodium");
  if (!podiumEl) return;
  podiumEl.innerHTML = "";

  const sorted = [...gameState.teams].sort((a, b) => b.score - a.score);
  sorted.forEach((team, idx) => {
    const card = document.createElement("div");
    card.className = `podium-card ${idx === 0 ? "winner" : ""}`;
    const medal = idx === 0 ? "🥇 1st Place" : idx === 1 ? "🥈 2nd Place" : idx === 2 ? "🥉 3rd Place" : "4th Place";
    card.innerHTML = `
      <div class="podium-rank">${medal}</div>
      <h3 style="font-family: var(--font-heading); margin-bottom: 0.25rem;">${team.name}</h3>
      <div style="font-size: 1.6rem; font-weight: 700; color: #fbbf24;">${team.score} pts</div>
    `;
    podiumEl.appendChild(card);
  });
}

function resetMatch() {
  podiumScreen.classList.add("hidden");
  setupScreen.classList.remove("hidden");
}
