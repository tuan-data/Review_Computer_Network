(() => {
  const ACTIVE_SUBJECT_KEY = "active_subject_v1";
  const SYNC_CONFIG_KEY = "quiz_cloud_sync_v1";
  // (Tùy chọn) Dán sẵn Firebase Realtime Database URL của bạn vào đây để mọi máy tự nhận:
  const DEFAULT_FIREBASE_URL = "https://review-d7ff6-default-rtdb.asia-southeast1.firebasedatabase.app";
  const LETTERS = ["A", "B", "C", "D"];
  const SUBJECTS = window.SUBJECTS || {};

  const defaultState = {
    mode: "bank",
    practice: {
      chapter: "all",
      group: "all",
      status: "all",
      search: "",
      instantMode: true,
      currentIndex: 0
    },
    answers: {},
    revealed: {}
  };

  let activeSubjectId = loadActiveSubject();
  let state = loadState(activeSubjectId);
  let syncConfig = loadSyncConfig();
  let syncTimer = null;
  let examSession = null;
  let examInterval = null;

  // DOM Elements
  const els = {
    appTitle: document.getElementById("appTitle"),
    appSubtitle: document.getElementById("appSubtitle"),
    subMmt: document.getElementById("subMmt"),
    subOs: document.getElementById("subOs"),
    tabBank: document.getElementById("tabBank"),
    tabExam: document.getElementById("tabExam"),
    bankView: document.getElementById("bankView"),
    examView: document.getElementById("examView"),
    statDone: document.getElementById("statDone"),
    statPercent: document.getElementById("statPercent"),
    progressFill: document.getElementById("progressFill"),
    statAccuracy: document.getElementById("statAccuracy"),
    statScoreDetail: document.getElementById("statScoreDetail"),
    chapterMiniBars: document.getElementById("chapterMiniBars"),
    filterChapter: document.getElementById("filterChapter"),
    filterGroup: document.getElementById("filterGroup"),
    filterStatus: document.getElementById("filterStatus"),
    filterSearch: document.getElementById("filterSearch"),
    toggleInstantMode: document.getElementById("toggleInstantMode"),
    btnExportCsv: document.getElementById("btnExportCsv"),
    btnResetProgress: document.getElementById("btnResetProgress"),
    syncDbUrl: document.getElementById("syncDbUrl"),
    syncKeyInput: document.getElementById("syncKeyInput"),
    btnSyncConnect: document.getElementById("btnSyncConnect"),
    btnSyncNow: document.getElementById("btnSyncNow"),
    syncStatus: document.getElementById("syncStatus"),
    questionCard: document.getElementById("questionCard"),
    emptyState: document.getElementById("emptyState"),
    btnClearFilters: document.getElementById("btnClearFilters"),
    qNumberBadge: document.getElementById("qNumberBadge"),
    qChapterBadge: document.getElementById("qChapterBadge"),
    qGroupBadge: document.getElementById("qGroupBadge"),
    qText: document.getElementById("qText"),
    optionsList: document.getElementById("optionsList"),
    explanationBox: document.getElementById("explanationBox"),
    explanationTitle: document.getElementById("explanationTitle"),
    explanationBody: document.getElementById("explanationBody"),
    btnPrev: document.getElementById("btnPrev"),
    btnNext: document.getElementById("btnNext"),
    btnReveal: document.getElementById("btnReveal"),
    navCount: document.getElementById("navCount"),
    navigatorGrid: document.getElementById("navigatorGrid"),
    examScope: document.getElementById("examScope"),
    examCount: document.getElementById("examCount"),
    examMinutes: document.getElementById("examMinutes"),
    btnStartExam: document.getElementById("btnStartExam"),
    examSetupCard: document.getElementById("examSetupCard"),
    examActive: document.getElementById("examActive"),
    examProgressText: document.getElementById("examProgressText"),
    examTimer: document.getElementById("examTimer"),
    btnSubmitExam: document.getElementById("btnSubmitExam"),
    examQuestionsContainer: document.getElementById("examQuestionsContainer"),
    examResultCard: document.getElementById("examResultCard"),
    examResultSummary: document.getElementById("examResultSummary"),
    examScoreBadge: document.getElementById("examScoreBadge"),
    btnFilterWrongExam: document.getElementById("btnFilterWrongExam"),
    btnNewExam: document.getElementById("btnNewExam"),
    examReviewList: document.getElementById("examReviewList")
  };

  function getActiveSubject() {
    return SUBJECTS[activeSubjectId] || SUBJECTS.mmt || { metadata: { chapters: [], groups: [] }, questions: [] };
  }

  function getQuestions() {
    return getActiveSubject().questions || [];
  }

  function getMeta() {
    return getActiveSubject().metadata || { chapters: [], groups: [] };
  }

  function getStorageKey(subjectId) {
    return subjectId === "os" ? "os_quiz_state_v1" : "mmt_quiz_state_v1";
  }

  function loadActiveSubject() {
    try {
      const saved = localStorage.getItem(ACTIVE_SUBJECT_KEY);
      if (saved && SUBJECTS[saved]) return saved;
    } catch {
      // Ignore
    }
    return "mmt";
  }

  function loadState(subjectId) {
    try {
      const raw = localStorage.getItem(getStorageKey(subjectId));
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        mode: parsed.mode === "exam" ? "exam" : "bank",
        practice: { ...defaultState.practice, ...(parsed.practice || {}) },
        answers: parsed.answers || {},
        revealed: parsed.revealed || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState(skipCloudSync = false) {
    try {
      localStorage.setItem(ACTIVE_SUBJECT_KEY, activeSubjectId);
      localStorage.setItem(getStorageKey(activeSubjectId), JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    if (!skipCloudSync) {
      scheduleCloudPush();
    }
  }

  function loadSyncConfig() {
    try {
      const raw = localStorage.getItem(SYNC_CONFIG_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        dbUrl: (parsed.dbUrl || DEFAULT_FIREBASE_URL || "").trim().replace(/\/+$/, ""),
        syncKey: (parsed.syncKey || "").trim()
      };
    } catch {
      return { dbUrl: DEFAULT_FIREBASE_URL, syncKey: "" };
    }
  }

  function saveSyncConfig() {
    try {
      localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(syncConfig));
    } catch {
      // Ignore
    }
  }

  function setSyncStatus(text, type = "") {
    if (!els.syncStatus) return;
    els.syncStatus.textContent = text;
    els.syncStatus.classList.remove("ok", "err");
    if (type) els.syncStatus.classList.add(type);
  }

  function getCloudEndpoint() {
    if (!syncConfig.dbUrl || !syncConfig.syncKey) return null;
    const safeKey = syncConfig.syncKey.replace(/[^a-zA-Z0-9_-]/g, "_");
    return `${syncConfig.dbUrl}/quiz_sync/${safeKey}.json`;
  }

  async function pushToCloud() {
    const endpoint = getCloudEndpoint();
    if (!endpoint) return;
    setSyncStatus("Đang lưu lên đám mây...");
    try {
      const payload = {
        updatedAt: Date.now(),
        activeSubject: activeSubjectId,
        subjects: {
          mmt: loadState("mmt"),
          os: loadState("os")
        }
      };
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const now = new Date().toLocaleTimeString("vi-VN", { hour12: false });
      setSyncStatus(`Đã đồng bộ lúc ${now}`, "ok");
    } catch {
      setSyncStatus("Lỗi đồng bộ (vẫn lưu cục bộ)", "err");
    }
  }

  function scheduleCloudPush() {
    if (!getCloudEndpoint()) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pushToCloud();
    }, 450);
  }

  async function pullFromCloud(pushIfEmpty = false) {
    const endpoint = getCloudEndpoint();
    if (!endpoint) return;
    setSyncStatus("Đang tải tiến độ...");
    try {
      const res = await fetch(endpoint);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && data.subjects) {
        if (data.subjects.mmt) {
          localStorage.setItem(getStorageKey("mmt"), JSON.stringify(data.subjects.mmt));
        }
        if (data.subjects.os) {
          localStorage.setItem(getStorageKey("os"), JSON.stringify(data.subjects.os));
        }
        state = loadState(activeSubjectId);
        saveState(true);
        applySubjectUI();
        switchMode(state.mode);
        renderPractice();
        const now = new Date().toLocaleTimeString("vi-VN", { hour12: false });
        setSyncStatus(`Đã tải & đồng bộ (${now})`, "ok");
      } else if (pushIfEmpty) {
        await pushToCloud();
      } else {
        setSyncStatus("Kết nối thành công (chưa có dữ liệu)", "ok");
      }
      els.btnSyncNow.classList.remove("hidden");
    } catch {
      setSyncStatus("Không kết nối được Firebase", "err");
    }
  }

  function getGroupName(id) {
    const gr = getMeta().groups.find((g) => g.id === id);
    return gr ? gr.name : `Nhóm ${id}`;
  }

  function populateDropdowns() {
    const meta = getMeta();
    const total = getQuestions().length;

    els.filterChapter.innerHTML = `<option value="all">Tất cả ${meta.chapters.length} chương (${total} câu)</option>`;
    els.examScope.innerHTML = `<option value="all">Tổng hợp cả ${meta.chapters.length} chương</option>`;
    els.filterGroup.innerHTML = `<option value="all">Tất cả ${meta.groups.length} nhóm</option>`;

    meta.chapters.forEach((ch) => {
      const opt1 = document.createElement("option");
      opt1.value = String(ch.id);
      opt1.textContent = `${ch.name} (Câu ${ch.range})`;
      els.filterChapter.appendChild(opt1);

      const opt2 = document.createElement("option");
      opt2.value = String(ch.id);
      opt2.textContent = ch.name;
      els.examScope.appendChild(opt2);
    });

    meta.groups.forEach((gr) => {
      const opt = document.createElement("option");
      opt.value = String(gr.id);
      opt.textContent = gr.name;
      els.filterGroup.appendChild(opt);
    });

    els.filterChapter.value = state.practice.chapter;
    els.filterGroup.value = state.practice.group;
    els.filterStatus.value = state.practice.status;
    els.filterSearch.value = state.practice.search;
    els.toggleInstantMode.checked = Boolean(state.practice.instantMode);
  }

  function applySubjectUI() {
    const meta = getMeta();
    document.title = meta.title || "Ngân hàng câu hỏi trắc nghiệm";
    els.appTitle.textContent = meta.title || "";
    els.appSubtitle.textContent = meta.subtitle || "";
    els.subMmt.classList.toggle("active", activeSubjectId === "mmt");
    els.subOs.classList.toggle("active", activeSubjectId === "os");
    populateDropdowns();
  }

  function switchSubject(subjectId) {
    if (!SUBJECTS[subjectId] || subjectId === activeSubjectId) return;
    if (examInterval) {
      clearInterval(examInterval);
      examInterval = null;
    }
    examSession = null;
    els.examActive.classList.add("hidden");
    els.examResultCard.classList.add("hidden");
    els.examSetupCard.classList.remove("hidden");

    activeSubjectId = subjectId;
    state = loadState(activeSubjectId);
    saveState();
    applySubjectUI();
    switchMode(state.mode);
    renderPractice();
  }

  function getFilteredQuestions() {
    const QUESTIONS = getQuestions();
    const { chapter, group, status, search } = state.practice;
    const query = search.trim().toLowerCase();

    return QUESTIONS.filter((q) => {
      if (chapter !== "all" && String(q.chapter) !== chapter) return false;
      if (group !== "all" && String(q.group) !== group) return false;

      const userAns = state.answers[String(q.id)];
      const hasAns = userAns !== undefined;
      if (status === "unanswered" && hasAns) return false;
      if (status === "answered" && !hasAns) return false;
      if (status === "correct" && (!hasAns || userAns !== q.answer)) return false;
      if (status === "wrong" && (!hasAns || userAns === q.answer)) return false;

      if (query) {
        const matchId = String(q.id) === query;
        const matchText = q.question.toLowerCase().includes(query) ||
          q.options.some((o) => o.toLowerCase().includes(query));
        if (!matchId && !matchText) return false;
      }
      return true;
    });
  }

  function updateSummaryStats() {
    const QUESTIONS = getQuestions();
    const META = getMeta();
    const total = QUESTIONS.length;
    let done = 0;
    let correct = 0;
    let wrong = 0;

    QUESTIONS.forEach((q) => {
      const ans = state.answers[String(q.id)];
      if (ans !== undefined) {
        done++;
        if (ans === q.answer) correct++;
        else wrong++;
      }
    });

    const pct = total ? Math.round((done / total) * 100) : 0;
    const acc = done ? Math.round((correct / done) * 100) : 0;

    els.statDone.textContent = `${done} / ${total}`;
    els.statPercent.textContent = `${pct}% hoàn thành`;
    els.progressFill.style.width = `${pct}%`;
    els.statAccuracy.textContent = `${acc}%`;
    els.statScoreDetail.textContent = `Đúng ${correct} · Sai ${wrong}`;

    els.chapterMiniBars.innerHTML = "";
    META.chapters.forEach((ch) => {
      const chQs = QUESTIONS.filter((q) => q.chapter === ch.id);
      const chCorrect = chQs.filter((q) => state.answers[String(q.id)] === q.answer).length;
      const chip = document.createElement("span");
      chip.className = "mini-chap";
      chip.textContent = `Ch.${ch.id}: ${chCorrect}/${chQs.length}`;
      els.chapterMiniBars.appendChild(chip);
    });
  }

  function renderPractice() {
    const QUESTIONS = getQuestions();
    updateSummaryStats();
    const list = getFilteredQuestions();
    els.navCount.textContent = `${list.length} câu`;

    if (list.length === 0) {
      els.questionCard.classList.add("hidden");
      els.emptyState.classList.remove("hidden");
      els.navigatorGrid.innerHTML = "";
      return;
    }

    els.questionCard.classList.remove("hidden");
    els.emptyState.classList.add("hidden");

    if (state.practice.currentIndex >= list.length || state.practice.currentIndex < 0) {
      state.practice.currentIndex = 0;
    }

    const q = list[state.practice.currentIndex];
    const qKey = String(q.id);
    const selected = state.answers[qKey];
    const isRevealed = Boolean(state.revealed[qKey]) || (state.practice.instantMode && selected !== undefined);

    els.qNumberBadge.textContent = `Câu ${q.id} / ${QUESTIONS.length}`;
    els.qChapterBadge.textContent = `Chương ${q.chapter}`;
    els.qGroupBadge.textContent = getGroupName(q.group);
    els.qText.textContent = q.question;

    els.optionsList.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";

      if (isRevealed) {
        if (idx === q.answer) btn.classList.add("correct");
        else if (idx === selected) btn.classList.add("wrong");
      } else if (idx === selected) {
        btn.classList.add("selected");
      }

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = LETTERS[idx];

      const textSpan = document.createElement("span");
      textSpan.textContent = optText;

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.addEventListener("click", () => selectPracticeOption(q, idx));
      els.optionsList.appendChild(btn);
    });

    if (isRevealed) {
      const isRight = selected === q.answer;
      els.explanationBox.classList.remove("hidden", "is-correct", "is-wrong");
      if (selected !== undefined) {
        els.explanationBox.classList.add(isRight ? "is-correct" : "is-wrong");
        els.explanationTitle.textContent = isRight
          ? `Chính xác! Đáp án đúng: ${LETTERS[q.answer]}`
          : `Chưa chính xác. Đáp án đúng là ${LETTERS[q.answer]}`;
      } else {
        els.explanationTitle.textContent = `Đáp án đúng: ${LETTERS[q.answer]}`;
      }
      els.explanationBody.textContent = q.explanation;
      els.btnReveal.classList.add("hidden");
    } else {
      els.explanationBox.classList.add("hidden");
      els.btnReveal.classList.toggle("hidden", state.practice.instantMode);
    }

    els.btnPrev.disabled = state.practice.currentIndex === 0;
    els.btnNext.disabled = state.practice.currentIndex === list.length - 1;

    renderNavigator(list);
  }

  function renderNavigator(list) {
    els.navigatorGrid.innerHTML = "";
    list.forEach((q, idx) => {
      const qKey = String(q.id);
      const ans = state.answers[qKey];
      const isRev = Boolean(state.revealed[qKey]) || (state.practice.instantMode && ans !== undefined);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nav-item";
      btn.textContent = String(q.id);

      if (idx === state.practice.currentIndex) btn.classList.add("current");
      if (ans !== undefined) {
        if (isRev) {
          btn.classList.add(ans === q.answer ? "correct" : "wrong");
        } else {
          btn.classList.add("answered-unrevealed");
        }
      }

      btn.addEventListener("click", () => {
        state.practice.currentIndex = idx;
        saveState();
        renderPractice();
      });
      els.navigatorGrid.appendChild(btn);
    });
  }

  function selectPracticeOption(q, idx) {
    const qKey = String(q.id);
    state.answers[qKey] = idx;
    if (state.practice.instantMode) {
      state.revealed[qKey] = true;
    }
    saveState();
    renderPractice();
  }

  function switchMode(mode) {
    state.mode = mode;
    saveState();
    els.tabBank.classList.toggle("active", mode === "bank");
    els.tabExam.classList.toggle("active", mode === "exam");
    els.bankView.classList.toggle("hidden", mode !== "bank");
    els.examView.classList.toggle("hidden", mode !== "exam");
  }

  function exportCsv() {
    const QUESTIONS = getQuestions();
    const meta = getMeta();
    const header = ["ID", "Chương", "Nhóm", "Câu hỏi", "Đáp án đã chọn", "Đáp án đúng", "Kết quả"];
    const rows = [header];

    QUESTIONS.forEach((q) => {
      const ans = state.answers[String(q.id)];
      const chosen = ans !== undefined ? LETTERS[ans] : "";
      const right = LETTERS[q.answer];
      const result = ans === undefined ? "Chưa làm" : (ans === q.answer ? "Đúng" : "Sai");
      rows.push([
        String(q.id),
        `Chương ${q.chapter}`,
        getGroupName(q.group),
        q.question,
        chosen,
        right,
        result
      ]);
    });

    const csvContent = "\uFEFF" + rows.map((r) =>
      r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = meta.csvFilename || "ket-qua-trac-nghiem.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // ==================== EXAM MODE ====================
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startExam() {
    const QUESTIONS = getQuestions();
    const scope = els.examScope.value;
    const count = parseInt(els.examCount.value, 10);
    const minutes = parseInt(els.examMinutes.value, 10);

    const pool = scope === "all"
      ? QUESTIONS
      : QUESTIONS.filter((q) => String(q.chapter) === scope);

    const selectedQuestions = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    examSession = {
      questions: selectedQuestions,
      answers: {},
      remainingSeconds: minutes * 60,
      submitted: false,
      filterWrongOnly: false
    };

    els.examSetupCard.classList.add("hidden");
    els.examResultCard.classList.add("hidden");
    els.examActive.classList.remove("hidden");
    els.btnFilterWrongExam.textContent = "Chỉ xem câu sai";

    renderActiveExam();
    startExamTimer();
  }

  function startExamTimer() {
    if (examInterval) clearInterval(examInterval);
    updateTimerDisplay();
    examInterval = setInterval(() => {
      if (!examSession || examSession.submitted) return;
      examSession.remainingSeconds--;
      updateTimerDisplay();
      if (examSession.remainingSeconds <= 0) {
        submitExam();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const secs = Math.max(0, examSession.remainingSeconds);
    const m = String(Math.floor(secs / 60)).padStart(2, "0");
    const s = String(secs % 60).padStart(2, "0");
    els.examTimer.textContent = `${m}:${s}`;
  }

  function renderActiveExam() {
    const answeredCount = Object.keys(examSession.answers).length;
    els.examProgressText.textContent = `Đã trả lời: ${answeredCount} / ${examSession.questions.length}`;
    els.examQuestionsContainer.innerHTML = "";

    examSession.questions.forEach((q, idx) => {
      const card = document.createElement("div");
      card.className = "question-card";

      const meta = document.createElement("div");
      meta.className = "q-meta";
      meta.innerHTML = `
        <span class="q-badge q-badge-id">Câu ${idx + 1} / ${examSession.questions.length}</span>
        <span class="q-badge q-badge-chapter">Chương ${q.chapter} (ID #${q.id})</span>
      `;

      const text = document.createElement("h3");
      text.className = "q-text";
      text.textContent = q.question;

      const opts = document.createElement("div");
      opts.className = "options-list";

      q.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (examSession.answers[q.id] === optIdx) btn.classList.add("selected");
        btn.innerHTML = `<span class="option-letter">${LETTERS[optIdx]}</span><span></span>`;
        btn.lastElementChild.textContent = optText;
        btn.addEventListener("click", () => {
          examSession.answers[q.id] = optIdx;
          renderActiveExam();
        });
        opts.appendChild(btn);
      });

      card.appendChild(meta);
      card.appendChild(text);
      card.appendChild(opts);
      els.examQuestionsContainer.appendChild(card);
    });
  }

  function submitExam() {
    if (!examSession || examSession.submitted) return;
    examSession.submitted = true;
    if (examInterval) clearInterval(examInterval);

    let correct = 0;
    examSession.questions.forEach((q) => {
      if (examSession.answers[q.id] === q.answer) correct++;
    });

    const total = examSession.questions.length;
    const score10 = total ? ((correct / total) * 10).toFixed(2) : "0.00";
    els.examScoreBadge.textContent = `${score10} / 10`;
    els.examResultSummary.textContent = `Đúng ${correct} / ${total} câu (${Math.round((correct / total) * 100)}%)`;

    els.examActive.classList.add("hidden");
    els.examResultCard.classList.remove("hidden");
    renderExamReview();
  }

  function renderExamReview() {
    els.examReviewList.innerHTML = "";
    const items = examSession.filterWrongOnly
      ? examSession.questions.filter((q) => examSession.answers[q.id] !== q.answer)
      : examSession.questions;

    if (items.length === 0) {
      els.examReviewList.innerHTML = `<div class="empty-state"><p>Không có câu sai nào!</p></div>`;
      return;
    }

    items.forEach((q) => {
      const userAns = examSession.answers[q.id];
      const isRight = userAns === q.answer;
      const card = document.createElement("div");
      card.className = "question-card";

      const meta = document.createElement("div");
      meta.className = "q-meta";
      meta.innerHTML = `
        <span class="q-badge q-badge-id">ID #${q.id}</span>
        <span class="q-badge q-badge-chapter">Chương ${q.chapter}</span>
        <span class="q-badge">${isRight ? "Đúng" : "Sai"}</span>
      `;

      const text = document.createElement("h3");
      text.className = "q-text";
      text.textContent = q.question;

      const opts = document.createElement("div");
      opts.className = "options-list";
      q.options.forEach((optText, optIdx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.disabled = true;
        if (optIdx === q.answer) btn.classList.add("correct");
        else if (optIdx === userAns) btn.classList.add("wrong");
        btn.innerHTML = `<span class="option-letter">${LETTERS[optIdx]}</span><span></span>`;
        btn.lastElementChild.textContent = optText;
        opts.appendChild(btn);
      });

      const exp = document.createElement("div");
      exp.className = `explanation-box ${isRight ? "is-correct" : "is-wrong"}`;
      exp.innerHTML = `<div class="explanation-title">Đáp án đúng: ${LETTERS[q.answer]}</div><p class="explanation-body"></p>`;
      exp.querySelector(".explanation-body").textContent = q.explanation;

      card.appendChild(meta);
      card.appendChild(text);
      card.appendChild(opts);
      card.appendChild(exp);
      els.examReviewList.appendChild(card);
    });
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    els.subMmt.addEventListener("click", () => switchSubject("mmt"));
    els.subOs.addEventListener("click", () => switchSubject("os"));

    els.tabBank.addEventListener("click", () => switchMode("bank"));
    els.tabExam.addEventListener("click", () => switchMode("exam"));

    els.filterChapter.addEventListener("change", (e) => {
      state.practice.chapter = e.target.value;
      state.practice.currentIndex = 0;
      saveState();
      renderPractice();
    });

    els.filterGroup.addEventListener("change", (e) => {
      state.practice.group = e.target.value;
      state.practice.currentIndex = 0;
      saveState();
      renderPractice();
    });

    els.filterStatus.addEventListener("change", (e) => {
      state.practice.status = e.target.value;
      state.practice.currentIndex = 0;
      saveState();
      renderPractice();
    });

    els.filterSearch.addEventListener("input", (e) => {
      state.practice.search = e.target.value;
      state.practice.currentIndex = 0;
      saveState();
      renderPractice();
    });

    els.toggleInstantMode.addEventListener("change", (e) => {
      state.practice.instantMode = e.target.checked;
      saveState();
      renderPractice();
    });

    els.btnClearFilters.addEventListener("click", () => {
      state.practice.chapter = "all";
      state.practice.group = "all";
      state.practice.status = "all";
      state.practice.search = "";
      state.practice.currentIndex = 0;
      els.filterChapter.value = "all";
      els.filterGroup.value = "all";
      els.filterStatus.value = "all";
      els.filterSearch.value = "";
      saveState();
      renderPractice();
    });

    els.btnPrev.addEventListener("click", () => {
      if (state.practice.currentIndex > 0) {
        state.practice.currentIndex--;
        saveState();
        renderPractice();
      }
    });

    els.btnNext.addEventListener("click", () => {
      const list = getFilteredQuestions();
      if (state.practice.currentIndex < list.length - 1) {
        state.practice.currentIndex++;
        saveState();
        renderPractice();
      }
    });

    els.btnReveal.addEventListener("click", () => {
      const list = getFilteredQuestions();
      const q = list[state.practice.currentIndex];
      if (!q) return;
      state.revealed[String(q.id)] = true;
      saveState();
      renderPractice();
    });

    els.btnSyncConnect.addEventListener("click", () => {
      const url = els.syncDbUrl.value.trim().replace(/\/+$/, "");
      const key = els.syncKeyInput.value.trim();
      if (!url || !url.startsWith("https://")) {
        alert("Vui lòng nhập đúng URL Firebase Realtime Database (bắt đầu bằng https://...)");
        return;
      }
      if (!key) {
        alert("Vui lòng nhập Mã đồng bộ (ví dụ tên hoặc mã riêng của bạn).");
        return;
      }
      syncConfig = { dbUrl: url, syncKey: key };
      saveSyncConfig();
      pullFromCloud(true);
    });

    els.btnSyncNow.addEventListener("click", () => {
      pushToCloud();
    });

    els.btnExportCsv.addEventListener("click", exportCsv);

    els.btnResetProgress.addEventListener("click", () => {
      const name = getMeta().shortName || "môn học này";
      if (!confirm(`Bạn có chắc chắn muốn xóa toàn bộ tiến độ làm bài môn ${name} không?`)) return;
      state.answers = {};
      state.revealed = {};
      state.practice.currentIndex = 0;
      saveState();
      renderPractice();
    });

    els.btnStartExam.addEventListener("click", startExam);
    els.btnSubmitExam.addEventListener("click", submitExam);
    els.btnFilterWrongExam.addEventListener("click", () => {
      if (!examSession) return;
      examSession.filterWrongOnly = !examSession.filterWrongOnly;
      els.btnFilterWrongExam.textContent = examSession.filterWrongOnly ? "Xem tất cả câu" : "Chỉ xem câu sai";
      renderExamReview();
    });
    els.btnNewExam.addEventListener("click", () => {
      els.examResultCard.classList.add("hidden");
      els.examSetupCard.classList.remove("hidden");
    });

    document.addEventListener("keydown", (e) => {
      if (state.mode !== "bank") return;
      if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;

      const list = getFilteredQuestions();
      const q = list[state.practice.currentIndex];
      if (!q) return;

      const key = e.key.toLowerCase();
      if (key === "arrowleft" && state.practice.currentIndex > 0) {
        state.practice.currentIndex--;
        saveState();
        renderPractice();
      } else if (key === "arrowright" && state.practice.currentIndex < list.length - 1) {
        state.practice.currentIndex++;
        saveState();
        renderPractice();
      } else if (["1", "2", "3", "4"].includes(key)) {
        selectPracticeOption(q, parseInt(key, 10) - 1);
      } else if (["a", "b", "c", "d"].includes(key)) {
        selectPracticeOption(q, LETTERS.indexOf(key.toUpperCase()));
      }
    });
  }

  // Init
  applySubjectUI();
  bindEvents();
  switchMode(state.mode);
  renderPractice();
  if (els.syncDbUrl) els.syncDbUrl.value = syncConfig.dbUrl;
  if (els.syncKeyInput) els.syncKeyInput.value = syncConfig.syncKey;
  if (getCloudEndpoint()) {
    els.btnSyncNow.classList.remove("hidden");
    pullFromCloud(false);
  }
  // Register Service Worker for offline support on GitHub Pages
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
