const DEMO_CODE = "246810";
const STORAGE_KEY = "cochlear-care-challenge";

const levels = [
  {
    title: "开机适应与声音觉察",
    goal: "帮助孩子建立佩戴习惯，认识声音从哪里来。",
    achievement: "声音小探险家",
    achievementText: "你已完成开机适应阶段，孩子的声音世界正在被温柔打开。",
    videos: [
      ["开机前家长准备", "了解设备、配件和首次开机当天的注意事项。"],
      ["第一次听见声音", "观察孩子对环境声、人声和音乐的自然反应。"],
      ["佩戴舒适度检查", "学习固定、清洁和日常佩戴时长安排。"],
      ["家庭声音环境布置", "减少噪音干扰，创造清晰的聆听场景。"],
      ["基础设备护理", "掌握电池、线圈、麦克风的每日检查。"],
      ["声音觉察小游戏", "用敲门、铃声、玩具声引导孩子发现声音。"],
      ["记录孩子反应", "用简单表格记录孩子的转头、寻找和回应。"],
      ["与康复师沟通", "整理问题，带着记录参加调机和康复评估。"],
      ["开机适应常见问题", "处理排斥佩戴、疲劳和注意力波动。"],
      ["阶段复盘", "确认家庭已形成稳定佩戴和观察习惯。"],
    ],
  },
  {
    title: "听能训练与声音辨别",
    goal: "从听到声音走向分辨声音，建立持续聆听能力。",
    achievement: "专注聆听达人",
    achievementText: "你已完成听能训练阶段，孩子正在学会更准确地分辨声音。",
    videos: [
      ["听能训练四步法", "认识觉察、辨别、识别、理解的训练路径。"],
      ["环境声辨别", "用厨房、客厅、户外声音做日常练习。"],
      ["人声与物声区分", "帮助孩子注意说话声和物体声音的差异。"],
      ["长短声训练", "通过节奏和拍手练习感受声音变化。"],
      ["大小声训练", "建立音量变化的感知与表达。"],
      ["相同与不同", "用配对游戏训练孩子判断声音是否一致。"],
      ["闭合式听辨", "在两个或三个选项中寻找听到的声音。"],
      ["注意力维持技巧", "安排短频快练习，减少疲劳和挫败感。"],
      ["训练材料选择", "根据孩子年龄选择玩具、绘本和生活物品。"],
      ["阶段复盘", "评估孩子对常见声音的辨别稳定性。"],
    ],
  },
  {
    title: "语言理解与表达启蒙",
    goal: "把听到的声音连接到词语、动作和生活意义。",
    achievement: "语言萌芽守护者",
    achievementText: "你已完成语言启蒙阶段，家庭互动正在支持孩子表达成长。",
    videos: [
      ["语言输入的关键", "用清晰、重复、有情境的话语陪伴孩子。"],
      ["名词理解训练", "从身体部位、玩具、食物开始积累词汇。"],
      ["动词理解训练", "在真实动作中学习拿、放、拍、走等词语。"],
      ["一日流程语言", "把起床、吃饭、洗澡变成稳定语言输入。"],
      ["绘本共读方法", "学习指认、等待、扩展和提问。"],
      ["模仿发声引导", "用游戏鼓励孩子尝试发声和轮流。"],
      ["短句理解", "从一步指令到两步指令逐步提升。"],
      ["表达机会设计", "让孩子通过选择、请求、回应参与互动。"],
      ["减少替孩子说话", "学会等待，让孩子拥有表达空间。"],
      ["阶段复盘", "检查词汇理解、指令反应和主动表达。"],
    ],
  },
  {
    title: "家庭巩固与长期随访",
    goal: "把康复训练融入家庭生活，持续跟踪孩子成长。",
    achievement: "康复同行伙伴",
    achievementText: "四关全部完成！你已掌握儿童康复流程的核心家庭支持方法。",
    videos: [
      ["制定家庭训练计划", "用可执行的小目标安排每天的练习。"],
      ["康复记录怎么写", "记录佩戴、训练、反应和疑问。"],
      ["调机随访准备", "带着观察结果和问题高效沟通。"],
      ["幼儿园沟通要点", "帮助老师理解孩子的聆听需求。"],
      ["情绪与自信支持", "关注孩子挫败、退缩和成功体验。"],
      ["同伴互动引导", "在游戏中练习听、说和轮流。"],
      ["复杂环境聆听", "逐步适应户外、商场、课堂等环境。"],
      ["阶段性评估指标", "理解听能、语言、社交和学习能力的变化。"],
      ["家长自我照护", "保持长期康复陪伴中的稳定心态。"],
      ["毕业复盘", "总结家庭经验，规划下一阶段成长目标。"],
    ],
  },
];

