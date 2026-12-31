(function () {
  const DATA = window.CASE_02;
  const STORAGE_KEY = "qingjiang_archive_case02_v1";

  const WINDOW_META = {
    "win-search": { label: "🔍 硬盘检索器" },
    "win-bbs": { label: "🌐 清江热线BBS" },
    "win-files": { label: "📁 已恢复档案" },
    "win-decrypt": { label: "🔐 加密文件库" },
    "win-notebook": { label: "📝 侦探笔记本" },
    "win-deduction": { label: "⚖️ 结案推理板" }
  };

  // 默认状态
  function createInitialState() {
    const starterIds = DATA.documents.filter(d => d.starter).map(d => d.id);
    return {
      discoveredIds: starterIds,
      unlockedEncIds: [],
      revealedFolded: false,
      currentThreadId: "thread_main",
      currentFileId: "doc_readme",
      pinnedClues: [],
      freeNotes: "",
      answers: {},
      lockedGroups: [],
      searchCount: 0,
      wrongChecks: 0
    };
  }

  let state = loadState();
  let topZ = 100;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      return Object.assign(createInitialState(), JSON.parse(raw));
    } catch {
      return createInitialState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    updateTopIndicators();
  }

  function showToast(msg) {
    const toast = document.getElementById("toast");
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  function updateTopIndicators() {
    document.getElementById("progress-indicator").textContent =
      `已发掘档案：${state.discoveredIds.length} / ${DATA.documents.length}`;
    document.getElementById("locked-groups-indicator").textContent =
      `推理锁定：${state.lockedGroups.length} / ${DATA.deductionGroups.length} 组`;
  }

  // ==================== 窗口管理器 ====================
  function openWindow(winId) {
    const win = document.getElementById(winId);
    if (!win) return;
    win.classList.add("open");
    bringToFront(winId);
    renderTaskbar();
  }

  function closeWindow(winId) {
    const win = document.getElementById(winId);
    if (!win) return;
    win.classList.remove("open");
    renderTaskbar();
  }

  function bringToFront(winId) {
    const win = document.getElementById(winId);
    if (!win) return;
    topZ += 1;
    win.style.zIndex = topZ;
    document.querySelectorAll(".task-item").forEach(el => {
      el.classList.toggle("active", el.dataset.win === winId);
    });
  }

  function renderTaskbar() {
    const bar = document.getElementById("taskbar-items");
    bar.innerHTML = "";
    Object.keys(WINDOW_META).forEach(winId => {
      const win = document.getElementById(winId);
      if (win && win.classList.contains("open")) {
        const btn = document.createElement("button");
        btn.className = "task-item";
        btn.dataset.win = winId;
        btn.textContent = WINDOW_META[winId].label;
        btn.onclick = () => bringToFront(winId);
        bar.appendChild(btn);
      }
    });
  }

  function initDragging() {
    let activeWin = null;
    let offsetX = 0;
    let offsetY = 0;

    document.querySelectorAll(".xp-titlebar").forEach(bar => {
      bar.addEventListener("mousedown", e => {
        if (e.target.closest(".win-btn")) return;
        const winId = bar.dataset.drag;
        activeWin = document.getElementById(winId);
        bringToFront(winId);
        const rect = activeWin.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
      });
    });

    document.addEventListener("mousemove", e => {
      if (!activeWin) return;
      const x = Math.max(0, Math.min(window.innerWidth - 120, e.clientX - offsetX));
      const y = Math.max(30, Math.min(window.innerHeight - 70, e.clientY - offsetY));
      activeWin.style.left = `${x}px`;
      activeWin.style.top = `${y}px`;
    });

    document.addEventListener("mouseup", () => {
      activeWin = null;
    });

    document.querySelectorAll(".xp-window").forEach(win => {
      win.addEventListener("mousedown", () => bringToFront(win.id));
    });
  }

  // ==================== 1. 硬盘深度检索器 ====================
  function discoverDoc(docId) {
    if (!state.discoveredIds.includes(docId)) {
      state.discoveredIds.push(docId);
      saveState();
      renderFilesSidebar();
      renderBbsSelector();
      return true;
    }
    return false;
  }

  function runSearch(rawQuery) {
    const q = (rawQuery || "").trim().toLowerCase();
    const statusEl = document.getElementById("search-status");
    const resultsEl = document.getElementById("search-results");
    resultsEl.innerHTML = "";

    if (!q) {
      statusEl.textContent = "请输入至少一个关键词（如人名、网名、门牌号、IP地址）。";
      return;
    }

    state.searchCount += 1;
    saveState();

    // 搜索所有非加密锁定的文档
    const matches = DATA.documents.filter(doc => {
      if (doc.lockedBy && !state.unlockedEncIds.includes(doc.lockedBy)) return false;
      const kwMatch = (doc.keywords || []).some(k => k.toLowerCase().includes(q) || q.includes(k.toLowerCase()));
      const titleMatch = doc.title.toLowerCase().includes(q);
      const summaryMatch = (doc.summary || "").toLowerCase().includes(q);
      const contentMatch = (doc.content || "").toLowerCase().includes(q);
      return kwMatch || titleMatch || summaryMatch || contentMatch;
    });

    if (matches.length === 0) {
      statusEl.textContent = `未检索到包含 “${rawQuery}” 的扇区记录。提示：试试换一个更精准的人名、IP、网名或地点词。`;
      return;
    }

    let newlyFound = 0;
    matches.forEach(doc => {
      const isNew = discoverDoc(doc.id);
      if (isNew) newlyFound += 1;

      const card = document.createElement("div");
      card.className = "result-card" + (isNew ? " new-found" : "");
      card.innerHTML = `
        <div>
          <div class="result-title">${escapeHtml(doc.title)}${isNew ? '<span class="tag-new">新恢复</span>' : ""}</div>
          <div class="result-summary">${escapeHtml(doc.summary || "")}</div>
        </div>
        <button class="xp-btn small">打开档案</button>
      `;
      card.querySelector("button").onclick = () => openDoc(doc.id);
      resultsEl.appendChild(card);
    });

    statusEl.textContent = `检索 “${rawQuery}” 完成：命中 ${matches.length} 份档案` +
      (newlyFound > 0 ? `（成功恢复 ${newlyFound} 份隐藏扇区档案！）` : "。");

    if (newlyFound > 0) {
      showToast(`🔍 成功恢复 ${newlyFound} 份隐藏档案！`);
    }
  }

  function openDoc(docId) {
    const doc = DATA.documents.find(d => d.id === docId);
    if (!doc) return;
    discoverDoc(docId);

    if (doc.type === "bbs" && doc.threadId) {
      state.currentThreadId = doc.threadId;
      saveState();
      renderBbsSelector();
      renderBbsThread(doc.threadId);
      openWindow("win-bbs");
    } else {
      state.currentFileId = doc.id;
      saveState();
      renderFilesSidebar();
      renderFileViewer(doc.id);
      openWindow("win-files");
    }
  }

  // ==================== 2. 复古 BBS 论坛 ====================
  function renderBbsSelector() {
    const sel = document.getElementById("bbs-thread-select");
    const discoveredBbs = DATA.documents.filter(
      d => d.type === "bbs" && state.discoveredIds.includes(d.id)
    );
    sel.innerHTML = "";
    discoveredBbs.forEach(d => {
      const opt = document.createElement("option");
      opt.value = d.threadId;
      opt.textContent = d.title.replace("【论坛主帖】", "").replace("【论坛旧帖】", "").replace("【论坛热帖】", "");
      if (d.threadId === state.currentThreadId) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  function renderBbsThread(threadId) {
    const thread = DATA.bbsThreads[threadId];
    if (!thread) return;
    document.getElementById("bbs-url").value = `http://bbs.qingjiang.net/${threadId}.html`;
    const container = document.getElementById("bbs-content");
    container.innerHTML = "";

    const header = document.createElement("div");
    header.className = "bbs-header";
    header.innerHTML = `
      <div class="bbs-board">清江热线 BBS &gt; ${escapeHtml(thread.board)}</div>
      <div class="bbs-title">${escapeHtml(thread.title)}</div>
      <div class="bbs-meta">点击：${thread.views} | 回复：${thread.repliesCount} | 提示：点击任意红色 IP 地址可直接检索该 IP！</div>
    `;
    container.appendChild(header);

    thread.posts.forEach(post => {
      const div = document.createElement("div");
      div.className = "bbs-post" + (post.highlightSuspicious ? " suspicious" : "");

      const isFolded = post.folded && !state.revealedFolded;
      const bodyHtml = isFolded
        ? `<div class="bbs-folded-box">
             <div>${escapeHtml(post.foldReason)}</div>
             <button class="xp-btn small" style="margin-top:8px;" data-unfold="1">从本地硬盘缓存恢复被折叠原文</button>
           </div>`
        : `<div class="bbs-post-text">${escapeHtml(post.content)}</div>`;

      div.innerHTML = `
        <div class="bbs-author-col">
          <div class="bbs-author-name">${escapeHtml(post.author)}</div>
          <div class="bbs-author-level">${escapeHtml(post.level)}</div>
          <div class="bbs-ip" title="点击检索此IP" data-search-ip="${escapeHtml(post.ip)}">IP: ${escapeHtml(post.ip)}</div>
        </div>
        <div class="bbs-content-col">
          <div>
            <div class="bbs-post-top">
              <span>发表于 ${escapeHtml(post.time)}</span>
              <span>#${post.floor}楼</span>
            </div>
            ${bodyHtml}
          </div>
          ${!isFolded ? `<div class="bbs-post-actions"><button class="xp-btn small" data-pin="1">📌 记入笔记</button></div>` : ""}
        </div>
      `;

      const ipEl = div.querySelector("[data-search-ip]");
      if (ipEl) {
        ipEl.onclick = () => {
          document.getElementById("search-input").value = post.ip;
          openWindow("win-search");
          runSearch(post.ip);
        };
      }

      const unfoldBtn = div.querySelector("[data-unfold]");
      if (unfoldBtn) {
        unfoldBtn.onclick = () => {
          state.revealedFolded = true;
          saveState();
          showToast("⚠️ 已从硬盘缓存恢复 34 楼被封禁原文！");
          renderBbsThread(threadId);
        };
      }

      const pinBtn = div.querySelector("[data-pin]");
      if (pinBtn) {
        pinBtn.onclick = () => {
          addPinnedClue(`[BBS #${post.floor}楼 ${post.author} | IP:${post.ip} | ${post.time}] ${post.content.slice(0, 58)}...`);
        };
      }

      container.appendChild(div);
    });
  }

  // ==================== 3. 已恢复档案浏览器 ====================
  function renderFilesSidebar() {
    const list = document.getElementById("files-list");
    list.innerHTML = "";
    const docs = DATA.documents.filter(d => state.discoveredIds.includes(d.id) && d.type !== "bbs");
    docs.forEach(doc => {
      const item = document.createElement("div");
      item.className = "file-item" + (doc.id === state.currentFileId ? " active" : "");
      item.textContent = doc.title;
      item.onclick = () => {
        state.currentFileId = doc.id;
        saveState();
        renderFilesSidebar();
        renderFileViewer(doc.id);
      };
      list.appendChild(item);
    });
  }

  function renderFileViewer(docId) {
    const viewer = document.getElementById("files-viewer");
    const doc = DATA.documents.find(d => d.id === docId);
    if (!doc) {
      viewer.innerHTML = `<div class="empty-state">请从左侧选择一份档案查看。</div>`;
      return;
    }

    let contentHtml = "";
    if (doc.type === "table") {
      const ths = doc.headers.map(h => `<th>${escapeHtml(h)}</th>`).join("");
      const trs = doc.rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join("")}</tr>`).join("");
      contentHtml = `<table class="xp-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
    } else if (doc.type === "qq") {
      contentHtml = doc.chats.map(c => `
        <div class="qq-section">
          <div class="qq-contact-bar">QQ 聊天记录：与 ${escapeHtml(c.contact)} 的对话</div>
          ${c.messages.map(m => `
            <div class="qq-msg">
              <div class="qq-msg-meta">${escapeHtml(m.sender)}  ${escapeHtml(m.time)}</div>
              <div>${escapeHtml(m.text)}</div>
            </div>
          `).join("")}
        </div>
      `).join("");
    } else if (doc.type === "news") {
      contentHtml = `<div class="doc-news">${escapeHtml(doc.content)}</div>`;
    } else {
      contentHtml = `<div class="doc-pre">${escapeHtml(doc.content)}</div>`;
    }

    viewer.innerHTML = `
      <div class="doc-header">
        <strong>${escapeHtml(doc.title)}</strong>
        <button class="xp-btn small" id="btn-pin-doc">📌 记入笔记</button>
      </div>
      ${contentHtml}
    `;

    viewer.querySelector("#btn-pin-doc").onclick = () => {
      addPinnedClue(`[档案] ${doc.title}：${doc.summary}`);
    };
  }

  // ==================== 4. 社工加密文件库 ====================
  function renderDecryptList() {
    const container = document.getElementById("decrypt-list");
    container.innerHTML = "";

    DATA.encryptedFiles.forEach(enc => {
      const unlocked = state.unlockedEncIds.includes(enc.id);
      const card = document.createElement("div");
      card.className = "decrypt-card" + (unlocked ? " unlocked" : "");

      if (unlocked) {
        card.innerHTML = `
          <div class="decrypt-title">🔓 ${escapeHtml(enc.name)} <span style="color:#137333;font-size:12px;">[已破密]</span></div>
          <div style="font-size:12px;color:#444;margin-bottom:8px;">${escapeHtml(enc.desc)}</div>
          <button class="xp-btn primary small">立即查看解密内容</button>
        `;
        card.querySelector("button").onclick = () => openDoc(enc.unlockDocId);
      } else {
        card.innerHTML = `
          <div class="decrypt-title">🔒 ${escapeHtml(enc.name)}</div>
          <div style="font-size:12px;color:#444;">${escapeHtml(enc.desc)}</div>
          <div class="decrypt-hint">${escapeHtml(enc.hint)}</div>
          <div class="decrypt-row">
            <input type="text" class="xp-input" style="flex:1;" placeholder="输入社工破译出的密码..." />
            <button class="xp-btn primary">尝试解密</button>
          </div>
        `;
        const input = card.querySelector("input");
        const btn = card.querySelector("button");
        const tryUnlock = () => {
          const val = input.value.trim().toLowerCase();
          if (enc.answer.includes(val)) {
            state.unlockedEncIds.push(enc.id);
            discoverDoc(enc.unlockDocId);
            saveState();
            showToast(`🔓 密码正确！已成功解密：${enc.name}`);
            renderDecryptList();
            openDoc(enc.unlockDocId);
          } else {
            showToast("❌ 密码错误！请仔细翻阅论坛和档案中的细节。");
            input.select();
          }
        };
        btn.onclick = tryUnlock;
        input.addEventListener("keydown", e => {
          if (e.key === "Enter") tryUnlock();
        });
      }

      container.appendChild(card);
    });
  }

  // ==================== 5. 侦探笔记本 ====================
  function addPinnedClue(text) {
    if (!state.pinnedClues.includes(text)) {
      state.pinnedClues.unshift(text);
      saveState();
      renderNotebook();
      showToast("📌 已摘录至侦探笔记本");
    } else {
      showToast("该条线索已在笔记本中。");
    }
  }

  function renderNotebook() {
    const list = document.getElementById("pinned-clues");
    list.innerHTML = "";
    if (state.pinnedClues.length === 0) {
      list.innerHTML = `<div style="color:#888;text-align:center;padding:12px;">暂无摘录线索。阅读档案或论坛时可点击“记入笔记”。</div>`;
    } else {
      state.pinnedClues.forEach((clue, idx) => {
        const div = document.createElement("div");
        div.className = "pinned-item";
        div.innerHTML = `<span>${escapeHtml(clue)}</span><button class="xp-btn small" title="删除">×</button>`;
        div.querySelector("button").onclick = () => {
          state.pinnedClues.splice(idx, 1);
          saveState();
          renderNotebook();
        };
        list.appendChild(div);
      });
    }
    document.getElementById("free-notes").value = state.freeNotes || "";
  }

  // ==================== 6. 三联锁定推理板 & 多结局 ====================
  function renderDeductionBoard() {
    const container = document.getElementById("deduction-groups");
    container.innerHTML = "";

    DATA.deductionGroups.forEach(group => {
      const isLocked = state.lockedGroups.includes(group.id);
      const card = document.createElement("div");
      card.className = "deduction-group" + (isLocked ? " locked" : "");

      const questionsHtml = group.questions.map(q => {
        const curVal = state.answers[q.id] || "";
        const opts = [`<option value="">-- 请选择你的推论 --</option>`]
          .concat(q.options.map(o => `<option value="${escapeHtml(o)}" ${o === curVal ? "selected" : ""}>${escapeHtml(o)}</option>`))
          .join("");
        return `
          <div class="q-row">
            <label>${escapeHtml(q.label)}</label>
            <select data-qid="${q.id}" ${isLocked ? "disabled" : ""}>${opts}</select>
          </div>
        `;
      }).join("");

      card.innerHTML = `
        <div class="group-header">
          <div class="group-title">${escapeHtml(group.title)}</div>
          <div class="group-status ${isLocked ? "ok" : ""}" id="status-${group.id}">
            ${isLocked ? "✔ 已三联锁定确认" : "未校验"}
          </div>
        </div>
        ${questionsHtml}
        ${!isLocked ? `<div style="text-align:right;margin-top:8px;"><button class="xp-btn primary small" data-verify="${group.id}">校验本组（需3项全对）</button></div>` : ""}
      `;

      card.querySelectorAll("select").forEach(sel => {
        sel.onchange = () => {
          state.answers[sel.dataset.qid] = sel.value;
          saveState();
        };
      });

      const verifyBtn = card.querySelector("[data-verify]");
      if (verifyBtn) {
        verifyBtn.onclick = () => {
          const allFilled = group.questions.every(q => state.answers[q.id]);
          const statusEl = card.querySelector(`#status-${group.id}`);
          if (!allFilled) {
            statusEl.textContent = "请先填完本组全部 3 项！";
            statusEl.className = "group-status err";
            return;
          }
          const allCorrect = group.questions.every(q => state.answers[q.id] === q.correct);
          if (allCorrect) {
            state.lockedGroups.push(group.id);
            saveState();
            showToast(`✅ 【${group.title}】三联校验通过并锁定！`);
            renderDeductionBoard();
          } else {
            state.wrongChecks += 1;
            saveState();
            statusEl.textContent = "✖ 存在错误推论（三联机制不提示具体哪一项，请复核证据）";
            statusEl.className = "group-status err";
            showToast("❌ 本组推论存在矛盾，请回到档案中重新核对！");
          }
        };
      }

      container.appendChild(card);
    });
  }

  function submitFinalCase() {
    const lockedCount = state.lockedGroups.length;
    const hasZip = state.unlockedEncIds.includes("enc_zip");
    const badge = document.getElementById("ending-badge");
    const title = document.getElementById("ending-title");
    const text = document.getElementById("ending-text");
    const stats = document.getElementById("ending-stats");

    if (lockedCount === 3 && hasZip) {
      badge.textContent = "真结局 S · 沉冤得雪";
      badge.className = "ending-badge true-end";
      title.textContent = "《2003清江大案告破：水泵房的微光》";
      text.textContent =
`根据你提交的完整证据链与解密后的《红梅厂内部账目》，清江市刑侦支队连夜突袭红梅机械厂西侧废弃水泵房地下室，成功解救出被关押的林建国、周慧珍、林小满一家三口。

铁证如山之下，财务科长陈志强与后勤电工赵大勇对其挪用 180 万元改制公款、设局断电录音骗门、冒充发帖掩盖罪行的犯罪事实供认不讳。

多年后，清江热线 BBS 早已关闭，但那条 34 楼被折叠的回帖，始终被老清江人铭记。你不仅还原了一桩悬案，更在字缝里听见了那个 17 岁女孩最后的呼救。`;
    } else if (lockedCount === 3 && !hasZip) {
      badge.textContent = "结局 A · 证据不足";
      badge.className = "ending-badge";
      title.textContent = "《功亏一篑：缺失的致命账本》";
      text.textContent =
`你的逻辑推演完全正确，警方也迅速控制了陈志强与赵大勇。但由于你未能破译【红梅厂_内部加密账目.zip】，缺少挪用 180 万公款的原始电子铁证，陈志强在审讯中百般抵赖，案件陷入漫长拉锯。

提示：返回桌面【加密文件库】，结合 34 楼缓存暗语与 7月2日旧帖，解开压缩包即可达成真结局 S！`;
    } else if (state.answers["q2_2"] === "同班同学阿凯" || state.answers["q3_2"] === "林小满与同学的情感纠纷") {
      badge.textContent = "坏结局 B · 落入红鲱鱼陷阱";
      badge.className = "ending-badge bad-end";
      title.textContent = "《草率结案：被误解的“离家出走”》";
      text.textContent =
`你轻信了论坛 23 楼的八卦与报纸上的猜测，将这起恶性绑架案草率定性为“少女负气离家出走”。

警方撤销了紧急搜救，林小满一家彻底从清江市消失。而财务科长陈志强顺利通过了厂里的改制审计，不久后举家迁往外地……

提示：去硬盘检索器搜搜【阿凯】或【218.75.88.19】，你会发现完全不同的真相。`;
    } else if (lockedCount >= 1) {
      badge.textContent = "坏结局 C · 抓小放大";
      badge.className = "ending-badge bad-end";
      title.textContent = "《替罪羊：幕后黑手逍遥法外》";
      text.textContent =
`你只查清了部分表象（如电工赵大勇的异常行为），却没能顺着 IP 和账目挖出真正的幕后主谋。赵大勇一人扛下了所有罪名，真正的黑手依然隐身在红梅厂的阴影里。

提示：请完成全部 3 组【三联锁定】校验并解密加密压缩包，再提交结案报告！`;
    } else {
      badge.textContent = "坏结局 D · 悬案封存";
      badge.className = "ending-badge bad-end";
      title.textContent = "《又一桩无解的都市传说》";
      text.textContent =
`你的结案报告缺乏核心实证，三联校验无一通过。清江热线上的“午夜叫门”最终沦为茶余饭后的灵异谈资，再也没有人去翻看那块发烫的老硬盘。

提示：打开【硬盘检索器】，试着搜索 402、赵大勇、红梅厂、夏夜听风 等关键词，真正的好戏才刚刚开始！`;
    }

    stats.textContent = `本次调查统计：发掘档案 ${state.discoveredIds.length}/${DATA.documents.length} | 检索次数 ${state.searchCount} | 三联校验通过 ${lockedCount}/3 | 误判次数 ${state.wrongChecks}`;
    document.getElementById("ending-modal").classList.remove("hidden");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== 初始化绑定 ====================
  function init() {
    initDragging();

    document.getElementById("btn-enter-desktop").onclick = () => {
      document.getElementById("boot-screen").classList.add("hidden");
      openWindow("win-files");
      openWindow("win-search");
    };

    document.querySelectorAll(".desktop-icon").forEach(icon => {
      icon.onclick = () => {
        const target = "win-" + icon.dataset.open;
        openWindow(target);
      };
    });

    document.querySelectorAll("[data-close], [data-min]").forEach(btn => {
      btn.onclick = () => closeWindow(btn.dataset.close || btn.dataset.min);
    });

    document.getElementById("start-btn").onclick = () => {
      openWindow("win-search");
      showToast("💡 提示：在硬盘检索器输入线索关键词，挖出全部 14 份档案！");
    };

    // 搜索绑定
    const searchInput = document.getElementById("search-input");
    document.getElementById("btn-do-search").onclick = () => runSearch(searchInput.value);
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") runSearch(searchInput.value);
    });
    document.querySelectorAll(".search-tips code").forEach(code => {
      code.onclick = () => {
        searchInput.value = code.textContent;
        runSearch(code.textContent);
      };
    });

    // BBS 切换帖
    document.getElementById("bbs-thread-select").onchange = e => {
      state.currentThreadId = e.target.value;
      saveState();
      renderBbsThread(state.currentThreadId);
    };

    // 自由笔记自动保存
    document.getElementById("free-notes").addEventListener("input", e => {
      state.freeNotes = e.target.value;
      saveState();
    });

    // 结案按钮
    document.getElementById("btn-submit-case").onclick = submitFinalCase;
    document.getElementById("btn-close-ending").onclick = () => {
      document.getElementById("ending-modal").classList.add("hidden");
    };
    document.getElementById("btn-reset-game").onclick = () => {
      localStorage.removeItem(STORAGE_KEY);
      state = createInitialState();
      saveState();
      renderAll();
      document.getElementById("ending-modal").classList.add("hidden");
      showToast("🔄 已重置本案进度！");
    };

    renderAll();
  }

  function renderAll() {
    updateTopIndicators();
    renderFilesSidebar();
    renderFileViewer(state.currentFileId);
    renderBbsSelector();
    renderBbsThread(state.currentThreadId);
    renderDecryptList();
    renderNotebook();
    renderDeductionBoard();
  }

  init();
})();
