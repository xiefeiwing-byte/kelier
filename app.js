const STORAGE_KEY = "kelier-video-challenge-state-v1";
const VIDEOS_PER_STAGE = 10;
const WATCH_SECONDS = 5;

const STAGES = [
  {
    title: "第1关：术后早期康复打基础",
    description: "聚焦术后 1-3 个月家庭配合重点，帮助家长建立稳定康复节奏。",
    achievement: "启航陪伴者",
    videos: [
      "1-1 术后开机前的家庭心理准备",
      "1-2 初次开机后的声音反应观察",
      "1-3 每日佩戴时长如何循序提升",
      "1-4 家长如何记录听觉反应日志",
      "1-5 复诊调机前要准备哪些信息",
      "1-6 常见不适与正确沟通方式",
      "1-7 建立固定家庭康复时间块",
      "1-8 用游戏提高孩子参与意愿",
      "1-9 与康复师协同制定周目标",
      "1-10 第一阶段复盘与下一步计划",
    ],
  },
  {
    title: "第2关：家庭听觉与言语训练",
    description: "掌握家庭可执行的听觉辨识和言语引导方法，稳步提升孩子表达能力。",
    achievement: "家庭训练达人",
    videos: [
      "2-1 家庭听觉训练的四步法",
      "2-2 从环境声到语音声的过渡",
      "2-3 如何做名字呼应训练",
      "2-4 在生活场景中植入语言输入",
      "2-5 纠音时家长要避免的误区",
      "2-6 亲子共读提升词汇量技巧",
      "2-7 图片卡片训练的高效用法",
      "2-8 家庭成员统一训练口令",
      "2-9 周训练评估表如何填写",
      "2-10 第二阶段成果复盘",
    ],
  },
  {
    title: "第3关：校园融合与社交支持",
    description: "帮助孩子平稳进入校园及社交环境，提升沟通自信与适应能力。",
    achievement: "成长护航官",
    videos: [
      "3-1 入园入学前沟通清单",
      "3-2 与老师协同设置课堂支持",
      "3-3 嘈杂环境中的听觉策略",
      "3-4 同伴互动中的家长引导技巧",
      "3-5 孩子情绪波动的识别与应对",
      "3-6 课堂注意力提升练习法",
      "3-7 课后复盘与语言强化建议",
      "3-8 社交场景中的正向反馈",
      "3-9 多学科联合支持的重要性",
      "3-10 第三阶段综合评估",
    ],
  },
  {
    title: "第4关：长期追踪与进阶康复",
    description: "建立长期随访和能力追踪体系，让康复效果持续、稳定、可量化。",
    achievement: "康复领航家",
    videos: [
      "4-1 建立年度康复目标地图",
      "4-2 调机频率与随访节奏建议",
      "4-3 学业阶段的听力支持升级",
      "4-4 青少年沟通能力进阶训练",
      "4-5 家庭与学校双轨追踪法",
      "4-6 关键节点复查指标解读",
      "4-7 如何避免康复进入平台期",
      "4-8 孩子自主训练习惯培养",
      "4-9 长期心理支持与家庭韧性",
      "4-10 全阶段总结与未来规划",
    ],
  },
];

const WHITELIST_PHONES = new Set([
  "13800138000",
  "13900139000",
  "13700137000",
  "13600136000",
  "13500135000",
]);

const authSection = document.getElementById("authSection");
const homeSection = document.getElementById("homeSection");
const stageSection = document.getElementById("stageSection");
const phoneInput = document.getElementById("phoneInput");
const codeInput = document.getElementById("codeInput");
const sendCodeBtn = document.getElementById("sendCodeBtn");
const verifyBtn = document.getElementById("verifyBtn");
const smsHint = document.getElementById("smsHint");
const authMessage = document.getElementById("authMessage");
const maskedPhone = document.getElementById("maskedPhone");
const homeProgressBar = document.getElementById("homeProgressBar");
const homeProgressText = document.getElementById("homeProgressText");
const homeProgressPercent = document.getElementById("homeProgressPercent");
const achievementBox = document.getElementById("achievementBox");
const levelTree = document.getElementById("levelTree");
const restartBtn = document.getElementById("restartBtn");
const backHomeBtn = document.getElementById("backHomeBtn");
const stageTitle = document.getElementById("stageTitle");
const stageDesc = document.getElementById("stageDesc");
const stageProgressBar = document.getElementById("stageProgressBar");
const stageProgressText = document.getElementById("stageProgressText");
const videoList = document.getElementById("videoList");
const watchLayer = document.getElementById("watchLayer");
const watchVideoName = document.getElementById("watchVideoName");
const watchTimer = document.getElementById("watchTimer");
const finishWatchBtn = document.getElementById("finishWatchBtn");
const toast = document.getElementById("toast");