const state = {
  verified: false,
  phone: "",
  completed: levels.map(() => []),
  achievements: [],
  activeLevel: 0,
  activeVideo: null,
  watchTimer: null,
  toastTimer: null,
  sendCountdown: 0,
  sendTimer: null,
};

const els = {
  authPanel: document.querySelector("#authPanel"),
  phoneInput: document.querySelector("#phoneInput"),
  codeInput: document.querySelector("#codeInput"),
  sendCodeBtn: document.querySelector("#sendCodeBtn"),
  verifyBtn: document.querySelector("#verifyBtn"),
  progressPanel: document.querySelector("#progressPanel"),
  progressTitle: document.querySelector("#progressTitle"),
  progressPercent: document.querySelector("#progressPercent"),
  treePanel: document.querySelector("#treePanel"),
  challengeTree: document.querySelector("#challengeTree"),
  levelPanel: document.querySelector("#levelPanel"),
  backToTreeBtn: document.querySelector("#backToTreeBtn"),
  levelEyebrow: document.querySelector("#levelEyebrow"),
  levelTitle: document.querySelector("#levelTitle"),
  levelStatus: document.querySelector("#levelStatus"),
  levelDescription: document.querySelector("#levelDescription"),
  videoGrid: document.querySelector("#videoGrid"),
  achievementPanel: document.querySelector("#achievementPanel"),
  achievementTitle: document.querySelector("#achievementTitle"),
  achievementText: document.querySelector("#achievementText"),
  achievementCloseBtn: document.querySelector("#achievementCloseBtn"),
  videoModal: document.querySelector("#videoModal"),
  closeModalBtn: document.querySelector("#closeModalBtn"),
  modalLevel: document.querySelector("#modalLevel"),
  modalTitle: document.querySelector("#modalTitle"),
  modalDesc: document.querySelector("#modalDesc"),
  watchProgressBar: document.querySelector("#watchProgressBar"),
  finishVideoBtn: document.querySelector("#finishVideoBtn"),
  toast: document.querySelector("#toast"),
};

function init() {
  restoreState();
  bindEvents();
  renderAll();
}

function bindEvents() {
  els.sendCodeBtn.addEventListener("click", sendCode);
  els.verifyBtn.addEventListener("click", verifyAndStart);
  els.backToTreeBtn.addEventListener("click", showTree);
  els.closeModalBtn.addEventListener("click", closeVideo);
  els.finishVideoBtn.addEventListener("click", finishActiveVideo);
  els.achievementCloseBtn.addEventListener("click", () => {
    els.achievementPanel.classList.add("is-hidden");
  });
}

function restoreState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (!saved || typeof saved !== "object") return;
    state.verified = Boolean(saved.verified);
    state.phone = saved.phone || "";
    state.completed = normalizeCompleted(saved.completed);
    state.achievements = Array.isArray(saved.achievements) ? saved.achievements : [];
    els.phoneInput.value = state.phone;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function normalizeCompleted(completed) {
  return levels.map((level, levelIndex) => {
    const source = Array.isArray(completed?.[levelIndex]) ? completed[levelIndex] : [];
    return source
      .map((videoIndex) => Number(videoIndex))
      .filter((videoIndex) => Number.isInteger(videoIndex) && videoIndex >= 0 && videoIndex < level.videos.length);
  });
}

function saveState() {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      verified: state.verified,
      phone: state.phone,
      completed: state.completed,
      achievements: state.achievements,
    }),
  );
}

