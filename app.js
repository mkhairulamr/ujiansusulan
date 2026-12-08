(() => {
  "use strict";

  const STORAGE_KEY = "smp_exam_portal_state_v1";
  const CONFIG = window.EXAM_CONFIG || {
    validToken: "1899",
    teacherPin: "9981",
    durationMinutes: 45,
    maxViolations: 5,
  };
  const BANK = window.EXAM_BANK || {};

  // ==================== DOM REFERENCES ====================
  const views = {
    login: document.getElementById("view-login"),
    exam: document.getElementById("view-exam"),
    result: document.getElementById("view-result"),
  };

  // Login elements
  const loginForm = document.getElementById("login-form");
  const inputName = document.getElementById("input-name");
  const inputGrade = document.getElementById("input-grade");
  const inputSubject = document.getElementById("input-subject");
  const inputToken = document.getElementById("input-token");
  const loginErrorBox = document.getElementById("login-error");
  const loginErrorText = document.getElementById("login-error-text");

  // Exam elements
  const headerName = document.getElementById("header-student-name");
  const headerGrade = document.getElementById("header-student-grade");
  const headerSubject = document.getElementById("header-student-subject");
  const headerViolationBox = document.getElementById("header-violation-box");
  const headerViolationIcon = document.getElementById("header-violation-icon");
  const headerViolationCount = document.getElementById("header-violation-count");
  const headerTimerBox = document.getElementById("header-timer-box");
  const examTimerEl = document.getElementById("exam-timer");
  const examStage = document.getElementById("exam-stage");

  const questionIndexLabel = document.getElementById("question-index-label");
  const questionTotalLabel = document.getElementById("question-total-label");
  const questionStatusLabel = document.getElementById("question-status-label");
  const questionTextEl = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnFinishInline = document.getElementById("btn-finish-inline");
  const btnFinishSidebar = document.getElementById("btn-finish-sidebar");
  const navProgressLabel = document.getElementById("nav-progress-label");
  const questionNavGrid = document.getElementById("question-nav-grid");

  // Result elements
  const resultFinishReason = document.getElementById("result-finish-reason");
  const resultName = document.getElementById("result-name");
  const resultGrade = document.getElementById("result-grade");
  const resultSubject = document.getElementById("result-subject");
  const resultScore = document.getElementById("result-score");
  const resultCorrect = document.getElementById("result-correct");
  const resultWrong = document.getElementById("result-wrong");
  const resultTotal = document.getElementById("result-total");
  const resultIntegrityBox = document.getElementById("result-integrity-box");
  const resultIntegrityIcon = document.getElementById("result-integrity-icon");
  const resultIntegrityTitle = document.getElementById("result-integrity-title");
  const resultIntegrityDesc = document.getElementById("result-integrity-desc");
  const resultViolationList = document.getElementById("result-violation-list");
  const resultTimestamp = document.getElementById("result-timestamp");
  const resultValidationCode = document.getElementById("result-validation-code");
  const btnCopyReport = document.getElementById("btn-copy-report");
  const copyReportLabel = document.getElementById("copy-report-label");
  const btnOpenTeacherReset = document.getElementById("btn-open-teacher-reset");

  // Overlays & Modals
  const securityOverlay = document.getElementById("security-overlay");
  const securityMessage = document.getElementById("security-message");
  const securityCheatCounter = document.getElementById("security-cheat-counter");
  const btnResumeFullscreen = document.getElementById("btn-resume-fullscreen");

  const confirmModal = document.getElementById("confirm-modal");
  const confirmSummary = document.getElementById("confirm-summary");
  const btnConfirmCancel = document.getElementById("btn-confirm-cancel");
  const btnConfirmSubmit = document.getElementById("btn-confirm-submit");

  const teacherPinModal = document.getElementById("teacher-pin-modal");
  const teacherPinForm = document.getElementById("teacher-pin-form");
  const inputTeacherPin = document.getElementById("input-teacher-pin");
  const teacherPinError = document.getElementById("teacher-pin-error");
  const btnPinCancel = document.getElementById("btn-pin-cancel");

  // ==================== STATE RUNTIME ====================
  let state = loadState();
  let activeQuestions = [];
  let timerIntervalId = null;
  let lastViolationAt = 0;
  let isTransitioningFullscreen = false;
  let fullscreenSupported = false;
  let baselineWidth = window.innerWidth;
  let baselineHeight = window.innerHeight;

  // ==================== UTILITIES ====================
  function createEmptyState() {
    return {
      status: "idle",
      examCompleted: false,
      student: null,
      questionIds: [],
      currentIndex: 0,
      answers: {},
      endTimestamp: 0,
      cheatCount: 0,
      violations: [],
      result: null,
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      const parsed = JSON.parse(raw);
      return { ...createEmptyState(), ...parsed };
    } catch {
      return createEmptyState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika kuota penyimpanan penuh
    }
  }

  function clearState() {
    state = createEmptyState();
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
  }

  function decodeBase64Answer(encoded) {
    try {
      return atob(String(encoded || "").trim()).trim().toUpperCase();
    } catch {
      return "";
    }
  }

  function generateValidationCode(payload) {
    const raw = [
      "SMP_CBT_1899",
      payload.name,
      payload.grade,
      payload.subject,
      String(payload.score),
      String(payload.cheatCount),
      payload.finishedAtISO,
    ].join("|");

    let hash = 2166136261;
    for (let i = 0; i < raw.length; i++) {
      hash ^= raw.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, "0");
    return `VLD-${hex.slice(0, 4)}`;
  }

  function formatTimestamp(date) {
    return new Intl.DateTimeFormat("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  }

  function formatTimeShort(date) {
    return new Intl.DateTimeFormat("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  }

  function formatCountdown(seconds) {
    const safe = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function getFullscreenElement() {
    return (
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null
    );
  }

  async function enterFullscreen() {
    const el = document.documentElement;
    const req =
      el.requestFullscreen ||
      el.webkitRequestFullscreen ||
      el.mozRequestFullScreen ||
      el.msRequestFullscreen;

    if (!req) {
      fullscreenSupported = false;
      return false;
    }

    isTransitioningFullscreen = true;
    try {
      await req.call(el);
      fullscreenSupported = true;
      setTimeout(() => {
        baselineWidth = window.innerWidth;
        baselineHeight = window.innerHeight;
        isTransitioningFullscreen = false;
      }, 450);
      return true;
    } catch {
      fullscreenSupported = Boolean(getFullscreenElement());
      setTimeout(() => {
        baselineWidth = window.innerWidth;
        baselineHeight = window.innerHeight;
        isTransitioningFullscreen = false;
      }, 450);
      return false;
    }
  }

  async function exitFullscreenSafely() {
    if (!getFullscreenElement()) return;
    const exit =
      document.exitFullscreen ||
      document.webkitExitFullscreen ||
      document.mozCancelFullScreen ||
      document.msExitFullscreen;
    if (exit) {
      try {
        await exit.call(document);
      } catch {
        // Abaikan error exit fullscreen
      }
    }
  }

  function showView(viewKey) {
    Object.keys(views).forEach((key) => {
      if (key === viewKey) {
        views[key].classList.remove("hidden");
      } else {
        views[key].classList.add("hidden");
      }
    });
  }

  function showLoginError(message) {
    loginErrorText.textContent = message;
    loginErrorBox.classList.remove("hidden");
  }

  function hideLoginError() {
    loginErrorBox.classList.add("hidden");
    loginErrorText.textContent = "";
  }

  // ==================== EXAM LIFECYCLE ====================
  function resolveActiveQuestions() {
    if (!state.student) return [];
    const pool = BANK[state.student.categoryKey] || [];
    const byId = new Map(pool.map((q) => [q.id, q]));
    const ordered = state.questionIds.map((id) => byId.get(id)).filter(Boolean);
    return ordered.length > 0 ? ordered : pool;
  }

  function startExamSession(studentName, grade, subject) {
    const categoryKey = `${grade} - ${subject}`;
    const pool = BANK[categoryKey];
    if (!Array.isArray(pool) || pool.length === 0) {
      showLoginError(`Bank soal untuk kategori "${categoryKey}" belum tersedia.`);
      return;
    }

    const now = Date.now();
    const categoryMinutes =
      (CONFIG.categoryDurations && CONFIG.categoryDurations[categoryKey]) ||
      CONFIG.durationMinutes ||
      45;
    const durationMs = categoryMinutes * 60 * 1000;

    state = {
      status: "active",
      examCompleted: false,
      student: {
        name: studentName,
        grade,
        subject,
        categoryKey,
      },
      questionIds: pool.map((q) => q.id),
      currentIndex: 0,
      answers: {},
      endTimestamp: now + durationMs,
      cheatCount: 0,
      violations: [],
      result: null,
    };
    saveState();

    enterExamRoom(false);
  }

  async function enterExamRoom(isRestoredSession) {
    activeQuestions = resolveActiveQuestions();
    if (activeQuestions.length === 0) {
      clearState();
      showView("login");
      return;
    }

    // Jika waktu sudah habis saat browser sempat ditutup
    if (Date.now() >= state.endTimestamp) {
      finishExam("Waktu Pengerjaan Habis");
      return;
    }

    headerName.textContent = state.student.name;
    headerGrade.textContent = state.student.grade;
    headerSubject.textContent = state.student.subject;

    updateViolationBadge();
    renderExamQuestion();
    renderQuestionNav();
    showView("exam");
    startTimer();

    if (isRestoredSession) {
      baselineWidth = window.innerWidth;
      baselineHeight = window.innerHeight;
      lockExamWithOverlay(
        "Sesi ujian Anda dipulihkan. Jawaban sebelumnya tetap aman. Masuk kembali ke mode Layar Penuh untuk melanjutkan.",
        false
      );
    } else {
      await enterFullscreen();
    }
  }

  function startTimer() {
    stopTimer();
    const tick = () => {
      if (state.status !== "active") {
        stopTimer();
        return;
      }
      const remainingSeconds = Math.ceil((state.endTimestamp - Date.now()) / 1000);
      if (remainingSeconds <= 0) {
        examTimerEl.textContent = "00:00";
        stopTimer();
        finishExam("Waktu Pengerjaan Habis");
        return;
      }

      examTimerEl.textContent = formatCountdown(remainingSeconds);
      headerTimerBox.classList.remove("text-teal-400", "text-amber-400", "text-rose-400", "border-slate-700", "border-amber-500/50", "border-rose-500/60");
      if (remainingSeconds <= 60) {
        headerTimerBox.classList.add("text-rose-400", "border-rose-500/60");
      } else if (remainingSeconds <= 300) {
        headerTimerBox.classList.add("text-amber-400", "border-amber-500/50");
      } else {
        headerTimerBox.classList.add("text-teal-400", "border-slate-700");
      }
    };

    tick();
    timerIntervalId = setInterval(tick, 1000);
  }

  function stopTimer() {
    if (timerIntervalId) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
  }

  function renderQuestionContent(container, rawText) {
    container.innerHTML = "";
    const text = String(rawText || "");
    const parts = text.split(/```(?:[a-zA-Z0-9_-]+)?\n([\s\S]*?)```/g);

    parts.forEach((segment, index) => {
      const trimmed = segment.trim();
      if (!trimmed) return;

      if (index % 2 === 1) {
        const pre = document.createElement("pre");
        pre.className =
          "bg-[#0f172a] border border-slate-700 rounded-xl p-4 overflow-x-auto text-sm font-mono text-teal-300 leading-relaxed";
        const code = document.createElement("code");
        code.textContent = segment.replace(/^\n+|\n+$/g, "");
        pre.appendChild(code);
        container.appendChild(pre);
      } else {
        const heading = document.createElement("h2");
        heading.className =
          "text-base sm:text-lg font-semibold text-white leading-relaxed";
        heading.textContent = trimmed;
        container.appendChild(heading);
      }
    });
  }

  function renderExamQuestion() {
    const total = activeQuestions.length;
    const idx = Math.max(0, Math.min(state.currentIndex, total - 1));
    state.currentIndex = idx;
    const currentQ = activeQuestions[idx];
    const selectedOpt = state.answers[currentQ.id] || null;

    questionIndexLabel.textContent = String(idx + 1);
    questionTotalLabel.textContent = String(total);

    if (selectedOpt) {
      questionStatusLabel.textContent = `Terjawab (${selectedOpt})`;
      questionStatusLabel.className = "text-xs font-semibold text-teal-400";
    } else {
      questionStatusLabel.textContent = "Belum dijawab";
      questionStatusLabel.className = "text-xs font-medium text-slate-400";
    }

    // Render teks soal + blok kode (jika ada) secara aman dengan textContent
    renderQuestionContent(questionTextEl, currentQ.question);

    optionsContainer.innerHTML = "";
    const optionKeys = ["A", "B", "C", "D"];

    optionKeys.forEach((optKey) => {
      const isSelected = selectedOpt === optKey;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", isSelected ? "true" : "false");
      btn.className = isSelected
        ? "w-full text-left p-4 rounded-xl border border-teal-400 bg-teal-500/15 text-white transition flex items-start gap-3.5 focus:outline-none"
        : "w-full text-left p-4 rounded-xl border border-slate-700 bg-[#0f172a]/70 hover:bg-[#0f172a] hover:border-slate-500 text-slate-200 transition flex items-start gap-3.5 focus:outline-none";

      const keyBadge = document.createElement("span");
      keyBadge.className = isSelected
        ? "w-8 h-8 rounded-lg bg-teal-500 text-slate-950 font-mono font-bold text-sm flex items-center justify-center shrink-0"
        : "w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono font-semibold text-sm flex items-center justify-center shrink-0";
      keyBadge.textContent = optKey;

      const labelWrap = document.createElement("span");
      labelWrap.className = "flex-1 text-sm sm:text-[15px] leading-relaxed pt-1";
      labelWrap.textContent = currentQ.options[optKey];

      btn.appendChild(keyBadge);
      btn.appendChild(labelWrap);

      if (isSelected) {
        const checkSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        checkSvg.setAttribute("viewBox", "0 0 24 24");
        checkSvg.setAttribute("fill", "none");
        checkSvg.setAttribute("stroke", "currentColor");
        checkSvg.setAttribute("stroke-width", "2.5");
        checkSvg.setAttribute("aria-hidden", "true");
        checkSvg.setAttribute("class", "w-5 h-5 text-teal-400 shrink-0 mt-1.5");
        const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        poly.setAttribute("points", "20 6 9 17 4 12");
        checkSvg.appendChild(poly);
        btn.appendChild(checkSvg);
      }

      btn.addEventListener("click", () => selectOption(currentQ.id, optKey));
      optionsContainer.appendChild(btn);
    });

    btnPrev.disabled = idx === 0;
    const isLast = idx === total - 1;
    if (isLast) {
      btnNext.classList.add("hidden");
      btnFinishInline.classList.remove("hidden");
    } else {
      btnNext.classList.remove("hidden");
      btnFinishInline.classList.add("hidden");
    }
  }

  function selectOption(questionId, optionKey) {
    if (state.status !== "active") return;
    state.answers[questionId] = optionKey;
    saveState();
    renderExamQuestion();
    renderQuestionNav();
  }

  function renderQuestionNav() {
    const total = activeQuestions.length;
    let answeredCount = 0;
    questionNavGrid.innerHTML = "";

    activeQuestions.forEach((q, idx) => {
      const isCurrent = idx === state.currentIndex;
      const isAnswered = Boolean(state.answers[q.id]);
      if (isAnswered) answeredCount++;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = String(idx + 1);
      btn.setAttribute("aria-label", `Soal ${idx + 1}${isAnswered ? ", sudah dijawab" : ", belum dijawab"}`);

      if (isCurrent) {
        btn.className =
          "h-10 rounded-lg bg-teal-500 text-slate-950 font-mono font-bold text-sm ring-2 ring-teal-300 transition tabular-nums";
      } else if (isAnswered) {
        btn.className =
          "h-10 rounded-lg bg-teal-500/20 border border-teal-500 text-teal-300 font-mono font-semibold text-sm hover:bg-teal-500/30 transition tabular-nums";
      } else {
        btn.className =
          "h-10 rounded-lg bg-[#0f172a] border border-slate-700 text-slate-300 font-mono font-medium text-sm hover:border-slate-500 transition tabular-nums";
      }

      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        saveState();
        renderExamQuestion();
        renderQuestionNav();
      });

      questionNavGrid.appendChild(btn);
    });

    navProgressLabel.textContent = `${answeredCount}/${total} Terjawab`;
  }

  function updateViolationBadge() {
    const maxV = CONFIG.maxViolations || 5;
    headerViolationCount.textContent = `${state.cheatCount}/${maxV}`;
    securityCheatCounter.textContent = `${state.cheatCount} / ${maxV}`;

    if (state.cheatCount >= 1) {
      headerViolationBox.classList.remove("text-slate-300");
      headerViolationBox.classList.add("text-rose-400");
      headerViolationIcon.classList.remove("text-teal-400");
      headerViolationIcon.classList.add("text-rose-400");
    } else {
      headerViolationBox.classList.remove("text-rose-400");
      headerViolationBox.classList.add("text-slate-300");
      headerViolationIcon.classList.remove("text-rose-400");
      headerViolationIcon.classList.add("text-teal-400");
    }
  }

  // ==================== SECURITY & ANTI-CHEAT ====================
  function lockExamWithOverlay(message, shouldCountViolation = true) {
    if (state.status !== "active") return;

    if (shouldCountViolation) {
      const now = Date.now();
      if (now - lastViolationAt < 500) {
        return;
      }
      lastViolationAt = now;
      state.cheatCount += 1;
      state.violations.push({
        reason: message,
        time: formatTimeShort(new Date()),
      });
      saveState();
      updateViolationBadge();

      if (state.cheatCount >= (CONFIG.maxViolations || 5)) {
        finishExam("Dihentikan Otomatis (Batas Pelanggaran Tercapai)");
        return;
      }
    }

    confirmModal.classList.add("hidden");
    examStage.classList.add("exam-locked");
    securityMessage.textContent = message;
    securityCheatCounter.textContent = `${state.cheatCount} / ${CONFIG.maxViolations || 5}`;
    securityOverlay.classList.remove("hidden");
  }

  function unlockExamOverlay() {
    securityOverlay.classList.add("hidden");
    examStage.classList.remove("exam-locked");
  }

  function handleVisibilityViolation() {
    if (state.status !== "active") return;
    if (document.hidden) {
      lockExamWithOverlay(
        "Terdeteksi berpindah tab atau meminimalkan browser saat ujian berlangsung.",
        true
      );
    }
  }

  function handleWindowBlur() {
    if (state.status !== "active") return;
    if (isTransitioningFullscreen) return;
    if (!securityOverlay.classList.contains("hidden")) return;
    lockExamWithOverlay(
      "Jendela ujian kehilangan fokus (berpindah ke aplikasi atau jendela lain).",
      true
    );
  }

  function handleFullscreenChange() {
    if (state.status !== "active") return;
    if (isTransitioningFullscreen) return;
    if (fullscreenSupported && !getFullscreenElement()) {
      lockExamWithOverlay(
        "Anda keluar dari mode Layar Penuh (Fullscreen). Masuk kembali ke mode Fullscreen untuk melanjutkan soal.",
        true
      );
    }
  }

  function handleWindowResize() {
    if (state.status !== "active") return;
    if (isTransitioningFullscreen) return;
    if (!securityOverlay.classList.contains("hidden")) return;

    const currentW = window.innerWidth;
    const currentH = window.innerHeight;
    const widthRatio = currentW / Math.max(1, baselineWidth);
    const heightRatio = currentH / Math.max(1, baselineHeight);

    const baselineArea = Math.max(1, baselineWidth * baselineHeight);
    const currentArea = currentW * currentH;
    const isOrientationFlip =
      (baselineWidth > baselineHeight) !== (currentW > currentH) &&
      currentArea >= baselineArea * 0.85;

    if (isOrientationFlip) {
      baselineWidth = currentW;
      baselineHeight = currentH;
      return;
    }

    if (widthRatio < 0.8 || heightRatio < 0.8) {
      lockExamWithOverlay(
        "Terdeteksi perubahan ukuran layar > 20% (Split-Screen atau Floating Window). Kembalikan layar ke ukuran penuh.",
        true
      );
    }
  }

  // ==================== FINISH & RESULT ====================
  function finishExam(finishReason) {
    stopTimer();
    securityOverlay.classList.add("hidden");
    confirmModal.classList.add("hidden");
    examStage.classList.remove("exam-locked");
    exitFullscreenSafely();

    const questions = resolveActiveQuestions();
    let correct = 0;
    let wrong = 0;

    questions.forEach((q) => {
      const studentAns = state.answers[q.id];
      const expectedAns = decodeBase64Answer(q.answer);
      if (studentAns && studentAns === expectedAns) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const total = questions.length;
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const now = new Date();
    const finishedAtISO = now.toISOString();
    const finishedAtDisplay = formatTimestamp(now);

    const validationCode = generateValidationCode({
      name: state.student.name,
      grade: state.student.grade,
      subject: state.student.subject,
      score,
      cheatCount: state.cheatCount,
      finishedAtISO,
    });

    state.status = "completed";
    state.examCompleted = true;
    state.result = {
      score,
      correct,
      wrong,
      total,
      cheatCount: state.cheatCount,
      violations: [...state.violations],
      finishedAtISO,
      finishedAtDisplay,
      finishReason,
      validationCode,
    };
    saveState();

    renderResultPage();
  }

  function renderResultPage() {
    if (!state.student || !state.result) return;
    const res = state.result;

    resultFinishReason.textContent = res.finishReason;
    resultName.textContent = state.student.name;
    resultGrade.textContent = state.student.grade;
    resultSubject.textContent = state.student.subject;

    resultScore.textContent = String(res.score);
    resultCorrect.textContent = String(res.correct);
    resultWrong.textContent = String(res.wrong);
    resultTotal.textContent = String(res.total);
    resultTimestamp.textContent = res.finishedAtDisplay;
    resultValidationCode.textContent = res.validationCode;

    // Reset class log kejujuran
    resultIntegrityBox.className = "rounded-xl border p-4 sm:p-5";
    resultIntegrityIcon.innerHTML = "";
    resultViolationList.innerHTML = "";

    if (res.cheatCount === 0) {
      resultIntegrityBox.classList.add("bg-emerald-950/50", "border-emerald-500/50");
      resultIntegrityTitle.className = "text-sm font-bold text-emerald-300 mb-1";
      resultIntegrityTitle.textContent =
        "Jumlah Membuka Tab Baru / Pelanggaran: 0 kali";
      resultIntegrityDesc.className = "text-xs leading-relaxed text-emerald-200/80";
      resultIntegrityDesc.textContent =
        "Bersih · Tidak terdeteksi pelanggaran selama pengerjaan ujian.";
      resultViolationList.classList.add("hidden");

      resultIntegrityIcon.innerHTML = `
        <svg class="w-5 h-5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      `;
    } else {
      resultIntegrityBox.classList.add("bg-rose-950/50", "border-rose-500/60");
      resultIntegrityTitle.className = "text-sm font-bold text-rose-300 mb-1";
      resultIntegrityTitle.textContent = `Jumlah Membuka Tab Baru / Pelanggaran: ${res.cheatCount} kali`;
      resultIntegrityDesc.className = "text-xs leading-relaxed text-rose-200/85";
      resultIntegrityDesc.textContent =
        "Tercatat Pelanggaran · Sistem mendeteksi aktivitas keluar dari ruang ujian.";

      resultIntegrityIcon.innerHTML = `
        <svg class="w-5 h-5 text-rose-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      `;

      if (Array.isArray(res.violations) && res.violations.length > 0) {
        resultViolationList.classList.remove("hidden");
        res.violations.forEach((v, i) => {
          const li = document.createElement("li");
          li.textContent = `${i + 1}. [${v.time}] ${v.reason}`;
          resultViolationList.appendChild(li);
        });
      }
    }

    showView("result");
  }

  function buildWhatsAppReportText() {
    const res = state.result;
    const stu = state.student;
    const integrityStatus =
      res.cheatCount === 0
        ? "0 kali (Bersih)"
        : `${res.cheatCount} kali (Tercatat Pelanggaran)`;

    return [
      "*LAPORAN HASIL UJIAN SMP*",
      `Nama Siswa: ${stu.name}`,
      `Kelas: ${stu.grade}`,
      `Mata Pelajaran: ${stu.subject}`,
      `Nilai Akhir: ${res.score}/100 (Benar: ${res.correct}, Salah: ${res.wrong})`,
      `Pelanggaran / Pindah Tab: ${integrityStatus}`,
      `Status Selesai: ${res.finishReason}`,
      `Waktu Selesai: ${res.finishedAtDisplay}`,
      `Kode Validasi: ${res.validationCode}`,
    ].join("\n");
  }

  async function copyReportToClipboard() {
    if (!state.result) return;
    const text = buildWhatsAppReportText();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    copyReportLabel.textContent = "Laporan Berhasil Disalin!";
    setTimeout(() => {
      copyReportLabel.textContent = "Salin Laporan ke Clipboard (WhatsApp Guru)";
    }, 2500);
  }

  // ==================== EVENT LISTENERS ====================
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    hideLoginError();

    if (state.examCompleted) {
      renderResultPage();
      return;
    }

    const name = inputName.value.trim();
    const grade = inputGrade.value;
    const subject = inputSubject.value;
    const token = inputToken.value.trim();

    if (name.length < 3) {
      showLoginError("Nama Lengkap wajib diisi minimal 3 karakter.");
      inputName.focus();
      return;
    }
    if (!grade) {
      showLoginError("Silakan pilih kelas Anda terlebih dahulu.");
      inputGrade.focus();
      return;
    }
    if (!subject) {
      showLoginError("Silakan pilih mata pelajaran terlebih dahulu.");
      inputSubject.focus();
      return;
    }
    if (!token) {
      showLoginError("Token ujian wajib diisi.");
      inputToken.focus();
      return;
    }
    if (token !== String(CONFIG.validToken)) {
      showLoginError("Token ujian salah! Silakan periksa kembali token dari guru/pengawas.");
      inputToken.focus();
      return;
    }

    startExamSession(name, grade, subject);
  });

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      saveState();
      renderExamQuestion();
      renderQuestionNav();
    }
  });

  btnNext.addEventListener("click", () => {
    if (state.currentIndex < activeQuestions.length - 1) {
      state.currentIndex += 1;
      saveState();
      renderExamQuestion();
      renderQuestionNav();
    }
  });

  function openConfirmDialog() {
    const total = activeQuestions.length;
    const answered = Object.keys(state.answers).length;
    const unanswered = total - answered;

    confirmSummary.textContent =
      unanswered > 0
        ? `Anda telah menjawab ${answered} dari ${total} soal (${unanswered} soal belum dijawab). Setelah dikumpulkan, ujian tidak dapat diubah lagi.`
        : `Semua ${total} soal telah dijawab. Apakah Anda yakin ingin mengumpulkan ujian sekarang?`;

    confirmModal.classList.remove("hidden");
  }

  btnFinishInline.addEventListener("click", openConfirmDialog);
  btnFinishSidebar.addEventListener("click", openConfirmDialog);

  btnConfirmCancel.addEventListener("click", () => {
    confirmModal.classList.add("hidden");
  });

  btnConfirmSubmit.addEventListener("click", () => {
    finishExam("Diselesaikan oleh Peserta");
  });

  btnResumeFullscreen.addEventListener("click", async () => {
    await enterFullscreen();
    unlockExamOverlay();
  });

  btnCopyReport.addEventListener("click", copyReportToClipboard);

  // Teacher Reset Modal
  btnOpenTeacherReset.addEventListener("click", () => {
    inputTeacherPin.value = "";
    teacherPinError.classList.add("hidden");
    teacherPinError.textContent = "";
    teacherPinModal.classList.remove("hidden");
    inputTeacherPin.focus();
  });

  btnPinCancel.addEventListener("click", () => {
    teacherPinModal.classList.add("hidden");
  });

  teacherPinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const enteredPin = inputTeacherPin.value.trim();
    if (enteredPin !== String(CONFIG.teacherPin)) {
      teacherPinError.textContent = "PIN Guru salah. Akses reset ditolak.";
      teacherPinError.classList.remove("hidden");
      inputTeacherPin.focus();
      return;
    }

    clearState();
    teacherPinModal.classList.add("hidden");
    loginForm.reset();
    hideLoginError();
    showView("login");
  });

  // Security Event Listeners
  document.addEventListener("visibilitychange", handleVisibilityViolation);
  window.addEventListener("blur", handleWindowBlur);
  document.addEventListener("fullscreenchange", handleFullscreenChange);
  document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
  window.addEventListener("resize", handleWindowResize);

  // Blokir klik kanan pada seluruh aplikasi ujian
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  // Blokir copy, cut, paste saat ujian aktif
  ["copy", "cut", "paste"].forEach((evtName) => {
    document.addEventListener(evtName, (e) => {
      if (state.status === "active") {
        e.preventDefault();
      }
    });
  });

  // Blokir pintasan DevTools, View Source, PrintScreen, dan Copy-Paste
  document.addEventListener("keydown", (e) => {
    const key = e.key ? e.key.toLowerCase() : "";
    const ctrlOrCmd = e.ctrlKey || e.metaKey;

    if (e.key === "F12") {
      e.preventDefault();
      return;
    }

    if (e.key === "PrintScreen") {
      e.preventDefault();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText("").catch(() => {});
      }
      if (state.status === "active") {
        lockExamWithOverlay("Tombol tangkapan layar (PrintScreen) tidak diizinkan saat ujian.", true);
      }
      return;
    }

    if (ctrlOrCmd && e.shiftKey && ["i", "j", "c"].includes(key)) {
      e.preventDefault();
      return;
    }

    if (ctrlOrCmd && ["u", "s", "p"].includes(key)) {
      e.preventDefault();
      return;
    }

    if (state.status === "active" && ctrlOrCmd && ["c", "v", "x", "a"].includes(key)) {
      e.preventDefault();
    }
  });

  // ==================== INITIALIZATION ====================
  function init() {
    if (state.examCompleted && state.result) {
      renderResultPage();
    } else if (state.status === "active" && state.student) {
      enterExamRoom(true);
    } else {
      showView("login");
    }
  }

  init();
})();