let state = loadState();
let currentStageIndex = 0;
let sendCooldownTimer = null;
let watchCountdownTimer = null;
let watchingContext = null;

sendCodeBtn.addEventListener("click", handleSendCode);
verifyBtn.addEventListener("click", handleVerify);
backHomeBtn.addEventListener("click", () => {
  showHome();
});
restartBtn.addEventListener("click", resetProgress);
finishWatchBtn.addEventListener("click", finishWatchingVideo);

init();

function init() {
  if (state.verified && state.phone) {
    showHome();
  } else {
    showAuth();
  }
}

function defaultState() {
  return {
    verified: false,
    phone: "",
    stageProgress: Array.from({ length: STAGES.length }, () => 0),
    achievements: Array.from({ length: STAGES.length }, () => false),
    sms: null,
  };
}

function normalizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== "object") {
    return base;
  }

  const normalized = {
    ...base,
    ...raw,
    stageProgress: Array.isArray(raw.stageProgress)
      ? raw.stageProgress.slice(0, STAGES.length).map((value) => clampNumber(value, 0, VIDEOS_PER_STAGE))
      : base.stageProgress,
    achievements: Array.isArray(raw.achievements)
      ? raw.achievements.slice(0, STAGES.length).map(Boolean)
      : base.achievements,
  };

  while (normalized.stageProgress.length < STAGES.length) {
    normalized.stageProgress.push(0);
  }
  while (normalized.achievements.length < STAGES.length) {
    normalized.achievements.push(false);
  }

  // 保证成就与视频完成度一致，避免异常状态。
  normalized.achievements = normalized.achievements.map(
    (value, index) => value || normalized.stageProgress[index] === VIDEOS_PER_STAGE
  );

  return normalized;
}

function loadState() {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    return normalizeState(cached ? JSON.parse(cached) : null);
  } catch (error) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function clampNumber(value, min, max) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) {
    return min;
  }
  return Math.max(min, Math.min(max, parsed));
}

function handleSendCode() {
  const phone = phoneInput.value.trim();
  if (!isValidPhone(phone)) {
    setAuthMessage("请输入正确的 11 位手机号。", "error");
    return;
  }

  const code = `${Math.floor(100000 + Math.random() * 900000)}`;
  const expiresAt = Date.now() + 5 * 60 * 1000;
  state.sms = { phone, code, expiresAt };
  saveState();

  setAuthMessage("验证码已发送，请在 5 分钟内完成验证。", "success");
  smsHint.textContent = `演示验证码：${code}（仅用于体验环境）`;
  showToast("验证码发送成功");
  startSendCooldown(60);
}

function handleVerify() {
  const phone = phoneInput.value.trim();
  const code = codeInput.value.trim();

  if (!isValidPhone(phone)) {
    setAuthMessage("手机号格式不正确，请重新输入。", "error");
    return;
  }
  if (!code || code.length !== 6) {
    setAuthMessage("请输入 6 位验证码。", "error");
    return;
  }
  if (!state.sms || state.sms.phone !== phone) {
    setAuthMessage("请先向当前手机号发送验证码。", "error");
    return;
  }
  if (Date.now() > state.sms.expiresAt) {
    setAuthMessage("验证码已过期，请重新发送。", "error");
    return;
  }
  if (state.sms.code !== code) {
    setAuthMessage("验证码错误，请重新输入。", "error");
    return;
  }
  if (!isEligiblePhone(phone)) {
    setAuthMessage("很抱歉，您不在本次活动参与范围内。", "error");
    showToast("资格校验未通过");
    return;
  }

  state.verified = true;
  state.phone = phone;
  saveState();
  setAuthMessage("验证通过，正在进入闯关首页…", "success");
  showToast("验证成功，欢迎参与康复学习");
  setTimeout(showHome, 280);
}

function isValidPhone(phone) {
  return /^1[3-9]\d{9}$/.test(phone);
}

function isEligiblePhone(phone) {
  return WHITELIST_PHONES.has(phone);
}

function showAuth() {
  authSection.classList.remove("hidden");
  homeSection.classList.add("hidden");
  stageSection.classList.add("hidden");
}

function showHome() {
  if (!state.verified) {
    showAuth();
    return;
  }

  authSection.classList.add("hidden");
  homeSection.classList.remove("hidden");
  stageSection.classList.add("hidden");

  renderHome();
}

function showStage(stageIndex) {
  if (!isStageUnlocked(stageIndex)) {
    showToast("请先完成上一关再继续闯关");
    return;
  }

  currentStageIndex = stageIndex;
  authSection.classList.add("hidden");
  homeSection.classList.add("hidden");
  stageSection.classList.remove("hidden");

  renderStage();
}

