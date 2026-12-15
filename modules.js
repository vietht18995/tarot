(() => {
  "use strict";

  const CARDS = window.TAROT_CARDS || [];

  const LIFE_MODULES = [
    {
      id: "daily",
      badge: "1 Lá · Nhanh mỗi sáng",
      title: "Định Hướng Trong Ngày",
      subtitle: "Năng lượng chủ đạo & việc cần ưu tiên hôm nay",
      domain: "overview",
      description: "Dùng vào đầu ngày hoặc trước một buổi làm việc quan trọng để nắm tâm thế tốt nhất và điều cần lưu ý.",
      presets: [
        "Năng lượng chủ đạo tôi cần nuôi dưỡng hôm nay là gì?",
        "Điều gì dễ làm tôi phân tâm hôm nay và tôi nên ứng xử thế nào?",
        "Cơ hội nhỏ nào tôi nên để mắt tới trong ngày hôm nay?"
      ],
      positions: [
        { index: 1, title: "Thông điệp & Tâm thế hôm nay", role: "Năng lượng cốt lõi dẫn dắt ngày của bạn" }
      ]
    },
    {
      id: "love",
      badge: "3 Lá · Tình cảm",
      title: "Tình Yêu & Kết Nối",
      subtitle: "Hiểu mình, hiểu người & hướng đi của mối quan hệ",
      domain: "love",
      description: "Soi chiếu động lực cảm xúc thật sự từ cả hai phía, tháo gỡ mập mờ hoặc tìm cách hâm nóng kết nối hiện tại.",
      presets: [
        "Cảm xúc thật và thái độ của người ấy với tôi hiện tại là gì?",
        "Điều gì đang cản trở sự gắn kết giữa hai chúng tôi và cách tháo gỡ là gì?",
        "Tôi cần điều chỉnh tâm thế gì để thu hút hoặc giữ gìn tình yêu lành mạnh?"
      ],
      positions: [
        { index: 1, title: "Tâm thế của bạn", role: "Điều bạn đang mang vào mối quan hệ lúc này" },
        { index: 2, title: "Năng lượng từ đối phương", role: "Cảm xúc, góc nhìn hoặc phản ứng thực tế của họ" },
        { index: 3, title: "Xu hướng & Lời khuyên kết nối", role: "Hướng phát triển tự nhiên và cách ứng xử tốt nhất" }
      ]
    },
    {
      id: "career",
      badge: "3 Lá · Sự nghiệp",
      title: "Công Việc & Sự Nghiệp",
      subtitle: "Thực trạng, điểm nghẽn & bước đi bứt phá",
      domain: "career",
      description: "Phù hợp khi cân nhắc đổi việc, xử lý áp lực công sở, chuẩn bị phỏng vấn hoặc tìm hướng phát triển chuyên môn.",
      presets: [
        "Thực trạng công việc hiện tại và bước đi khôn ngoan nhất trong 3 tháng tới là gì?",
        "Điểm nghẽn nào đang kìm hãm sự thăng tiến của tôi lúc này?",
        "Nếu chuyển hướng hoặc nhận dự án mới, tôi cần chuẩn bị điều gì?"
      ],
      positions: [
        { index: 1, title: "Thực trạng công việc", role: "Vị thế và năng lượng nghề nghiệp hiện tại" },
        { index: 2, title: "Thử thách / Điểm mù", role: "Rào cản cần tháo gỡ hoặc kỹ năng còn thiếu" },
        { index: 3, title: "Hành động đột phá", role: "Chiến lược thực tế để tạo chuyển biến tích cực" }
      ]
    },
    {
      id: "finance",
      badge: "3 Lá · Tiền bạc",
      title: "Tài Chính & Đầu Tư",
      subtitle: "Dòng tiền, rủi ro ẩn & chiến lược tích lũy",
      domain: "career",
      description: "Dùng khi cần rà soát thói quen tài chính, cân nhắc hợp tác làm ăn hoặc kiểm tra tính vững chắc của kế hoạch chi tiêu.",
      presets: [
        "Bức tranh dòng tiền hiện tại của tôi đang có lỗ hổng hoặc cơ hội nào?",
        "Tôi cần lưu ý rủi ro gì trước khi quyết định đầu tư hoặc hợp tác sắp tới?",
        "Thói quen tài chính nào sẽ giúp tôi ổn định hơn trong 6 tháng tới?"
      ],
      positions: [
        { index: 1, title: "Dòng tiền hiện tại", role: "Trạng thái nền tảng tài chính ngay lúc này" },
        { index: 2, title: "Rủi ro / Điểm cần cảnh giác", role: "Cạm bẫy chi tiêu hoặc yếu tố thiếu minh bạch" },
        { index: 3, title: "Chiến lược giữ & sinh lời", role: "Hướng quản trị nguồn lực an toàn và hiệu quả" }
      ]
    },
    {
      id: "decision",
      badge: "5 Lá · So sánh A vs B",
      title: "Đứng Trước Ngã Rẽ Quyết Định",
      subtitle: "Đặt lên bàn cân Phương án A và Phương án B",
      domain: "overview",
      description: "Khi phân vân giữa hai lựa chọn (đi hay ở, nhận job A hay job B, tiếp tục hay dừng lại), trải 5 lá giúp nhìn rõ hệ quả từng nhánh.",
      presets: [
        "So sánh diễn biến và kết quả tiềm năng nếu tôi chọn Phương án A so với Phương án B?",
        "Điều cốt lõi nhất tôi đang bỏ sót khi cân nhắc quyết định quan trọng này là gì?",
        "Lựa chọn nào phù hợp hơn với sự phát triển dài hạn của tôi trong 1 năm tới?"
      ],
      positions: [
        { index: 1, title: "Cốt lõi vấn đề", role: "Giá trị thật sự đang chi phối quyết định của bạn" },
        { index: 2, title: "Diễn biến Phương án A", role: "Trải nghiệm thực tế nếu chọn hướng A" },
        { index: 3, title: "Kết quả Phương án A", role: "Đích đến tiềm năng của lựa chọn A" },
        { index: 4, title: "Diễn biến Phương án B", role: "Trải nghiệm thực tế nếu chọn hướng B" },
        { index: 5, title: "Kết quả Phương án B", role: "Đích đến tiềm năng của lựa chọn B" }
      ]
    },
    {
      id: "healing",
      badge: "3 Lá · Nội tâm",
      title: "Gỡ Rối Bế Tắc & Chữa Lành",
      subtitle: "Nhìn rõ gốc rễ mệt mỏi, buông bỏ & phục hồi",
      domain: "overview",
      description: "Dành cho những lúc tâm trạng nặng nề, lo âu kéo dài hoặc cảm giác mắc kẹt mà chưa gọi tên được nguyên nhân.",
      presets: [
        "Gốc rễ thật sự khiến tôi cảm thấy mệt mỏi và bế tắc dạo gần đây là gì?",
        "Niềm tin hoặc thói quen nào tôi cần buông xuống để nhẹ lòng hơn?",
        "Bước tự chữa lành đơn giản và thiết thực nhất cho tôi tuần này là gì?"
      ],
      positions: [
        { index: 1, title: "Gốc rễ bế tắc", role: "Nguyên nhân sâu xa đang hút cạn năng lượng của bạn" },
        { index: 2, title: "Điều cần buông bỏ", role: "Ràng buộc hoặc kỳ vọng cũ nên đặt xuống" },
        { index: 3, title: "Ánh sáng phục hồi", role: "Hướng tự chăm sóc và lấy lại bình an" }
      ]
    },
    {
      id: "growth",
      badge: "3 Lá · Học tập",
      title: "Học Tập & Nâng Cấp Bản Thân",
      subtitle: "Thế mạnh sẵn có, kỹ năng cần trau dồi & lộ trình",
      domain: "career",
      description: "Hữu ích trước kỳ thi, kế hoạch học kỹ năng mới, chuyển ngành hoặc xây dựng thói quen kỷ luật cá nhân.",
      presets: [
        "Điểm mạnh tự nhiên nào của tôi đang chưa được khai thác hết?",
        "Kỹ năng hoặc tư duy nào tôi cần ưu tiên rèn giũa trong giai đoạn này?",
        "Cách học và thực hành hiệu quả nhất để tôi thấy tiến bộ rõ rệt là gì?"
      ],
      positions: [
        { index: 1, title: "Nền tảng sẵn có", role: "Tài nguyên và điểm mạnh bạn đã nắm trong tay" },
        { index: 2, title: "Bài học cần rèn", role: "Lỗ hổng kiến thức hoặc thói quen cần kỷ luật" },
        { index: 3, title: "Quả ngọt lộ trình", role: "Thành tựu đạt được nếu kiên trì đúng hướng" }
      ]
    },
    {
      id: "quarter",
      badge: "4 Lá · Toàn cảnh 90 ngày",
      title: "Tổng Quan 3 Tháng Tới",
      subtitle: "Nền tảng, thử thách, quý nhân & điểm đến 90 ngày",
      domain: "overview",
      description: "Bức tranh trung hạn 90 ngày giúp bạn chủ động đón sóng cơ hội và chuẩn bị tâm thế trước các thử thách.",
      presets: [
        "Bức tranh tổng thể và trọng tâm lớn nhất của tôi trong 3 tháng tới là gì?",
        "Thử thách nào tôi cần chuẩn bị tinh thần và nguồn lực hỗ trợ đến từ đâu?",
        "Tôi nên ưu tiên điều gì để khép lại 90 ngày tới một cách trọn vẹn?"
      ],
      positions: [
        { index: 1, title: "Nền tảng xuất phát", role: "Tài nguyên và trạng thái bước vào chu kỳ 90 ngày" },
        { index: 2, title: "Thử thách chính", role: "Bài kiểm tra bản lĩnh hoặc biến động cần vượt qua" },
        { index: 3, title: "Nguồn lực hỗ trợ", role: "Quý nhân, thói quen tốt hoặc cơ hội nâng đỡ bạn" },
        { index: 4, title: "Kết quả sau 90 ngày", role: "Thành quả nếu bạn chủ động đi theo lời khuyên" }
      ]
    }
  ];

  const state = {
    activeModuleId: "love",
    deck: localStorage.getItem("tarot_deck") || "soimoi",
    reading: null
  };

  function cardImgUrl(card) {
    return `images/decks/${state.deck}/${card.id}.webp`;
  }

  function deckBackUrl() {
    return `images/decks/${state.deck}/back.webp`;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  // Deck selector
  const deckSelect = document.getElementById("deckSelect");
  if (deckSelect) {
    deckSelect.value = state.deck;
    deckSelect.addEventListener("change", () => {
      state.deck = deckSelect.value;
      localStorage.setItem("tarot_deck", state.deck);
      if (state.reading) renderBoard();
    });
  }

  // Theme toggle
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

  applyTheme(localStorage.getItem("tarot_theme") || "light");
  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Elements
  const moduleGrid = document.getElementById("moduleGrid");
  const activeModuleTag = document.getElementById("activeModuleTag");
  const activeModuleTitle = document.getElementById("activeModuleTitle");
  const activeModuleDesc = document.getElementById("activeModuleDesc");
  const activePositionsPreview = document.getElementById("activePositionsPreview");
  const modQuestionInput = document.getElementById("modQuestionInput");
  const modQuestionPresets = document.getElementById("modQuestionPresets");
  const modAllowReversed = document.getElementById("modAllowReversed");
  const modDrawBtn = document.getElementById("modDrawBtn");
  const modRevealAllBtn = document.getElementById("modRevealAllBtn");
  const modPlaceholder = document.getElementById("modPlaceholder");
  const modBoard = document.getElementById("modBoard");
  const modVerdictPanel = document.getElementById("modVerdictPanel");
  const verdictTitle = document.getElementById("verdictTitle");
  const verdictQuestion = document.getElementById("verdictQuestion");
  const verdictBigPicture = document.getElementById("verdictBigPicture");
  const verdictNarrative = document.getElementById("verdictNarrative");
  const verdictPositions = document.getElementById("verdictPositions");

  function renderModuleGrid() {
    moduleGrid.innerHTML = LIFE_MODULES.map((m) => {
      const active = m.id === state.activeModuleId;
      return `
        <button
          type="button"
          class="module-card ${active ? "is-selected" : ""}"
          data-module-id="${escapeHtml(m.id)}"
          role="radio"
          aria-checked="${active}"
        >
          <span class="module-badge">${escapeHtml(m.badge)}</span>
          <h3>${escapeHtml(m.title)}</h3>
          <p>${escapeHtml(m.subtitle)}</p>
        </button>
      `;
    }).join("");
  }

  function renderActiveModuleWorkspace() {
    const mod = LIFE_MODULES.find((m) => m.id === state.activeModuleId) || LIFE_MODULES[0];
    activeModuleTag.textContent = `Bước 2 · Module đang chọn (${mod.badge})`;
    activeModuleTitle.textContent = mod.title;
    activeModuleDesc.textContent = mod.description;

    activePositionsPreview.innerHTML = mod.positions
      .map(
        (p) => `
        <div class="pos-pill">
          <strong>${p.index}. ${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.role)}</span>
        </div>
      `
      )
      .join("");

    modQuestionPresets.innerHTML = mod.presets
      .map((q) => `<button type="button" class="preset-chip" data-q="${escapeHtml(q)}">${escapeHtml(q)}</button>`)
      .join("");

    modQuestionInput.value = mod.presets[0];
  }

  moduleGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".module-card");
    if (!card) return;
    state.activeModuleId = card.dataset.moduleId;
    state.reading = null;
    modBoard.hidden = true;
    modPlaceholder.hidden = false;
    modRevealAllBtn.hidden = true;
    modVerdictPanel.hidden = true;
    renderModuleGrid();
    renderActiveModuleWorkspace();
    document.getElementById("moduleWorkspace").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  modQuestionPresets.addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-chip");
    if (!btn) return;
    modQuestionInput.value = btn.dataset.q;
  });

  function shuffleDeck() {
    const copy = [...CARDS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function drawCardsForModule() {
    const mod = LIFE_MODULES.find((m) => m.id === state.activeModuleId) || LIFE_MODULES[0];
    const deck = shuffleDeck();
    const useReversed = modAllowReversed.checked;

    const slots = mod.positions.map((pos, idx) => ({
      position: pos,
      card: deck[idx],
      orientation: useReversed && Math.random() < 0.35 ? "reversed" : "upright",
      revealed: false
    }));

    state.reading = {
      module: mod,
      question: modQuestionInput.value.trim() || mod.presets[0],
      slots
    };

    modPlaceholder.hidden = true;
    modBoard.hidden = false;
    modRevealAllBtn.hidden = false;
    modVerdictPanel.hidden = true;
    renderBoard();
  }

  function renderBoard() {
    const { slots, module } = state.reading;
    modBoard.innerHTML = slots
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
                <span class="slot-back-cta">Nhấp để lật lá ${slot.position.index}</span>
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
            <div class="slot-revealed-static ${isRev ? "is-reversed" : ""}">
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
            </div>
          </div>
        `;
      })
      .join("");

    if (slots.every((s) => s.revealed)) {
      modRevealAllBtn.hidden = true;
      renderVerdict(module);
    }
  }

  modBoard.addEventListener("click", (e) => {
    const backBtn = e.target.closest(".slot-back");
    if (!backBtn) return;
    const idx = Number(backBtn.dataset.slotIdx);
    state.reading.slots[idx].revealed = true;
    renderBoard();
  });

  modDrawBtn.addEventListener("click", drawCardsForModule);
  modRevealAllBtn.addEventListener("click", () => {
    if (!state.reading) return;
    state.reading.slots.forEach((s) => {
      s.revealed = true;
    });
    renderBoard();
  });

  function renderVerdict(mod) {
    const { slots, question } = state.reading;
    modVerdictPanel.hidden = false;

    const result = window.TarotInterpreter.synthesizeReading({
      question,
      spreadTitle: `Module: ${mod.title}`,
      slots,
      domainHint: mod.domain
    });

    verdictTitle.textContent = `Luận Giải: ${mod.title} (${slots.length} lá)`;
    verdictQuestion.textContent = result.questionLine;
    verdictNarrative.innerHTML = result.directAnswerHtml;
    verdictBigPicture.innerHTML = result.bigPictureHtml;
    verdictPositions.innerHTML = result.positionsHtml;

    modVerdictPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  renderModuleGrid();
  renderActiveModuleWorkspace();
})();