function sendCode() {
  const phone = getPhone();
  if (!isValidPhone(phone)) {
    showToast("请输入正确的 11 位手机号码");
    return;
  }
  if (state.sendCountdown > 0) return;

  state.sendCountdown = 45;
  els.sendCodeBtn.disabled = true;
  els.sendCodeBtn.textContent = `${state.sendCountdown}s`;
  showToast(`验证码已发送，演示验证码：${DEMO_CODE}`);

  state.sendTimer = window.setInterval(() => {
    state.sendCountdown -= 1;
    if (state.sendCountdown <= 0) {
      window.clearInterval(state.sendTimer);
      els.sendCodeBtn.disabled = false;
      els.sendCodeBtn.textContent = "发送验证码";
      return;
    }
    els.sendCodeBtn.textContent = `${state.sendCountdown}s`;
  }, 1000);
}

function verifyAndStart() {
  const phone = getPhone();
  const code = els.codeInput.value.trim();

  if (!isValidPhone(phone)) {
    showToast("请输入正确的 11 位手机号码");
    return;
  }
  if (code !== DEMO_CODE) {
    showToast("验证码不正确，请重新输入");
    return;
  }
  if (!isEligiblePhone(phone)) {
    showToast("验证不通过，您不在本次活动参与范围内");
    return;
  }

  state.verified = true;
  state.phone = phone;
  saveState();
  showToast("验证通过，开始闯关吧");
  renderAll();
}

function getPhone() {
  return els.phoneInput.value.replace(/\D/g, "");
}

function isValidPhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone);
}

function isEligiblePhone(phone) {
  const lastDigit = Number(phone.at(-1));
  return Number.isInteger(lastDigit) && lastDigit % 2 === 0;
}

function renderAll() {
  renderAuth();
  renderProgress();
  renderTree();
  renderLevel();
}

function renderAuth() {
  els.authPanel.classList.toggle("is-hidden", state.verified);
  els.progressPanel.classList.toggle("is-hidden", !state.verified);
  els.treePanel.classList.toggle("is-locked", !state.verified);
}

function renderProgress() {
  const completedCount = state.completed.flat().length;
  const totalCount = levels.reduce((sum, level) => sum + level.videos.length, 0);
  const percent = Math.round((completedCount / totalCount) * 100);
  const activeLevel = Math.min(getFirstIncompleteLevelIndex() + 1, levels.length);

  els.progressPercent.textContent = `${percent}%`;
  els.progressTitle.textContent =
    percent === 100 ? "全部关卡已完成" : `第 ${activeLevel} 关进行中`;
}

function renderTree() {
  els.challengeTree.innerHTML = "";
  levels.forEach((level, levelIndex) => {
    const completeCount = state.completed[levelIndex].length;
    const isComplete = completeCount === level.videos.length;
    const isUnlocked = state.verified && isLevelUnlocked(levelIndex);
    const node = document.createElement("article");
    node.className = [
      "level-node",
      isComplete ? "is-complete" : "",
      isUnlocked ? "" : "is-locked",
    ]
      .filter(Boolean)
      .join(" ");

    node.innerHTML = `
      <div class="level-summary">
        <h3>第 ${levelIndex + 1} 关 · ${level.title}</h3>
        <p>${level.goal}</p>
        <button class="node-button" type="button" ${isUnlocked ? "" : "disabled"}>
          ${isComplete ? "查看课程" : isUnlocked ? "进入学习" : "完成上一关解锁"}
        </button>
      </div>
      <div class="level-medal">${isComplete ? "✓" : levelIndex + 1}</div>
      <div></div>
    `;

    node.querySelector("button").addEventListener("click", () => openLevel(levelIndex));
    els.challengeTree.appendChild(node);
  });
}

function renderLevel() {
  const level = levels[state.activeLevel];
  const completeCount = state.completed[state.activeLevel].length;

  els.levelEyebrow.textContent = `第 ${state.activeLevel + 1} 关`;
  els.levelTitle.textContent = level.title;
  els.levelStatus.textContent = `${completeCount}/${level.videos.length}`;
  els.levelDescription.textContent = level.goal;
  els.videoGrid.innerHTML = "";

  level.videos.forEach(([title, description], videoIndex) => {
    const status = getVideoStatus(state.activeLevel, videoIndex);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `video-card is-${status}`;
    card.disabled = status === "locked";
    card.innerHTML = `
      <span class="card-state">${getStatusText(status)}</span>
      <h3>${videoIndex + 1}. ${title}</h3>
      <p>${description}</p>
    `;
    card.addEventListener("click", () => openVideo(videoIndex));
    els.videoGrid.appendChild(card);
  });
}