function renderHome() {
  const totalCompleted = state.stageProgress.reduce((sum, value) => sum + value, 0);
  const totalVideos = STAGES.length * VIDEOS_PER_STAGE;
  const percent = Math.round((totalCompleted / totalVideos) * 100);

  maskedPhone.textContent = maskPhone(state.phone);
  homeProgressBar.style.width = `${percent}%`;
  homeProgressText.textContent = `已完成 ${totalCompleted}/${totalVideos} 个视频`;
  homeProgressPercent.textContent = `${percent}%`;

  achievementBox.innerHTML = STAGES.map((stage, index) => {
    const done = state.achievements[index];
    return `<span class="badge ${done ? "unlocked" : "locked"}">${done ? "🏅 已获得" : "🔒 未解锁"} ${stage.achievement}</span>`;
  }).join("");

  levelTree.innerHTML = STAGES.map((stage, index) => {
    const completed = state.stageProgress[index] === VIDEOS_PER_STAGE;
    const unlocked = isStageUnlocked(index);
    const statusClass = completed ? "completed" : unlocked ? "active" : "locked";
    const disabledAttr = unlocked ? "" : "disabled";
    const stageLabel = `第${index + 1}关`;
    const miniPercent = Math.round((state.stageProgress[index] / VIDEOS_PER_STAGE) * 100);
    const icon = completed ? "🏆" : unlocked ? "👂" : "🔒";
    const titleBody = stage.title.includes("：") ? stage.title.split("：")[1] : stage.title;

    return `
      <article class="level-node ${statusClass}">
        <div class="level-icon" aria-hidden="true">${icon}</div>
        <div class="level-main">
          <span class="level-chip ${statusClass}">${statusTextByClass(statusClass)}</span>
          <h3 class="level-title">${stageLabel}：${titleBody}</h3>
          <p class="level-desc">${stage.description}</p>
          <div class="level-progress-row">
            <div class="level-progress-track">
              <div class="level-progress-fill" style="width:${miniPercent}%"></div>
            </div>
            <span class="level-progress-text">${state.stageProgress[index]}/${VIDEOS_PER_STAGE}</span>
          </div>
        </div>
        <button
          class="btn enter-stage-btn ${unlocked ? "is-open" : "is-locked"}"
          data-stage-index="${index}"
          ${disabledAttr}
          aria-label="${stageLabel} ${unlocked ? "进入关卡" : "关卡未解锁"}"
        >›</button>
      </article>
    `;
  }).join("");

  const stageButtons = levelTree.querySelectorAll(".enter-stage-btn");
  stageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const stageIndex = Number(button.dataset.stageIndex);
      showStage(stageIndex);
    });
  });
}

function statusTextByClass(statusClass) {
  if (statusClass === "completed") {
    return "已完成";
  }
  if (statusClass === "active") {
    return "进行中";
  }
  return "未解锁";
}

function maskPhone(phone) {
  if (!phone || phone.length !== 11) {
    return "未验证用户";
  }
  return `${phone.slice(0, 3)}****${phone.slice(7)}`;
}

function renderStage() {
  const stage = STAGES[currentStageIndex];
  const completedCount = state.stageProgress[currentStageIndex];
  const unlocked = isStageUnlocked(currentStageIndex);

  stageTitle.textContent = stage.title;
  stageDesc.textContent = stage.description;
  stageProgressBar.style.width = `${(completedCount / VIDEOS_PER_STAGE) * 100}%`;
  stageProgressText.textContent = `已完成 ${completedCount}/${VIDEOS_PER_STAGE} 个视频`;

  videoList.innerHTML = stage.videos
    .map((video, index) => {
      const isDone = index < completedCount;
      const isCurrent = index === completedCount && completedCount < VIDEOS_PER_STAGE && unlocked;
      const statusText = isDone ? "已完成" : isCurrent ? "可观看" : "待解锁";

      let actionText = "待解锁";
      let actionClass = "btn btn-secondary";
      let disabled = "disabled";

      if (isDone) {
        actionText = "已完成";
      } else if (isCurrent) {
        actionText = "观看并完成";
        actionClass = "btn btn-primary";
        disabled = "";
      }

      return `
        <li class="video-item ${isDone ? "done" : ""}">
          <div class="video-info">
            <strong class="video-name">${video}</strong>
            <span class="video-status">${statusText}</span>
          </div>
          <button class="${actionClass} watch-btn" data-video-index="${index}" ${disabled}>${actionText}</button>
        </li>
      `;
    })
    .join("");

  const watchButtons = videoList.querySelectorAll(".watch-btn");
  watchButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const videoIndex = Number(button.dataset.videoIndex);
      startWatchingVideo(videoIndex);
    });
  });
}

