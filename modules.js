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
    reading: null
  };

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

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
                <svg viewBox="0 0 36 36" width="38" height="38" fill="none" aria-hidden="true">
                  <circle cx="18" cy="18" r="15.5" stroke="currentColor" stroke-width="1.3"/>
                  <polygon points="18,4 21.8,14.2 32,18 21.8,21.8 18,32 14.2,21.8 4,18 14.2,14.2" stroke="currentColor" stroke-width="1.2"/>
                </svg>
                <span>Nhấp để lật lá ${slot.position.index}</span>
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
                <div class="card-plate-art">
                  <span class="card-numeral">${escapeHtml(slot.card.numeral)}</span>
                  <span class="suit-sigil suit-${escapeHtml(slot.card.suit)}">${getSuitSvg(slot.card.suit)}</span>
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

  function getDomainReading(card, orientation, domain) {
    const side = orientation === "reversed" ? card.reversed : card.upright;
    if (domain === "love") return side.love;
    if (domain === "career") return side.career;
    return side.overview;
  }

  function renderVerdict(mod) {
    const { slots, question } = state.reading;
    modVerdictPanel.hidden = false;

    verdictTitle.textContent = `Luận Giải: ${mod.title} (${slots.length} lá)`;
    verdictQuestion.textContent = `Câu hỏi: “${question}”`;

    // Big picture scan
    const majorsCount = slots.filter((s) => s.card.arcana === "major").length;
    const courtCount = slots.filter((s) => s.card.arcana === "minor" && s.card.number >= 11).length;
    const revCount = slots.filter((s) => s.orientation === "reversed").length;

    const elCounts = { fire: 0, water: 0, air: 0, earth: 0 };
    slots.forEach((s) => {
      if (elCounts[s.card.elementKey] !== undefined) elCounts[s.card.elementKey]++;
    });

    const elLabels = {
      fire: "Lửa (Hành động & Đam mê)",
      water: "Nước (Cảm xúc & Trực giác)",
      air: "Khí (Lý trí & Giao tiếp)",
      earth: "Đất (Thực tế & Tiền bạc)"
    };
    const dominantEl = Object.entries(elCounts).sort((a, b) => b[1] - a[1])[0];

    let missingInsight = "";
    if (slots.length >= 3) {
      if (mod.id === "love" && elCounts.water === 0) {
        missingInsight = "Vắng mặt bộ Cốc (Nước): hai người đang xử lý kết nối bằng lý trí, trách nhiệm hoặc hành động thực tế nhiều hơn là sự mềm mại cảm xúc.";
      } else if ((mod.id === "career" || mod.id === "finance") && elCounts.earth === 0) {
        missingInsight = "Vắng mặt bộ Tiền (Đất): có nhiều ý tưởng, cảm xúc hoặc suy tính, nhưng cần chuyển nhanh sang kế hoạch con số và hành động cụ thể.";
      } else if (elCounts.air === 0) {
        missingInsight = "Vắng mặt bộ Kiếm (Khí): tình huống đang đi theo cảm nhận hoặc thói quen — hãy dành thời gian phân tích khách quan trước khi chốt.";
      } else if (elCounts.fire === 0) {
        missingInsight = "Vắng mặt bộ Gậy (Lửa): thiếu xung lực hành động táo bạo; tiến độ có xu hướng chậm hoặc thụ động chờ đợi.";
      }
    }

    const arcanaVerdict =
      majorsCount >= Math.ceil(slots.length / 2)
        ? "Chứa nhiều lá Ẩn Chính: đây là bài học lớn hoặc bước ngoặt quan trọng cần nhìn nhận sâu sắc, không nên xử lý vội vàng."
        : "Phần lớn là lá Ẩn Phụ: tình huống hoàn toàn nằm trong tầm kiểm soát thực tế nếu bạn chủ động điều chỉnh.";

    const courtNote =
      courtCount >= 2
        ? ` Xuất hiện ${courtCount} lá Hoàng Gia cho thấy vấn đề chịu ảnh hưởng lớn từ tính cách hoặc sự tham gia của những người cụ thể.`
        : "";

    verdictBigPicture.innerHTML = `
      <div class="stat-box">
        <h4>1. Khung Ẩn Chính / Ẩn Phụ</h4>
        <p><strong>${majorsCount}</strong> Ẩn Chính · <strong>${slots.length - majorsCount}</strong> Ẩn Phụ. ${arcanaVerdict}${courtNote}</p>
      </div>
      <div class="stat-box">
        <h4>2. Cân Bằng 4 Nguyên Tố</h4>
        <p>Lửa: ${elCounts.fire} · Nước: ${elCounts.water} · Khí: ${elCounts.air} · Đất: ${elCounts.earth}.<br>Nổi trội: <strong>${elLabels[dominantEl[0]]}</strong>.</p>
      </div>
      <div class="stat-box">
        <h4>3. Điểm Mù &amp; Chiều Lá</h4>
        <p><strong>${slots.length - revCount}</strong> Xuôi · <strong>${revCount}</strong> Ngược. ${missingInsight || "Các nguyên tố phân bổ tương đối hài hòa."}</p>
      </div>
    `;

    // Build causal narrative verdict
    const s0 = slots[0];
    const last = slots[slots.length - 1];
    const s0Phrase = `${s0.card.nameVi} (${s0.orientation === "reversed" ? "Ngược" : "Xuôi"})`;
    const lastPhrase = `${last.card.nameVi} (${last.orientation === "reversed" ? "Ngược" : "Xuôi"})`;
    const s0Kw = (s0.orientation === "reversed" ? s0.card.keywordsRev : s0.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
    const lastKw = (last.orientation === "reversed" ? last.card.keywordsRev : last.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
    const finalAdvice = (last.orientation === "reversed" ? last.card.reversed.advice : last.card.upright.advice);

    let storyParagraph = "";
    if (slots.length === 1) {
      storyParagraph = `Hôm nay năng lượng chủ đạo xoay quanh lá <strong>${escapeHtml(s0Phrase)}</strong> với trọng tâm là <em>${escapeHtml(s0Kw)}</em>. ${escapeHtml(getDomainReading(s0.card, s0.orientation, mod.domain))}`;
    } else if (mod.id === "decision") {
      const a2 = slots[2];
      const b2 = slots[4];
      const aKw = (a2.orientation === "reversed" ? a2.card.keywordsRev : a2.card.keywordsUp).slice(0, 2).join(", ").toLowerCase();
      const bKw = (b2.orientation === "reversed" ? b2.card.keywordsRev : b2.card.keywordsUp).slice(0, 2).join(", ").toLowerCase();
      storyParagraph = `Gốc rễ của ngã rẽ này nằm ở <strong>${escapeHtml(s0Phrase)}</strong> (<em>${escapeHtml(s0Kw)}</em>). Nếu nghiêng về <strong>Phương án A</strong>, kết quả hướng tới <strong>${escapeHtml(a2.card.nameVi)}</strong> (<em>${escapeHtml(aKw)}</em>); còn nếu chọn <strong>Phương án B</strong>, đích đến mang sắc thái <strong>${escapeHtml(b2.card.nameVi)}</strong> (<em>${escapeHtml(bKw)}</em>). Hãy đối chiếu xem kết quả nào khớp hơn với giá trị dài hạn của bạn.`;
    } else {
      const mid = slots[1];
      const midPhrase = `${mid.card.nameVi} (${mid.orientation === "reversed" ? "Ngược" : "Xuôi"})`;
      const midKw = (mid.orientation === "reversed" ? mid.card.keywordsRev : mid.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
      storyParagraph = `Khởi điểm từ <strong>${escapeHtml(s0.position.title)}</strong> với lá <strong>${escapeHtml(s0Phrase)}</strong> (<em>${escapeHtml(s0Kw)}</em>), dòng năng lượng đi qua điểm nhấn tại <strong>${escapeHtml(mid.position.title)}</strong> là <strong>${escapeHtml(midPhrase)}</strong> (<em>${escapeHtml(midKw)}</em>), và mở ra xu hướng ở vị trí cuối cùng <strong>${escapeHtml(lastPhrase)}</strong> (<em>${escapeHtml(lastKw)}</em>).`;
    }

    verdictNarrative.innerHTML = `
      <h3>Lời Phán Kết Nối Câu Chuyện</h3>
      <p>${storyParagraph}</p>
      <p class="verdict-action"><strong>Bước hành động gợi ý ngay:</strong> ${escapeHtml(finalAdvice)}</p>
    `;

    // Detailed per-position breakdown tailored to domain
    verdictPositions.innerHTML = slots
      .map((slot) => {
        const isRev = slot.orientation === "reversed";
        const domainText = getDomainReading(slot.card, slot.orientation, mod.domain);
        const advice = isRev ? slot.card.reversed.advice : slot.card.upright.advice;
        const kws = isRev ? slot.card.keywordsRev : slot.card.keywordsUp;
        return `
          <div class="synth-item">
            <div class="synth-item-head">
              <h4>${slot.position.index}. ${escapeHtml(slot.position.title)} — ${escapeHtml(slot.card.nameVi)} (${escapeHtml(slot.card.nameEn)})</h4>
              <span class="el-pill el-${escapeHtml(slot.card.elementKey)}">${isRev ? "Ngược · Reversed" : "Xuôi · Upright"}</span>
            </div>
            <p><em>Vai trò vị trí:</em> ${escapeHtml(slot.position.role)} · <em>Từ khóa:</em> ${escapeHtml(kws.slice(0, 4).join(", "))}</p>
            <p><strong>Luận giải theo chủ đề “${escapeHtml(mod.title)}”:</strong> ${escapeHtml(domainText)}</p>
            <p><strong>Lời khuyên:</strong> ${escapeHtml(advice)}</p>
          </div>
        `;
      })
      .join("");

    modVerdictPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  renderModuleGrid();
  renderActiveModuleWorkspace();
})();