function openLevel(levelIndex) {
  if (!state.verified) {
    showToast("请先完成手机号验证");
    return;
  }
  if (!isLevelUnlocked(levelIndex)) {
    showToast("请先完成上一关的全部视频");
    return;
  }
  state.activeLevel = levelIndex;
  els.levelPanel.classList.remove("is-hidden");
  els.treePanel.classList.add("is-hidden");
  renderLevel();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showTree() {
  closeVideo();
  els.levelPanel.classList.add("is-hidden");
  els.treePanel.classList.remove("is-hidden");
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function isLevelUnlocked(levelIndex) {
  if (levelIndex === 0) return true;
  return state.completed[levelIndex - 1].length === levels[levelIndex - 1].videos.length;
}

function getVideoStatus(levelIndex, videoIndex) {
  if (state.completed[levelIndex].includes(videoIndex)) return "done";
  if (videoIndex === 0) return "ready";
  return state.completed[levelIndex].includes(videoIndex - 1) ? "ready" : "locked";
}

function getStatusText(status) {
  if (status === "done") return "已完成";
  if (status === "ready") return "可学习";
  return "未解锁";
}

function openVideo(videoIndex) {
  const status = getVideoStatus(state.activeLevel, videoIndex);
  if (status === "locked") {
    showToast("请按顺序完成前一个视频");
    return;
  }

  const level = levels[state.activeLevel];
  const [title, description] = level.videos[videoIndex];
  state.activeVideo = videoIndex;
  els.modalLevel.textContent = `第 ${state.activeLevel + 1} 关 · 视频 ${videoIndex + 1}`;
  els.modalTitle.textContent = title;
  els.modalDesc.textContent = description;
  els.videoModal.classList.remove("is-hidden");
  startWatchProgress(status === "done");
}

function startWatchProgress(alreadyDone) {
  window.clearInterval(state.watchTimer);
  els.watchProgressBar.style.width = alreadyDone ? "100%" : "0%";
  els.finishVideoBtn.disabled = !alreadyDone;
  els.finishVideoBtn.textContent = alreadyDone ? "已完成，继续复习" : "观看中...";

  if (alreadyDone) return;

  let progress = 0;
  state.watchTimer = window.setInterval(() => {
    progress = Math.min(progress + 10, 100);
    els.watchProgressBar.style.width = `${progress}%`;
    if (progress === 100) {
      window.clearInterval(state.watchTimer);
      els.finishVideoBtn.disabled = false;
      els.finishVideoBtn.textContent = "完成学习，解锁下一课";
    }
  }, 300);
}

function closeVideo() {
  window.clearInterval(state.watchTimer);
  els.videoModal.classList.add("is-hidden");
  state.activeVideo = null;
}

function finishActiveVideo() {
  if (state.activeVideo === null) return;

  const levelIndex = state.activeLevel;
  const videoIndex = state.activeVideo;
  if (!state.completed[levelIndex].includes(videoIndex)) {
    state.completed[levelIndex].push(videoIndex);
    state.completed[levelIndex].sort((a, b) => a - b);
    saveState();
    maybeUnlockAchievement(levelIndex);
  }

  closeVideo();
  renderAll();
  showToast("学习完成，下一课已解锁");
}

function maybeUnlockAchievement(levelIndex) {
  const level = levels[levelIndex];
  const isComplete = state.completed[levelIndex].length === level.videos.length;
  if (!isComplete || state.achievements.includes(levelIndex)) return;

  state.achievements.push(levelIndex);
  saveState();
  els.achievementTitle.textContent = level.achievement;
  els.achievementText.textContent = level.achievementText;
  window.setTimeout(() => {
    els.achievementPanel.classList.remove("is-hidden");
  }, 250);
}

function getFirstIncompleteLevelIndex() {
  const index = levels.findIndex((level, levelIndex) => state.completed[levelIndex].length < level.videos.length);
  return index === -1 ? levels.length - 1 : index;
}

function showToast(message) {
  window.clearTimeout(state.toastTimer);
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  state.toastTimer = window.setTimeout(() => {
    els.toast.classList.remove("is-visible");
  }, 2600);
}

init();
