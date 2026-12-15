(() => {
  "use strict";

  const CARDS = window.TAROT_CARDS || [];
  const SPREADS = window.TAROT_SPREADS || [];

  // State
  const state = {
    view: "encyclopedia",
    filter: "all",
    search: "",
    orientation: "upright",
    deck: localStorage.getItem("tarot_deck") || "soimoi",
    modalCardIndex: 0,
    modalOrientation: "upright",
    filteredCards: [...CARDS],
    drawnReading: null
  };

  function cardImgUrl(card) {
    return `images/decks/${state.deck}/${card.id}.webp`;
  }

  function deckBackUrl() {
    return `images/decks/${state.deck}/back.webp`;
  }

  // Bespoke inline SVG suit sigils
  function getSuitSvg(suit) {
    switch (suit) {
      case "major":
        return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="32" cy="32" r="14" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
          <polygon points="32,10 36.5,27.5 54,32 36.5,36.5 32,54 27.5,36.5 10,32 27.5,27.5" stroke="currentColor" stroke-width="1.5" fill="none"/>
          <circle cx="32" cy="32" r="4" fill="currentColor"/>
        </svg>`;
      case "wands":
        return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <line x1="32" y1="54" x2="32" y2="12" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          <path d="M32 38 C24 35, 22 28, 27 25" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M32 28 C40 25, 42 18, 37 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M32 8 C35 12, 36 16, 32 19 C28 16, 29 12, 32 8 Z" fill="currentColor"/>
        </svg>`;
      case "cups":
        return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M18 16 H46 L42 32 C40 38, 36 41, 32 41 C28 41, 24 38, 22 32 Z" stroke="currentColor" stroke-width="2" fill="none"/>
          <line x1="32" y1="41" x2="32" y2="52" stroke="currentColor" stroke-width="2.2"/>
          <path d="M22 52 H42" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M23 23 C27 25, 37 21, 41 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`;
      case "swords":
        return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 8 L36 16 V42 H28 V16 Z" stroke="currentColor" stroke-width="1.8" fill="none"/>
          <line x1="32" y1="10" x2="32" y2="42" stroke="currentColor" stroke-width="1.2"/>
          <path d="M20 42 H44" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="32" y1="42" x2="32" y2="54" stroke="currentColor" stroke-width="2.4"/>
          <circle cx="32" cy="56" r="2.6" fill="currentColor"/>
        </svg>`;
      case "pentacles":
        return `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="2"/>
          <circle cx="32" cy="32" r="18" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3"/>
          <polygon points="32,14 36.2,26.8 49.5,26.8 38.8,34.7 42.8,47.5 32,39.6 21.2,47.5 25.2,34.7 14.5,26.8 27.8,26.8" stroke="currentColor" stroke-width="1.6" fill="none"/>
        </svg>`;
      default:
        return "";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  // Theme management
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      themeIcon.textContent = "☀";
      themeLabel.textContent = "Giấy cổ sáng";
    } else {
      document.documentElement.removeAttribute("data-theme");
      themeIcon.textContent = "☾";
      themeLabel.textContent = "Đêm tĩnh lặng";
    }
    localStorage.setItem("tarot_theme", theme);
  }

  const savedTheme = localStorage.getItem("tarot_theme") || "light";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // View Switching
  const navBtns = document.querySelectorAll(".nav-btn");
  const views = {
    encyclopedia: document.getElementById("view-encyclopedia"),
    foundations: document.getElementById("view-foundations"),
    reading: document.getElementById("view-reading")
  };

  function switchView(viewName) {
    state.view = viewName;
    navBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === viewName);
    });
    Object.entries(views).forEach(([key, el]) => {
      const active = key === viewName;
      el.hidden = !active;
      el.classList.toggle("is-active", active);
    });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });

  document.getElementById("brandHome").addEventListener("click", (e) => {
    e.preventDefault();
    switchView("encyclopedia");
  });

  // Encyclopedia Filtering & Rendering
  const searchInput = document.getElementById("cardSearch");
  const clearSearchBtn = document.getElementById("clearSearch");
  const filterChips = document.querySelectorAll(".filter-chip");
  const orientBtns = document.querySelectorAll(".orient-btn");
  const cardsGrid = document.getElementById("cardsGrid");
  const resultsCountText = document.getElementById("resultsCountText");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  function normalizeText(str) {
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function filterCards() {
    const q = normalizeText(state.search.trim());
    state.filteredCards = CARDS.filter((card) => {
      if (state.filter === "major" && card.arcana !== "major") return false;
      if (["wands", "cups", "swords", "pentacles"].includes(state.filter) && card.suit !== state.filter) return false;
      if (state.filter === "court" && !(card.arcana === "minor" && card.number >= 11)) return false;
      if (state.filter === "pips" && !(card.arcana === "minor" && card.number <= 10)) return false;

      if (!q) return true;
      const haystack = normalizeText(
        [
          card.nameVi,
          card.nameEn,
          card.numeral,
          card.suitVi,
          card.element,
          card.astrology,
          card.archetype,
          ...card.keywordsUp,
          ...card.keywordsRev
        ].join(" ")
      );
      return haystack.includes(q);
    });

    renderCardsGrid();
  }

  // Deck selector
  const deckSelect = document.getElementById("deckSelect");
  if (deckSelect) {
    deckSelect.value = state.deck;
    deckSelect.addEventListener("change", () => {
      state.deck = deckSelect.value;
      localStorage.setItem("tarot_deck", state.deck);
      renderCardsGrid();
      if (!modal.hidden) renderModal();
      if (state.drawnReading) renderDrawnBoard();
    });
  }

  function renderCardsGrid() {
    const isRev = state.orientation === "reversed";
    resultsCountText.textContent = `Đang hiển thị ${state.filteredCards.length} / ${CARDS.length} lá bài (${isRev ? "Nghĩa Ngược" : "Nghĩa Xuôi"})`;

    if (state.filteredCards.length === 0) {
      cardsGrid.innerHTML = "";
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    cardsGrid.innerHTML = state.filteredCards
      .map((card) => {
        const keywords = isRev ? card.keywordsRev : card.keywordsUp;
        return `
          <button type="button" class="tarot-card ${isRev ? "is-reversed" : ""}" data-card-index="${card.index}">
            <div class="card-plate">
              <span class="card-numeral-badge">${escapeHtml(card.numeral)}</span>
              <div class="card-plate-art">
                <img class="card-img" src="${escapeHtml(cardImgUrl(card))}" alt="${escapeHtml(card.nameVi)} (${escapeHtml(card.nameEn)})" loading="lazy" />
              </div>
            </div>
            <div class="card-header-meta">
              <span class="el-pill el-${escapeHtml(card.elementKey)}">${escapeHtml(card.element.split(" ")[0])}</span>
              <span class="orient-tag">${isRev ? "Ngược" : "Xuôi"}</span>
            </div>
            <h3 class="card-name-vi">${escapeHtml(card.nameVi)}</h3>
            <p class="card-name-en">${escapeHtml(card.nameEn)}</p>
            <div class="card-kw-row">
              ${keywords.slice(0, 3).map((k) => `<span class="kw-tag">${escapeHtml(k)}</span>`).join("")}
            </div>
          </button>
        `;
      })
      .join("");
  }

  cardsGrid.addEventListener("click", (e) => {
    const cardBtn = e.target.closest(".tarot-card");
    if (!cardBtn) return;
    openCardModal(Number(cardBtn.dataset.cardIndex), state.orientation);
  });

  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    clearSearchBtn.hidden = !state.search;
    filterCards();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    clearSearchBtn.hidden = true;
    filterCards();
    searchInput.focus();
  });

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      filterCards();
    });
  });

  orientBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.orientation = btn.dataset.orientation;
      orientBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderCardsGrid();
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.filter = "all";
    state.search = "";
    searchInput.value = "";
    clearSearchBtn.hidden = true;
    filterChips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "all"));
    filterCards();
  });

  // Modal Logic
  const modal = document.getElementById("cardModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalPrevBtn = document.getElementById("modalPrevBtn");
  const modalNextBtn = document.getElementById("modalNextBtn");
  const modalFlipBtn = document.getElementById("modalFlipBtn");
  const modalOrientText = document.getElementById("modalOrientText");
  const modalCardPlate = document.getElementById("modalCardPlate");
  const modalMetaList = document.getElementById("modalMetaList");
  const modalSuitLine = document.getElementById("modalSuitLine");
  const modalTitleVi = document.getElementById("modalTitleVi");
  const modalTitleEn = document.getElementById("modalTitleEn");
  const modalArchetype = document.getElementById("modalArchetype");
  const modalKeywords = document.getElementById("modalKeywords");
  const modalSymbolism = document.getElementById("modalSymbolism");
  const modalReadingBlock = document.getElementById("modalReadingBlock");

  function openCardModal(cardIndex, orientation = "upright") {
    state.modalCardIndex = cardIndex;
    state.modalOrientation = orientation;
    renderModal();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeCardModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderModal() {
    const card = CARDS[state.modalCardIndex];
    if (!card) return;
    const isRev = state.modalOrientation === "reversed";
    const reading = isRev ? card.reversed : card.upright;
    const keywords = isRev ? card.keywordsRev : card.keywordsUp;

    modalCardPlate.classList.toggle("is-reversed", isRev);
    modalCardPlate.innerHTML = `
      <span class="card-numeral-badge">${escapeHtml(card.numeral)}</span>
      <div class="card-plate-art">
        <img class="card-img" src="${escapeHtml(cardImgUrl(card))}" alt="${escapeHtml(card.nameVi)} (${escapeHtml(card.nameEn)})" />
      </div>
    `;

    modalOrientText.textContent = isRev ? "Ngược (Reversed)" : "Chính (Upright)";

    modalMetaList.innerHTML = `
      <dt>Nguyên tố</dt>
      <dd>${escapeHtml(card.element)}</dd>
      <dt>Chiêm tinh / Quy chiếu</dt>
      <dd>${escapeHtml(card.astrology)}</dd>
      <dt>Xu hướng Yes / No</dt>
      <dd>${escapeHtml(card.yesNo)}</dd>
    `;

    modalSuitLine.textContent = `${card.suitVi} · ${card.numeral}`;
    modalTitleVi.textContent = card.nameVi;
    modalTitleEn.textContent = card.nameEn;
    modalArchetype.textContent = card.archetype;
    modalKeywords.innerHTML = keywords.map((k) => `<span class="kw-tag">${escapeHtml(k)}</span>`).join("");
    modalSymbolism.textContent = card.symbolism;

    modalReadingBlock.innerHTML = `
      <div class="reading-facet">
        <h4>Tổng quan (${isRev ? "Lá Ngược" : "Lá Xuôi"})</h4>
        <p>${escapeHtml(reading.overview)}</p>
      </div>
      <div class="reading-facet">
        <h4>Tình yêu &amp; Quan hệ</h4>
        <p>${escapeHtml(reading.love)}</p>
      </div>
      <div class="reading-facet">
        <h4>Công việc &amp; Tài chính</h4>
        <p>${escapeHtml(reading.career)}</p>
      </div>
      <div class="reading-facet">
        <h4>Lời khuyên hành động</h4>
        <p>${escapeHtml(reading.advice)}</p>
      </div>
    `;
  }

  modalFlipBtn.addEventListener("click", () => {
    state.modalOrientation = state.modalOrientation === "upright" ? "reversed" : "upright";
    renderModal();
  });

  modalPrevBtn.addEventListener("click", () => {
    state.modalCardIndex = (state.modalCardIndex - 1 + CARDS.length) % CARDS.length;
    renderModal();
  });

  modalNextBtn.addEventListener("click", () => {
    state.modalCardIndex = (state.modalCardIndex + 1) % CARDS.length;
    renderModal();
  });

  modalCloseBtn.addEventListener("click", closeCardModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeCardModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeCardModal();
    if (e.key === "ArrowLeft") {
      state.modalCardIndex = (state.modalCardIndex - 1 + CARDS.length) % CARDS.length;
      renderModal();
    }
    if (e.key === "ArrowRight") {
      state.modalCardIndex = (state.modalCardIndex + 1) % CARDS.length;
      renderModal();
    }
  });

  // Foundations Sub-tabs & Content
  const subtabBtns = document.querySelectorAll(".subtab-btn");
  const theoryPanels = {
    journey: document.getElementById("panel-journey"),
    elements: document.getElementById("panel-elements"),
    numerology: document.getElementById("panel-numerology"),
    schools: document.getElementById("panel-schools")
  };

  subtabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      subtabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      Object.entries(theoryPanels).forEach(([key, panel]) => {
        const active = key === target;
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
    });
  });

  function renderJourney() {
    const stages = [
      {
        title: "Khởi Nguyên — Kẻ Du Hành Chưa Định Kiến (0)",
        desc: "The Fool bước vào thế giới với tâm thế trắng tinh, cởi mở và đầy tiềm năng.",
        range: [0, 0]
      },
      {
        title: "Tầng 1 — Thế Giới Vật Chất & Xây Dựng Bản Ngã (I – VII)",
        desc: "Học cách dùng ý chí, trực giác, cấu trúc xã hội, niềm tin và kỷ luật để chinh phục thế giới bên ngoài.",
        range: [1, 7]
      },
      {
        title: "Tầng 2 — Thế Giới Nội Tâm & Chuyển Hóa (VIII – XIV)",
        desc: "Quay vào bên trong đối diện sự thật, nhân quả, buông bỏ kiểm soát cũ và chữa lành cân bằng.",
        range: [8, 14]
      },
      {
        title: "Tầng 3 — Bóng Tối Vô Thức & Giác Ngộ Vũ Trụ (XV – XXI)",
        desc: "Phá vỡ xiềng xích ảo tưởng, đi qua màn đêm tâm thức để chạm tới chân lý sáng tỏ và sự viên mãn.",
        range: [15, 21]
      }
    ];

    const container = document.getElementById("journeyStages");
    container.innerHTML = stages
      .map((stage) => {
        const subset = CARDS.filter((c) => c.arcana === "major" && c.number >= stage.range[0] && c.number <= stage.range[1]);
        return `
          <div class="stage-box">
            <h3>${escapeHtml(stage.title)}</h3>
            <p>${escapeHtml(stage.desc)}</p>
            <div class="stage-cards-strip">
              ${subset
                .map(
                  (c) => `
                  <button type="button" class="mini-card-btn" data-card-index="${c.index}">
                    <span class="mini-num">${escapeHtml(c.numeral)}</span>
                    <span class="mini-title">${escapeHtml(c.nameVi)}</span>
                    <span class="mini-sub">${escapeHtml(c.nameEn)}</span>
                  </button>
                `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .join("");

    container.addEventListener("click", (e) => {
      const btn = e.target.closest(".mini-card-btn");
      if (!btn) return;
      openCardModal(Number(btn.dataset.cardIndex), "upright");
    });
  }

  // Elemental Dignities Interactive Checker
  const dignityEl1 = document.getElementById("dignityEl1");
  const dignityEl2 = document.getElementById("dignityEl2");
  const dignityResult = document.getElementById("dignityResult");

  const DIGNITY_RULES = {
    "fire-fire": {
      status: "Cộng hưởng cực mạnh (Cùng nguyên tố Lửa)",
      desc: "Nhiệt huyết và tốc độ nhân đôi. Rất tốt để bứt phá hành động nhưng cần đề phòng nóng vội hoặc kiệt sức."
    },
    "water-water": {
      status: "Cộng hưởng sâu sắc (Cùng nguyên tố Nước)",
      desc: "Cảm xúc và trực giác dâng cao. Dễ đồng cảm và chữa lành nhưng cẩn thận ngập lụt cảm xúc hoặc thiếu tính thực tế."
    },
    "air-air": {
      status: "Cộng hưởng sắc bén (Cùng nguyên tố Khí)",
      desc: "Phân tích logic và giao tiếp rõ ràng vượt trội, nhưng dễ rơi vào suy nghĩ quá mức (overthinking) nếu thiếu hành động."
    },
    "earth-earth": {
      status: "Cộng hưởng bền vững (Cùng nguyên tố Đất)",
      desc: "Nền tảng vật chất và sự kiên trì cực kỳ chắc chắn. Tiến độ chậm nhưng đảm bảo kết quả hữu hình lâu dài."
    },
    "air-fire": {
      status: "Tương hợp hỗ trợ mạnh (Friendly — Dương + Dương)",
      desc: "Gió thổi bùng ngọn lửa: Ý tưởng sắc bén nhanh chóng hóa thành hành động táo bạo, truyền cảm hứng lan tỏa."
    },
    "earth-water": {
      status: "Tương hợp nuôi dưỡng (Friendly — Âm + Âm)",
      desc: "Nước tưới tắm đất màu mỡ: Cảm xúc chân thành nuôi dưỡng thành quả thực tế, mối quan hệ an toàn và sinh sôi."
    },
    "earth-fire": {
      status: "Trung lập cần điều tiết (Neutral)",
      desc: "Nhiệt huyết (Lửa) gặp thực tế (Đất): Đất giúp Lửa bớt bốc đồng, Lửa giúp Đất bớt trì trệ — đòi hỏi sự kiên nhẫn dung hòa."
    },
    "air-water": {
      status: "Trung lập đối thoại (Neutral)",
      desc: "Trái tim (Nước) gặp lý trí (Khí): Dễ tạo sự thấu hiểu sâu sắc khi biết gọi tên cảm xúc, hoặc giằng co giữa tim và óc."
    },
    "fire-water": {
      status: "Đối lập làm suy yếu (Challenging / Hostile)",
      desc: "Nước dập tắt lửa, lửa làm cạn nước: Xung đột giữa đam mê bộc phát và sự nhạy cảm. Cần cân bằng để không tự triệt tiêu động lực."
    },
    "air-earth": {
      status: "Đối lập căng thẳng (Challenging / Hostile)",
      desc: "Gió cuốn bụi, đất cản gió: Lý thuyết trừu tượng va chạm thực tế cứng nhắc, dễ gây trì hoãn hoặc thiếu đồng thuận cách làm."
    }
  };

  function updateDignityResult() {
    const pair = [dignityEl1.value, dignityEl2.value].sort().join("-");
    const info = DIGNITY_RULES[pair];
    dignityResult.innerHTML = `
      <p class="dignity-result-title">${escapeHtml(info.status)}</p>
      <p>${escapeHtml(info.desc)}</p>
    `;
  }

  dignityEl1.addEventListener("change", updateDignityResult);
  dignityEl2.addEventListener("change", updateDignityResult);

  function renderNumerologyAndCourt() {
    const nums = [
      { n: "Ace (1)", title: "Khởi nguyên & Tiềm năng", desc: "Hạt giống thuần khiết của nguyên tố, cơ hội mới chớm nở." },
      { n: "2", title: "Cân bằng & Lựa chọn", desc: "Nhị nguyên, hợp tác đôi bên hoặc đứng trước quyết định phân vân." },
      { n: "3", title: "Mở rộng & Hợp tác", desc: "Thành quả đầu tiên, sáng tạo nhóm hoặc sự tham gia của yếu tố thứ ba." },
      { n: "4", title: "Nền tảng & Cấu trúc", desc: "Ổn định, đóng khung, bảo vệ thành quả hoặc tạm dừng nghỉ." },
      { n: "5", title: "Biến động & Thử thách", desc: "Phá vỡ sự yên tĩnh cũ để thích nghi qua xung đột hoặc mất mát." },
      { n: "6", title: "Hài hòa & Phục hồi", desc: "Tìm lại cân bằng mới, sự công nhận và dòng chảy cho-nhận." },
      { n: "7", title: "Đánh giá & Kiên định", desc: "Thử lửa niềm tin, chiến lược nội tâm hoặc bảo vệ vị thế." },
      { n: "8", title: "Chuyển động & Kỷ luật", desc: "Tăng tốc mạnh mẽ, rèn luyện chuyên sâu hoặc lặp lại mô thức." },
      { n: "9", title: "Đỉnh cao cá nhân", desc: "Gần hoàn tất chu kỳ ở mức độ cá nhân — viên mãn hoặc áp lực cuối." },
      { n: "10", title: "Hoàn tất & Quá tải", desc: "Kết thúc trọn vẹn vòng 1–10 hoặc sức nặng buộc mở chu kỳ mới." }
    ];

    document.getElementById("numerologyList").innerHTML = nums
      .map(
        (item) => `
        <div class="num-card">
          <div class="num-card-head">
            <span class="num-badge">${escapeHtml(item.n)}</span>
            <h4>${escapeHtml(item.title)}</h4>
          </div>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      `
      )
      .join("");

    const ranks = [
      { number: 11, label: "Page (Tiểu Đồng)", sub: "Đất · Người học việc, tin tức mới" },
      { number: 12, label: "Knight (Kỵ Sĩ)", sub: "Lửa · Hành động, chinh phục, di chuyển" },
      { number: 13, label: "Queen (Hoàng Hậu)", sub: "Nước · Thấu cảm, làm chủ từ bên trong" },
      { number: 14, label: "King (Nhà Vua)", sub: "Khí · Chiến lược, quyền uy, dẫn dắt" }
    ];
    const suits = ["wands", "cups", "swords", "pentacles"];

    const tbody = document.getElementById("courtMatrixBody");
    tbody.innerHTML = ranks
      .map((rank) => {
        const cells = suits
          .map((suit) => {
            const card = CARDS.find((c) => c.suit === suit && c.number === rank.number);
            return `
              <td>
                <button type="button" class="court-cell-btn" data-card-index="${card.index}">
                  <strong>${escapeHtml(card.nameVi)}</strong>
                  <span>${escapeHtml(card.keywordsUp.slice(0, 2).join(" · "))}</span>
                </button>
              </td>
            `;
          })
          .join("");
        return `
          <tr>
            <td><strong>${escapeHtml(rank.label)}</strong><br><span style="color:var(--ink-muted);font-size:0.78rem">${escapeHtml(rank.sub)}</span></td>
            ${cells}
          </tr>
        `;
      })
      .join("");

    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".court-cell-btn");
      if (!btn) return;
      openCardModal(Number(btn.dataset.cardIndex), "upright");
    });
  }

  // Interactive Spread Reading Studio
  const spreadSelect = document.getElementById("spreadSelect");
  const spreadDescription = document.getElementById("spreadDescription");
  const questionInput = document.getElementById("questionInput");
  const allowReversed = document.getElementById("allowReversed");
  const drawSpreadBtn = document.getElementById("drawSpreadBtn");
  const revealAllBtn = document.getElementById("revealAllBtn");
  const stagePlaceholder = document.getElementById("stagePlaceholder");
  const drawnCardsBoard = document.getElementById("drawnCardsBoard");
  const synthesisPanel = document.getElementById("synthesisPanel");
  const synthesisQuestion = document.getElementById("synthesisQuestion");
  const synthesisStats = document.getElementById("synthesisStats");
  const synthesisDetails = document.getElementById("synthesisDetails");

  function initSpreads() {
    spreadSelect.innerHTML = SPREADS.map(
      (s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.nameVi)} (${s.count} lá · ${escapeHtml(s.level)})</option>`
    ).join("");
    updateSpreadHint();
  }

  function updateSpreadHint() {
    const spread = SPREADS.find((s) => s.id === spreadSelect.value) || SPREADS[0];
    spreadDescription.textContent = spread.description;
  }

  spreadSelect.addEventListener("change", updateSpreadHint);

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      questionInput.value = chip.dataset.q;
    });
  });

  function shuffleDeck() {
    const copy = [...CARDS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function drawNewSpread() {
    const spread = SPREADS.find((s) => s.id === spreadSelect.value) || SPREADS[0];
    const deck = shuffleDeck();
    const useReversed = allowReversed.checked;

    const slots = spread.positions.map((pos, idx) => {
      const card = deck[idx];
      const orientation = useReversed && Math.random() < 0.35 ? "reversed" : "upright";
      return {
        position: pos,
        card,
        orientation,
        revealed: false
      };
    });

    state.drawnReading = {
      spread,
      question: questionInput.value.trim(),
      slots
    };

    stagePlaceholder.hidden = true;
    drawnCardsBoard.hidden = false;
    revealAllBtn.hidden = false;
    synthesisPanel.hidden = true;
    renderDrawnBoard();
  }

  function renderDrawnBoard() {
    const { slots } = state.drawnReading;
    drawnCardsBoard.innerHTML = slots
      .map((slot, i) => {
        if (!slot.revealed) {
          return `
            <div class="drawn-slot">
              <div class="slot-head">
                <span class="slot-index">Vị trí ${slot.position.index}</span>
              </div>
              <div class="slot-title">${escapeHtml(slot.position.title)}</div>
              <button type="button" class="slot-back" data-slot-idx="${i}">
                <img class="slot-back-img" src="${escapeHtml(deckBackUrl())}" alt="Mặt sau lá bài Tarot" />
                <span class="slot-back-cta">Nhấp để lật lá bài</span>
              </button>
            </div>
          `;
        }

        const isRev = slot.orientation === "reversed";
        const kws = isRev ? slot.card.keywordsRev : slot.card.keywordsUp;
        return `
          <div class="drawn-slot">
            <div class="slot-head">
              <span class="slot-index">Vị trí ${slot.position.index}</span>
              <span class="orient-tag">${isRev ? "Ngược" : "Xuôi"}</span>
            </div>
            <div class="slot-title">${escapeHtml(slot.position.title)}</div>
            <button type="button" class="slot-revealed-btn ${isRev ? "is-reversed" : ""}" data-card-index="${slot.card.index}" data-orientation="${slot.orientation}">
              <div class="card-plate">
                <span class="card-numeral-badge">${escapeHtml(slot.card.numeral)}</span>
                <div class="card-plate-art">
                  <img class="card-img" src="${escapeHtml(cardImgUrl(slot.card))}" alt="${escapeHtml(slot.card.nameVi)} (${escapeHtml(slot.card.nameEn)})" />
                </div>
              </div>
              <h4 class="card-name-vi">${escapeHtml(slot.card.nameVi)}</h4>
              <p class="card-name-en">${escapeHtml(slot.card.nameEn)}</p>
              <div class="card-kw-row">
                ${kws.slice(0, 3).map((k) => `<span class="kw-tag">${escapeHtml(k)}</span>`).join("")}
              </div>
            </button>
          </div>
        `;
      })
      .join("");

    if (slots.every((s) => s.revealed)) {
      revealAllBtn.hidden = true;
      renderSynthesis();
    }
  }

  drawnCardsBoard.addEventListener("click", (e) => {
    const backBtn = e.target.closest(".slot-back");
    if (backBtn) {
      const idx = Number(backBtn.dataset.slotIdx);
      state.drawnReading.slots[idx].revealed = true;
      renderDrawnBoard();
      return;
    }

    const revealedBtn = e.target.closest(".slot-revealed-btn");
    if (revealedBtn) {
      openCardModal(Number(revealedBtn.dataset.cardIndex), revealedBtn.dataset.orientation);
    }
  });

  drawSpreadBtn.addEventListener("click", drawNewSpread);
  revealAllBtn.addEventListener("click", () => {
    if (!state.drawnReading) return;
    state.drawnReading.slots.forEach((s) => {
      s.revealed = true;
    });
    renderDrawnBoard();
  });

  function renderSynthesis() {
    const { spread, question, slots } = state.drawnReading;
    synthesisPanel.hidden = false;

    synthesisQuestion.textContent = question
      ? `Câu hỏi: “${question}” — Trải bài: ${spread.nameVi}`
      : `Trải bài: ${spread.nameVi} (${spread.count} lá)`;

    const majorsCount = slots.filter((s) => s.card.arcana === "major").length;
    const revCount = slots.filter((s) => s.orientation === "reversed").length;

    const elCounts = { fire: 0, water: 0, air: 0, earth: 0 };
    slots.forEach((s) => {
      if (elCounts[s.card.elementKey] !== undefined) elCounts[s.card.elementKey]++;
    });

    const elNames = {
      fire: "Lửa (Hành động)",
      water: "Nước (Cảm xúc)",
      air: "Khí (Tư duy)",
      earth: "Đất (Thực tế)"
    };

    const topEl = Object.entries(elCounts).sort((a, b) => b[1] - a[1])[0];
    const arcanaNote =
      majorsCount >= Math.ceil(slots.length / 2)
        ? "Nhiều lá Ẩn Chính: tình huống mang tính bước ngoặt lớn và bài học tâm thức quan trọng."
        : "Phần lớn là Ẩn Phụ: tình huống đời thường, bạn có nhiều quyền chủ động điều chỉnh qua hành động.";

    synthesisStats.innerHTML = `
      <div class="stat-box">
        <h4>Tỷ lệ Ẩn Chính / Ẩn Phụ</h4>
        <p><strong>${majorsCount}</strong> Ẩn Chính · <strong>${slots.length - majorsCount}</strong> Ẩn Phụ. ${arcanaNote}</p>
      </div>
      <div class="stat-box">
        <h4>Cân bằng 4 Nguyên tố</h4>
        <p>Lửa: ${elCounts.fire} · Nước: ${elCounts.water} · Khí: ${elCounts.air} · Đất: ${elCounts.earth}.<br>Nổi trội: <strong>${elNames[topEl[0]]}</strong>.</p>
      </div>
      <div class="stat-box">
        <h4>Chiều năng lượng</h4>
        <p><strong>${slots.length - revCount}</strong> lá Xuôi · <strong>${revCount}</strong> lá Ngược.${revCount > slots.length / 2 ? " Có nhiều năng lượng cần xử lý ở nội tâm hoặc tháo gỡ tắc nghẽn." : ""}</p>
      </div>
    `;

    synthesisDetails.innerHTML = slots
      .map((slot) => {
        const isRev = slot.orientation === "reversed";
        const reading = isRev ? slot.card.reversed : slot.card.upright;
        return `
          <div class="synth-item">
            <div class="synth-item-head">
              <h4>${slot.position.index}. ${escapeHtml(slot.position.title)} — ${escapeHtml(slot.card.nameVi)} (${escapeHtml(slot.card.nameEn)})</h4>
              <span class="el-pill el-${escapeHtml(slot.card.elementKey)}">${isRev ? "Ngược · Reversed" : "Xuôi · Upright"}</span>
            </div>
            <p><em>Vai trò vị trí:</em> ${escapeHtml(slot.position.meaning)}</p>
            <p><strong>Thông điệp:</strong> ${escapeHtml(reading.overview)}</p>
            <p><strong>Lời khuyên:</strong> ${escapeHtml(reading.advice)}</p>
          </div>
        `;
      })
      .join("");
  }

  // Initialize
  renderCardsGrid();
  renderJourney();
  updateDignityResult();
  renderNumerologyAndCourt();
  initSpreads();
})();
