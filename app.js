(() => {
  const config = window.SITE_CONFIG || {};
  const posts = Array.isArray(window.POSTS) ? window.POSTS : [];

  const state = {
    category: "전체",
    query: "",
    activePostId: null
  };

  const els = {
    inappBanner: document.getElementById("inapp-banner"),
    inappCopyBtn: document.getElementById("inapp-copy-btn"),
    avatar: document.getElementById("profile-avatar"),
    handle: document.getElementById("profile-handle"),
    verified: document.getElementById("verified-badge"),
    bio: document.getElementById("profile-bio"),
    totalPill: document.getElementById("total-pill"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    chipsRow: document.getElementById("chips-row"),
    latestCard: document.getElementById("latest-card"),
    latestTitle: document.getElementById("latest-title"),
    latestSub: document.getElementById("latest-sub"),
    feedCount: document.getElementById("feed-count"),
    feedGrid: document.getElementById("feed-grid"),
    footer: document.getElementById("site-footer"),
    sheetBackdrop: document.getElementById("sheet-backdrop"),
    sheetPanel: document.getElementById("sheet-panel"),
    sheetContent: document.getElementById("sheet-content"),
    toast: document.getElementById("toast")
  };

  const isInAppBrowser = () => {
    const ua = navigator.userAgent || "";
    return /Instagram|KAKAOTALK|NAVER|FBAN|FBAV|Line/i.test(ua);
  };

  const isMobileDevice = () => {
    const ua = navigator.userAgent || "";
    return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || window.innerWidth <= 640;
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.remove("show");
    }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg || "링크가 복사되었습니다");
    } catch {
      showToast("주소창 링크를 직접 복사해 주세요");
    }
  }

  function buildPostShareUrl(postId) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("post", postId);
      url.hash = "";
      return url.toString();
    } catch {
      return `${window.location.origin}${window.location.pathname}?post=${postId}`;
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initProfile() {
    document.title = `${config.name || "자료 아카이브"} · ${config.handle || ""}`;
    if (config.avatarImage) {
      els.avatar.innerHTML = `<img src="${escapeHtml(config.avatarImage)}" alt="${escapeHtml(config.name)}" />`;
    } else {
      els.avatar.textContent = config.avatarText || "M.";
    }

    els.handle.textContent = config.handle || "@instagram";
    els.handle.href = config.instagramUrl || "#";
    els.verified.style.display = config.verified ? "block" : "none";
    els.bio.textContent = config.bio || "";
    els.totalPill.textContent = `자료 ${posts.length}`;
    els.footer.textContent = config.footerNote || "";

    if (isInAppBrowser()) {
      els.inappBanner.classList.add("visible");
    }

    els.inappCopyBtn.addEventListener("click", () => {
      copyText(window.location.href, "링크 복사 완료! 사파리/크롬에 붙여넣어 열어보세요");
    });

    const latest = posts.find((p) => p.isNew) || posts[0];
    if (latest) {
      els.latestTitle.textContent = `#${latest.id} ${latest.title}`;
      els.latestSub.textContent = `최신 자료 · HTML + PDF 무료 다운로드`;
      els.latestCard.addEventListener("click", () => openSheet(latest.id));
    } else {
      els.latestCard.style.display = "none";
    }
  }

  function renderChips() {
    const cats = config.categories || ["전체"];
    els.chipsRow.innerHTML = cats
      .map(
        (cat) => `
        <button
          type="button"
          class="chip ${state.category === cat ? "active" : ""}"
          data-cat="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>
      `
      )
      .join("");

    els.chipsRow.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderChips();
        renderGrid();
      });
    });
  }

  function getFilteredPosts() {
    const q = state.query.trim().toLowerCase().replace(/^#/, "");
    return posts.filter((p) => {
      const catMatch = state.category === "전체" || p.category === state.category;
      const queryMatch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }

  function renderGrid() {
    const list = getFilteredPosts();
    els.feedCount.textContent = `${list.length}개`;

    if (!list.length) {
      els.feedGrid.innerHTML = `
        <div class="empty-state">
          일치하는 게시물이 없습니다.<br />
          게시물 번호(예: #001)나 다른 키워드로 검색해 보세요.
        </div>
      `;
      return;
    }

    els.feedGrid.innerHTML = list
      .map((post) => {
        const hasImg = Boolean(post.thumbnail);
        const bgStyle = hasImg
          ? `background-image: url('${escapeHtml(post.thumbnail)}');`
          : `background: ${post.cardBg || "#f4f4f5"};`;
        const titleColor = hasImg ? "#ffffff" : post.cardTextColor || "#111827";

        return `
          <button
            type="button"
            class="feed-tile ${hasImg ? "has-image" : ""}"
            style="${bgStyle}"
            data-id="${escapeHtml(post.id)}"
            aria-label="게시물 ${escapeHtml(post.id)} ${escapeHtml(post.title)}"
          >
            <div class="tile-top">
              <span class="tile-num mono">#${escapeHtml(post.id)}</span>
            </div>
            <div class="tile-bottom">
              <p class="tile-title" style="color: ${escapeHtml(titleColor)};">${escapeHtml(
                post.shortTitle || post.title
              )}</p>
              <div class="tile-formats">
                <span class="tile-format">HTML</span>
                <span class="tile-format">PDF</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    els.feedGrid.querySelectorAll(".feed-tile").forEach((tile) => {
      tile.addEventListener("click", () => openSheet(tile.dataset.id));
    });
  }

  function openSheet(postId) {
    const post = posts.find((p) => p.id === postId);
    if (!post) return;
    state.activePostId = postId;

    const includesHtml = (post.includes || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    els.sheetContent.innerHTML = `
      <div class="sheet-head">
        <div>
          <div class="sheet-badges">
            <span class="sheet-pill dark mono">POST #${escapeHtml(post.id)}</span>
            <span class="sheet-pill">HTML 가이드</span>
            <span class="sheet-pill">PDF 안내서</span>
          </div>
          <h2 id="sheet-title" class="sheet-title">${escapeHtml(post.title)}</h2>
        </div>
        <button id="sheet-close-btn" class="sheet-close" type="button" aria-label="닫기">×</button>
      </div>

      <p class="sheet-desc">${escapeHtml(post.description || "")}</p>

      <div class="includes-box">
        <p class="includes-title">이 게시물 자료에 포함된 구성</p>
        <ul class="includes-list">${includesHtml}</ul>
      </div>

      <div class="actions-stack">
        <a
          class="btn-primary"
          href="${escapeHtml(post.templateUrl || "#")}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>HTML 가이드 바로 보기 (Web)</span>
          <span aria-hidden="true">↗</span>
        </a>

        <div class="actions-row">
          <a
            class="btn-secondary"
            href="${escapeHtml(post.pdfUrl || "#")}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>PDF 바로 보기</span>
            <span class="btn-sublabel">${escapeHtml(post.pdfSize || "PDF")}</span>
          </a>

          <button id="html-download-btn" type="button" class="btn-secondary">
            <span>HTML 원본 받기</span>
            <span class="btn-sublabel">PC 권장 · ${escapeHtml(post.htmlSize || "HTML")}</span>
          </button>
        </div>
        <a class="btn-secondary pdf-direct" href="${escapeHtml(post.pdfUrl || "#")}" download="${escapeHtml(post.pdfFileName || `post-${post.id}.pdf`)}"><span>PDF 원본 다운로드 ↓</span><span class="btn-sublabel">${escapeHtml(post.pdfSize || "PDF")}</span></a>
      </div>

      <div id="mobile-html-helper" class="mobile-html-helper">
        <strong>모바일에서는 HTML 원본이 바로 실행되지 않을 수 있어요.</strong><br />
        위 <b>‘HTML 가이드 바로 보기’</b>로 바로 사용하시거나, 링크를 복사해 PC에서 원본을 받아보세요.
        <div class="helper-actions">
          <button id="helper-copy-btn" type="button" class="helper-btn dark">이 게시물 링크 복사</button>
          <a
            id="helper-force-dl"
            class="helper-btn outline"
            href="${escapeHtml(post.downloadHtmlUrl || post.templateUrl || "#")}"
            download="${escapeHtml(post.downloadFileName || `post-${post.id}.html`)}"
          >그래도 파일 받기</a>
        </div>
      </div>

      <div class="sheet-share-row">
        <span class="mono">${escapeHtml(post.date || "")} · ${escapeHtml(post.category || "")}</span>
        <button id="sheet-copy-link" type="button" class="copy-link-btn">🔗 이 자료 링크 복사</button>
      </div>
    `;

    els.sheetBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";

    document.getElementById("sheet-close-btn").addEventListener("click", closeSheet);

    document.getElementById("sheet-copy-link").addEventListener("click", () => {
      copyText(buildPostShareUrl(post.id), `#${post.id} 전용 링크가 복사되었습니다`);
    });

    const dlBtn = document.getElementById("html-download-btn");
    const mobileHelper = document.getElementById("mobile-html-helper");

    dlBtn.addEventListener("click", () => {
      triggerDirectDownload(
        post.downloadHtmlUrl || post.templateUrl,
        post.downloadFileName || `post-${post.id}.html`
      );
      showToast("HTML 원본 파일 다운로드를 시작합니다");
      if (isMobileDevice() || isInAppBrowser()) {
        mobileHelper.classList.add("visible");
      }
    });

    document.getElementById("helper-copy-btn").addEventListener("click", () => {
      copyText(
        buildPostShareUrl(post.id),
        "링크 복사 완료! 카톡 나에게 보내기 후 PC에서 열어보세요"
      );
    });

    // Update URL query cleanly for direct sharing
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("post", post.id);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore in file:// environments
    }
  }

  function triggerDirectDownload(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function closeSheet() {
    els.sheetBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    state.activePostId = null;

    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("post");
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      els.searchClear.classList.toggle("visible", Boolean(state.query));
      renderGrid();
    });

    els.searchClear.addEventListener("click", () => {
      state.query = "";
      els.searchInput.value = "";
      els.searchClear.classList.remove("visible");
      els.searchInput.focus();
      renderGrid();
    });

    els.sheetBackdrop.addEventListener("click", (e) => {
      if (e.target === els.sheetBackdrop) closeSheet();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activePostId) closeSheet();
    });
  }

  function checkDeepLink() {
    try {
      const params = new URLSearchParams(window.location.search);
      const target = params.get("post") || window.location.hash.replace("#", "");
      if (target && posts.some((p) => p.id === target)) {
        openSheet(target);
      }
    } catch {
      // ignore
    }
  }

  initProfile();
  renderChips();
  renderGrid();
  bindEvents();
  checkDeepLink();
})();