function isStageUnlocked(stageIndex) {
  if (stageIndex === 0) {
    return true;
  }
  return state.stageProgress[stageIndex - 1] === VIDEOS_PER_STAGE;
}

function startWatchingVideo(videoIndex) {
  const completedCount = state.stageProgress[currentStageIndex];
  if (videoIndex !== completedCount) {
    showToast("请按顺序观看视频");
    return;
  }

  const stage = STAGES[currentStageIndex];
  const videoName = stage.videos[videoIndex];

  watchingContext = {
    stageIndex: currentStageIndex,
    videoIndex,
    remainingSeconds: WATCH_SECONDS,
  };

  finishWatchBtn.disabled = true;
  watchVideoName.textContent = videoName;
  watchTimer.textContent = `模拟播放中，剩余 ${WATCH_SECONDS} 秒...`;
  watchLayer.classList.remove("hidden");

  if (watchCountdownTimer) {
    clearInterval(watchCountdownTimer);
  }

  watchCountdownTimer = setInterval(() => {
    if (!watchingContext) {
      clearInterval(watchCountdownTimer);
      watchCountdownTimer = null;
      return;
    }

    watchingContext.remainingSeconds -= 1;
    if (watchingContext.remainingSeconds <= 0) {
      clearInterval(watchCountdownTimer);
      watchCountdownTimer = null;
      watchTimer.textContent = "模拟播放完成，请点击按钮确认。";
      finishWatchBtn.disabled = false;
      return;
    }

    watchTimer.textContent = `模拟播放中，剩余 ${watchingContext.remainingSeconds} 秒...`;
  }, 1000);
}

function finishWatchingVideo() {
  if (!watchingContext) {
    return;
  }

  const { stageIndex, videoIndex } = watchingContext;
  closeWatchLayer();
  completeVideo(stageIndex, videoIndex);
}

function closeWatchLayer() {
  if (watchCountdownTimer) {
    clearInterval(watchCountdownTimer);
    watchCountdownTimer = null;
  }
  watchLayer.classList.add("hidden");
  finishWatchBtn.disabled = true;
  watchingContext = null;
}

function completeVideo(stageIndex, videoIndex) {
  if (stageIndex !== currentStageIndex) {
    return;
  }
  if (videoIndex !== state.stageProgress[stageIndex]) {
    return;
  }

  state.stageProgress[stageIndex] += 1;
  const completedCount = state.stageProgress[stageIndex];

  if (completedCount === VIDEOS_PER_STAGE) {
    state.achievements[stageIndex] = true;
    showToast(`恭喜完成${stageIndex + 1}关，获得成就「${STAGES[stageIndex].achievement}」`);
    if (stageIndex < STAGES.length - 1) {
      setTimeout(() => {
        showToast(`第${stageIndex + 2}关已解锁，继续加油！`);
      }, 400);
    }
  } else {
    showToast(`已完成第 ${completedCount} 个视频`);
  }

  if (state.stageProgress.every((value) => value === VIDEOS_PER_STAGE)) {
    setTimeout(() => {
      showToast("恭喜完成全部关卡，成为康复领航家！");
    }, 450);
  }

  saveState();
  renderStage();
  renderHome();
}

function resetProgress() {
  const confirmed = window.confirm("将清空已完成的视频与成就，是否继续？");
  if (!confirmed) {
    return;
  }

  state.stageProgress = Array.from({ length: STAGES.length }, () => 0);
  state.achievements = Array.from({ length: STAGES.length }, () => false);
  saveState();

  showToast("闯关进度已重置");
  showHome();
}

function startSendCooldown(seconds) {
  let left = seconds;
  sendCodeBtn.disabled = true;
  sendCodeBtn.textContent = `${left}s后重发`;

  if (sendCooldownTimer) {
    clearInterval(sendCooldownTimer);
  }

  sendCooldownTimer = setInterval(() => {
    left -= 1;
    if (left <= 0) {
      clearInterval(sendCooldownTimer);
      sendCooldownTimer = null;
      sendCodeBtn.disabled = false;
      sendCodeBtn.textContent = "发送验证码";
      return;
    }
    sendCodeBtn.textContent = `${left}s后重发`;
  }, 1000);
}

function setAuthMessage(text, type) {
  authMessage.textContent = text;
  authMessage.className = "message";
  if (type) {
    authMessage.classList.add(type);
  }
}

let toastTimer = null;
function showToast(message) {
  if (!message) {
    return;
  }
  toast.textContent = message;
  toast.classList.add("show");
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}
