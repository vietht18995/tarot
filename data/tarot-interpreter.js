(() => {
  "use strict";

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  function esc(str) {
    return String(str || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function analyzeQuestion(question, domainHint = "overview") {
    const q = norm(question);

    let topic = "general";
    if (/(tai loc|tien bac|tien|loc|thu nhap|dau tu|chung khoan|crypto|coin|no nan|mua ban|buon ban|kinh doanh|thuong|luong|giau|chi tieu|tai chinh|lam an|loi nhuan|von|doanh thu)/.test(q)) {
      topic = "finance";
    } else if (/(yeu|tinh cam|tinh duyen|nguoi ay|nguoi yeu|crush|vo|chong|chia tay|quay lai|ket hon|cuoi|doc than|hen ho|moi quan he|tinh yeu)/.test(q)) {
      topic = "love";
    } else if (/(cong viec|su nghiep|nghe nghiep|job|phong van|sep|dong nghiep|du an|thang chuc|nghi viec|hoc tap|thi cu|on thi|di lam|cong ty|viec lam)/.test(q)) {
      topic = "career";
    } else if (/(suc khoe|met moi|giac ngu|benh|tinh than|binh an|ap luc|stress|lo au|chua lanh|hoi phuc)/.test(q)) {
      topic = "health";
    } else if (/(co nen|nen chon|phuong an|quyet dinh|di hay o|hay la)/.test(q)) {
      topic = "decision";
    } else if (domainHint === "love") {
      topic = "love";
    } else if (domainHint === "career") {
      topic = "career";
    }

    let timeframe = "general";
    if (/(hom nay|ngay hom nay|sang nay|chieu nay|toi nay|trong ngay|ngay mai)/.test(q)) {
      timeframe = "today";
    } else if (/(tuan nay|tuan toi|thang nay|sap toi|gan day)/.test(q)) {
      timeframe = "short";
    } else if (/(nam nay|3 thang|6 thang|90 ngay|lau dai|tuong lai)/.test(q)) {
      timeframe = "long";
    }

    const topicLabels = {
      finance: "Tài lộc & Dòng tiền",
      love: "Tình cảm & Kết nối",
      career: "Công việc & Sự nghiệp",
      health: "Sức khỏe & Tinh thần",
      decision: "Lựa chọn & Quyết định",
      general: "Tổng quan cuộc sống"
    };

    const timeframeLabels = {
      today: "trong ngày hôm nay",
      short: "trong thời gian ngắn sắp tới",
      long: "trong chặng đường dài hạn",
      general: "ở giai đoạn hiện tại"
    };

    const domainFacet =
      topic === "love" ? "love" : topic === "finance" || topic === "career" ? "career" : "overview";

    return {
      topic,
      topicLabel: topicLabels[topic],
      timeframe,
      timeframeLabel: timeframeLabels[timeframe],
      domainFacet
    };
  }

  function getCardSignal(card, orientation) {
    const yn = norm(card.yesNo || "");
    const isRev = orientation === "reversed";

    if (!isRev) {
      if (yn.startsWith("co")) {
        return { level: "positive", label: "Thuận lợi · Tín hiệu mở", css: "signal-positive" };
      }
      if (yn.startsWith("khong")) {
        return { level: "challenging", label: "Thử thách · Cần thận trọng", css: "signal-challenging" };
      }
      return { level: "cautious", label: "Trung tính · Cần quan sát", css: "signal-cautious" };
    }

    // Reversed card nuance
    if (["major-13-death", "major-16-the-tower", "swords-10-ten", "swords-08-eight", "swords-09-nine", "major-15-the-devil"].includes(card.id)) {
      return { level: "cautious", label: "Chuyển hóa · Đang tháo gỡ", css: "signal-cautious" };
    }
    if (yn.startsWith("co")) {
      return { level: "cautious", label: "Chậm nhịp · Có lực cản nhẹ", css: "signal-cautious" };
    }
    return { level: "challenging", label: "Tắc nghẽn · Cần điều chỉnh", css: "signal-challenging" };
  }

  function getTopicElementInsight(elKey, isRev, topic) {
    if (topic === "finance") {
      const map = {
        fire: isRev
          ? "Thuộc nguyên tố Lửa ở chiều Ngược: tài lộc hôm nay dễ bị chậm một nhịp hoặc hao hụt do hứng chi tiêu bốc đồng. Tin tiền bạc/khách hàng có thể đến trễ hơn dự kiến."
          : "Thuộc nguyên tố Lửa (hành động nhanh): cơ hội tài lộc đến từ sự chủ động chào hàng, nắm bắt kèo nhanh hoặc triển khai ý tưởng mới.",
        water: isRev
          ? "Thuộc nguyên tố Nước ở chiều Ngược: dễ tiêu tiền theo tâm trạng hoặc hụt hẫng vì kỳ vọng tài chính chưa khớp thực tế."
          : "Thuộc nguyên tố Nước: dòng tiền thuận nhờ quan hệ thiện cảm, sự khéo léo ngoại giao hoặc trực giác nhạy bén.",
        air: isRev
          ? "Thuộc nguyên tố Khí ở chiều Ngược: thông tin tiền bạc, điều khoản hoặc tính toán dễ có điểm mù; tránh ký kết hay xuống tiền vội."
          : "Thuộc nguyên tố Khí: tài chính sáng rõ nhờ phân tích kỹ lưỡng, chốt điều khoản minh bạch và thương lượng sắc bén.",
        earth: isRev
          ? "Thuộc nguyên tố Đất ở chiều Ngược: dòng tiền hơi chững hoặc mất cân đối thu–chi; cần siết chặt ngân sách thực tế."
          : "Thuộc nguyên tố Đất (vượng tài nhất): tiền bạc có nền tảng vững, dễ thu hoạch thành quả hữu hình hoặc giữ tiền rất chắc."
      };
      return map[elKey] || "";
    }

    if (topic === "love") {
      const map = {
        fire: isRev
          ? "Nguyên tố Lửa (Ngược): cảm xúc dễ nóng vội, hụt nhiệt hoặc thiếu kiên nhẫn lắng nghe đối phương."
          : "Nguyên tố Lửa: sức hút chủ động, nhiệt huyết và sự hào hứng làm mối quan hệ ấm lên nhanh.",
        water: isRev
          ? "Nguyên tố Nước (Ngược): cảm xúc bị dồn nén, dễ tự ái hoặc hiểu lầm mà không nói thẳng."
          : "Nguyên tố Nước: sự đồng cảm, dịu dàng và kết nối cảm xúc sâu sắc đang dẫn dắt câu chuyện.",
        air: isRev
          ? "Nguyên tố Khí (Ngược): giao tiếp lệch nhịp, suy nghĩ quá nhiều (overthinking) hoặc lời nói vô tình sắc cạnh."
          : "Nguyên tố Khí: cần đối thoại thẳng thắn, rõ ràng và tôn trọng ranh giới trí tuệ của nhau.",
        earth: isRev
          ? "Nguyên tố Đất (Ngược): thiếu sự đầu tư thời gian thực tế cho nhau hoặc đang quá cứng nhắc, giữ kẽ."
          : "Nguyên tố Đất: tình cảm thể hiện qua hành động quan tâm cụ thể, an toàn và bền bỉ."
      };
      return map[elKey] || "";
    }

    if (topic === "career") {
      const map = {
        fire: isRev
          ? "Nguyên tố Lửa (Ngược): dễ tụt động lực, làm việc dàn trải hoặc trễ tiến độ vì thiếu tập trung."
          : "Nguyên tố Lửa: tinh thần tiên phong, dám nhận việc khó và tạo dấu ấn cá nhân rõ nét.",
        water: isRev
          ? "Nguyên tố Nước (Ngược): tâm trạng cá nhân ảnh hưởng đến hiệu suất, dễ nản lòng khi gặp góp ý."
          : "Nguyên tố Nước: lợi thế nằm ở sự khéo léo phối hợp con người và trực giác nắm bắt tình huống.",
        air: isRev
          ? "Nguyên tố Khí (Ngược): kế hoạch dễ rối thông tin, giao tiếp công sở dễ hiểu sai ý nhau."
          : "Nguyên tố Khí: thế mạnh tư duy chiến lược, lập luận logic và xử lý vấn đề nhanh gọn.",
        earth: isRev
          ? "Nguyên tố Đất (Ngược): khâu thực thi chi tiết hoặc quản lý nguồn lực đang lỏng lẻo."
          : "Nguyên tố Đất: tiến độ chắc chắn, tay nghề vững và kết quả đo đếm được rõ ràng."
      };
      return map[elKey] || "";
    }

    if (topic === "health") {
      const map = {
        fire: isRev ? "Năng lượng thể chất có dấu hiệu hụt hơi, tránh làm việc quá sức." : "Sinh lực dồi dào, hợp vận động thể chất nhẹ.",
        water: isRev ? "Cảm xúc tích tụ dễ gây mệt mỏi tinh thần; cần ngủ đủ và giải tỏa nhẹ nhàng." : "Trạng thái tinh thần dịu êm, thuận lợi cho nghỉ ngơi và chữa lành.",
        air: isRev ? "Đầu óc căng thẳng vì suy nghĩ quá mức; cần giảm tin tức và thả lỏng tâm trí." : "Tinh thần tỉnh táo, minh mẫn.",
        earth: isRev ? "Cần chú ý nhịp sinh hoạt, ăn uống điều độ hơn." : "Cơ thể ổn định, nền tảng sức khỏe vững vàng."
      };
      return map[elKey] || "";
    }

    return "";
  }

  function adaptAdviceForTimeframe(advice, topic, timeframe, isRev) {
    if (timeframe === "today") {
      if (topic === "finance") {
        return isRev
          ? "Hôm nay nên giữ chặt ví tiền, kiểm tra kỹ các khoản chi nhỏ và chưa vội chốt giao dịch hay nghe theo lời rủ rê kiếm tiền nhanh; nếu tin tài chính chưa về kịp, cứ bình tĩnh xử lý từng đầu việc."
          : "Hôm nay hãy chủ động nắm bắt cơ hội công việc/kinh doanh nhỏ xuất hiện trước mắt, đồng thời ghi chép rõ thu–chi để giữ trọn lộc lá.";
      }
      return `Áp dụng cho hôm nay: ${advice}`;
    }
    if (topic === "finance" && isRev) {
      return `${advice} Về tài chính, ưu tiên bảo toàn dòng tiền và kiểm chứng kỹ thông tin trước khi chi hoặc đầu tư.`;
    }
    return advice;
  }

  function getMissingElementInsight(els, topic, slotCount) {
    if (slotCount < 2) return "";
    if ((topic === "love") && els.water === 0) {
      return "Điểm mù đáng chú ý: Trải bài vắng mặt hoàn toàn bộ Cốc (Nước) — hai người đang tương tác qua lý trí, trách nhiệm hoặc hành động thực tế nhiều hơn là chia sẻ cảm xúc mềm mại.";
    }
    if ((topic === "finance" || topic === "career") && els.earth === 0) {
      return "Điểm mù đáng chú ý: Vắng mặt bộ Tiền (Đất) — đang có nhiều ý tưởng, cảm xúc hoặc suy tính, nhưng cần chuyển nhanh sang con số, ngân sách và kế hoạch thực thi cụ thể.";
    }
    if (els.air === 0 && slotCount >= 3) {
      return "Góc nhìn bổ sung: Vắng bộ Kiếm (Khí) cho thấy bạn đang thiên về cảm nhận hoặc thói quen; nên dành thêm một bước rà soát dữ kiện khách quan.";
    }
    if (els.fire === 0 && slotCount >= 3) {
      return "Góc nhìn bổ sung: Vắng bộ Gậy (Lửa) báo hiệu nhịp độ đang khá chậm hoặc thụ động, cần thêm một cú hích chủ động.";
    }
    return "";
  }

  function getRankOrNumberInsight(slots) {
    const notes = [];
    const courts = slots.filter((s) => s.card.arcana === "minor" && s.card.number >= 11);
    if (courts.length >= 2) {
      notes.push(`Xuất hiện ${courts.length} lá Hoàng Gia cho thấy vấn đề chịu tác động rõ từ tính cách hoặc vai trò của những người cụ thể xung quanh.`);
    } else if (slots.length === 1 && courts.length === 1) {
      const num = slots[0].card.number;
      if (num === 11) notes.push("Tiểu Đồng (Page) tượng trưng cho tin tức mới, cơ hội nhỏ đang chớm hoặc tâm thế học việc.");
      if (num === 12) notes.push("Kỵ Sĩ (Knight) tượng trưng cho sự dịch chuyển nhanh, hành động hoặc người mang thông điệp tới.");
      if (num === 13) notes.push("Hoàng Hậu (Queen) tượng trưng cho sự thấu hiểu, nuôi dưỡng và làm chủ từ bên trong.");
      if (num === 14) notes.push("Nhà Vua (King) tượng trưng cho quyền kiểm soát, tầm nhìn chiến lược và sự chín chắn.");
    }

    const numCounts = {};
    slots.forEach((s) => {
      if (s.card.arcana === "minor") {
        numCounts[s.card.number] = (numCounts[s.card.number] || 0) + 1;
      }
    });
    const repeated = Object.entries(numCounts).find(([, count]) => count >= 2);
    if (repeated) {
      const n = Number(repeated[0]);
      const meaning =
        n === 1 ? "làn sóng khởi đầu mới" :
        n <= 4 ? "giai đoạn đặt nền móng và lựa chọn" :
        n === 5 ? "giai đoạn biến động, thử thách cần thích nghi" :
        n <= 8 ? "quá trình đánh giá, kỷ luật và dịch chuyển" :
        "giai đoạn chạm đỉnh hoặc khép lại chu kỳ cũ";
      notes.push(`Lặp số ${n === 1 ? "Ace" : n} nhiều lần nhấn mạnh ${meaning}.`);
    }
    return notes.join(" ");
  }

  function synthesizeReading({ question, spreadTitle, slots, domainHint = "overview" }) {
    const ctx = analyzeQuestion(question, domainHint);
    const majors = slots.filter((s) => s.card.arcana === "major").length;
    const revs = slots.filter((s) => s.orientation === "reversed").length;

    const els = { fire: 0, water: 0, air: 0, earth: 0 };
    slots.forEach((s) => {
      if (els[s.card.elementKey] !== undefined) els[s.card.elementKey]++;
    });

    const elNames = {
      fire: "Lửa (Hành động)",
      water: "Nước (Cảm xúc)",
      air: "Khí (Tư duy)",
      earth: "Đất (Thực tế)"
    };
    const topEl = Object.entries(els).sort((a, b) => b[1] - a[1])[0];

    const s0 = slots[0];
    const last = slots[slots.length - 1];
    const lastSignal = getCardSignal(last.card, last.orientation);
    const lastIsRev = last.orientation === "reversed";
    const lastFacet = (lastIsRev ? last.card.reversed : last.card.upright)[ctx.domainFacet];
    const lastAdvice = adaptAdviceForTimeframe(
      lastIsRev ? last.card.reversed.advice : last.card.upright.advice,
      ctx.topic,
      ctx.timeframe,
      lastIsRev
    );

    const missingInsight = getMissingElementInsight(els, ctx.topic, slots.length);
    const patternNote = getRankOrNumberInsight(slots);

    let directAnswerHtml = "";
    if (slots.length === 1) {
      const isRev = s0.orientation === "reversed";
      const kws = (isRev ? s0.card.keywordsRev : s0.card.keywordsUp).slice(0, 3).join(", ").toLowerCase();
      const elInsight = getTopicElementInsight(s0.card.elementKey, isRev, ctx.topic);
      const cardFacet = (isRev ? s0.card.reversed : s0.card.upright)[ctx.domainFacet];
      const signal = getCardSignal(s0.card, s0.orientation);

      directAnswerHtml = `
        <div class="verdict-top-row">
          <span class="verdict-topic-pill">${esc(ctx.topicLabel)}</span>
          <span class="verdict-signal ${signal.css}">${esc(signal.label)}</span>
        </div>
        <h3>Lời Phán Trực Tiếp Cho Câu Hỏi Của Bạn</h3>
        <p><strong>Tóm tắt ${esc(ctx.timeframeLabel)}:</strong> Lá <strong>${esc(s0.card.nameVi)} (${esc(s0.card.nameEn)} · ${isRev ? "Ngược" : "Xuôi"})</strong> mang năng lượng <em>${esc(kws)}</em>. ${esc(elInsight)}</p>
        <p><strong>Chi tiết theo chủ đề:</strong> ${esc(cardFacet)}${patternNote ? " " + esc(patternNote) : ""}</p>
        <p class="verdict-action"><strong>Nên làm ngay:</strong> ${esc(lastAdvice)}</p>
        <p class="verdict-tip">💡 <em>Mẹo đọc sâu:</em> Rút 1 lá cho biết năng lượng chủ đạo. Nếu muốn biết <strong>nguyên nhân gốc</strong> và <strong>cách xoay chuyển cụ thể</strong>, hãy thử trải 3 lá theo đúng chủ đề này.</p>
      `;
    } else {
      const s0Kw = (s0.orientation === "reversed" ? s0.card.keywordsRev : s0.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
      const mid = slots[1];
      const midKw = (mid.orientation === "reversed" ? mid.card.keywordsRev : mid.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
      const lastKw = (lastIsRev ? last.card.keywordsRev : last.card.keywordsUp).slice(0, 2).join(" & ").toLowerCase();
      const lastElInsight = getTopicElementInsight(last.card.elementKey, lastIsRev, ctx.topic);

      let story = "";
      if (slots.length === 5 && /phuong an a/i.test(norm(slots[1].position.title || ""))) {
        const aRes = slots[2];
        const bRes = slots[4];
        const aKw = (aRes.orientation === "reversed" ? aRes.card.keywordsRev : aRes.card.keywordsUp).slice(0, 2).join(", ").toLowerCase();
        const bKw = (bRes.orientation === "reversed" ? bRes.card.keywordsRev : bRes.card.keywordsUp).slice(0, 2).join(", ").toLowerCase();
        story = `Gốc rễ quyết định nằm ở <strong>${esc(s0.card.nameVi)}</strong> (<em>${esc(s0Kw)}</em>). Nếu chọn <strong>Phương án A</strong>, kết quả hướng tới <strong>${esc(aRes.card.nameVi)}</strong> (<em>${esc(aKw)}</em>); còn nếu chọn <strong>Phương án B</strong>, đích đến mang sắc thái <strong>${esc(bRes.card.nameVi)}</strong> (<em>${esc(bKw)}</em>).`;
      } else {
        story = `Với chủ đề <strong>${esc(ctx.topicLabel)}</strong> (${esc(ctx.timeframeLabel)}), trải bài bắt đầu từ <strong>${esc(s0.position.title)}</strong> là <strong>${esc(s0.card.nameVi)} (${s0.orientation === "reversed" ? "Ngược" : "Xuôi"})</strong> (<em>${esc(s0Kw)}</em>), đi qua điểm nhấn ở <strong>${esc(mid.position.title)}</strong> là <strong>${esc(mid.card.nameVi)}</strong> (<em>${esc(midKw)}</em>), và dẫn tới kết cục/hướng đi tại <strong>${esc(last.position.title)}</strong> là <strong>${esc(last.card.nameVi)} (${lastIsRev ? "Ngược" : "Xuôi"})</strong> (<em>${esc(lastKw)}</em>).`;
      }

      directAnswerHtml = `
        <div class="verdict-top-row">
          <span class="verdict-topic-pill">${esc(ctx.topicLabel)}</span>
          <span class="verdict-signal ${lastSignal.css}">${esc(lastSignal.label)}</span>
        </div>
        <h3>Lời Phán Kết Nối Câu Chuyện</h3>
        <p>${story}</p>
        <p><strong>Kết luận trọng tâm:</strong> ${esc(lastElInsight)} ${esc(lastFacet)}${patternNote ? " " + esc(patternNote) : ""}</p>
        <p class="verdict-action"><strong>Bước hành động gợi ý:</strong> ${esc(lastAdvice)}</p>
      `;
    }

    const arcanaNote =
      majors >= Math.ceil(slots.length / 2)
        ? "Nhiều lá Ẩn Chính: tình huống có tính bước ngoặt lớn, bài học quan trọng ít thay đổi bằng tiểu xảo."
        : "Phần lớn là Ẩn Phụ: tình huống đời thường, bạn có nhiều quyền chủ động xoay chuyển.";

    const bigPictureHtml = `
      <div class="stat-box">
        <h4>1. Chủ đề &amp; Tỷ lệ Ẩn Chính</h4>
        <p>Nhận diện: <strong>${esc(ctx.topicLabel)}</strong>.<br><strong>${majors}</strong> Ẩn Chính · <strong>${slots.length - majors}</strong> Ẩn Phụ. ${arcanaNote}</p>
      </div>
      <div class="stat-box">
        <h4>2. Cân bằng 4 Nguyên tố</h4>
        <p>Lửa: ${els.fire} · Nước: ${els.water} · Khí: ${els.air} · Đất: ${els.earth}.<br>Nổi trội: <strong>${elNames[topEl[0]]}</strong>.</p>
      </div>
      <div class="stat-box">
        <h4>3. Chiều lá &amp; Điểm mù</h4>
        <p><strong>${slots.length - revs}</strong> Xuôi · <strong>${revs}</strong> Ngược. ${esc(missingInsight || (revs > slots.length / 2 ? "Nhiều lá ngược nhắc bạn chậm lại tháo gỡ nội tâm hoặc kiểm tra rào cản trước khi tiến tiếp." : "Các yếu tố phân bổ tương đối cân bằng."))}</p>
      </div>
    `;

    const positionsHtml = slots
      .map((slot) => {
        const isRev = slot.orientation === "reversed";
        const side = isRev ? slot.card.reversed : slot.card.upright;
        const kws = isRev ? slot.card.keywordsRev : slot.card.keywordsUp;
        const topicText = side[ctx.domainFacet];
        const advice = adaptAdviceForTimeframe(side.advice, ctx.topic, ctx.timeframe, isRev);
        const elTip = getTopicElementInsight(slot.card.elementKey, isRev, ctx.topic);
        const posRole = slot.position.role || slot.position.meaning || "";

        return `
          <div class="synth-item">
            <div class="synth-item-head">
              <h4>${slot.position.index}. ${esc(slot.position.title)} — ${esc(slot.card.nameVi)} (${esc(slot.card.nameEn)})</h4>
              <span class="el-pill el-${esc(slot.card.elementKey)}">${isRev ? "Ngược · Reversed" : "Xuôi · Upright"}</span>
            </div>
            <p><em>Vai trò vị trí:</em> ${esc(posRole)} · <em>Từ khóa:</em> ${esc(kws.slice(0, 4).join(", "))}</p>
            <p><strong>Luận giải (${esc(ctx.topicLabel)}):</strong> ${esc(topicText)}${elTip ? " " + esc(elTip) : ""}</p>
            <p><strong>Biểu tượng &amp; Xu hướng:</strong> ${esc(slot.card.symbolism)} <em>(${esc(slot.card.yesNo)})</em></p>
            <p><strong>Lời khuyên:</strong> ${esc(advice)}</p>
          </div>
        `;
      })
      .join("");

    return {
      questionLine: question
        ? `Câu hỏi: “${question}” — ${spreadTitle}`
        : `${spreadTitle} (${slots.length} lá)`,
      directAnswerHtml,
      bigPictureHtml,
      positionsHtml
    };
  }

  window.TarotInterpreter = {
    analyzeQuestion,
    synthesizeReading
  };
})();
