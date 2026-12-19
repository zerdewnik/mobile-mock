/* ҰБТ сертификатының үлгісі.
   Оқушы «Скачать» басқанда дәл осы бланк жүктеледі:
   Times New Roman, жуан емес, кіші i4U логотипі, түзу жиек. */
const CERT_NAMES = {
  history_kz: ["Қазақстан тарихы", "История Казахстана"],
  reading_literacy: ["Оқу сауаттылығы", "Грамотность чтения"],
  math_literacy: ["Математикалық сауаттылық", "Математическая грамотность"],
  mathematics: ["Математика", "Математика"],
  physics: ["Физика", "Физика"],
  informatics: ["Информатика", "Информатика"],
  geography: ["География", "География"],
  biology: ["Биология", "Биология"],
  chemistry: ["Химия", "Химия"],
  world_history: ["Дүниежүзі тарихы", "Всемирная история"],
  english: ["Ағылшын тілі", "Английский язык"],
  law_basics: ["Құқық негіздері", "Основы права"],
  kazakh_language: ["Қазақ тілі", "Казахский язык"],
  kazakh_literature: ["Қазақ әдебиеті", "Казахская литература"],
};

let certLogoPromise = null;
function loadCertLogo() {
  if (!certLogoPromise) {
    certLogoPromise = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = "assets/i4u-logo.png";
    });
  }
  return certLogoPromise;
}

async function drawCertificate(d) {
  const logo = await loadCertLogo();
  const W = 906, H = 1280, S = 2;
  const cv = document.createElement("canvas");
  cv.width = W * S;
  cv.height = H * S;
  const x = cv.getContext("2d");
  x.scale(S, S);
  const blue = "#2d5a8c";
  const ink = "#111";
  const F = '"Times New Roman"';
  x.fillStyle = "#fff";
  x.fillRect(0, 0, W, H);
  x.strokeStyle = "#bfc7d1";
  x.lineWidth = 0.6;
  x.strokeRect(28, 28, W - 56, H - 56);

  const hline = (y, x0 = 48, x1 = W - 48, width = 0.6) => {
    x.strokeStyle = "#333";
    x.lineWidth = width;
    x.beginPath();
    x.moveTo(x0, y);
    x.lineTo(x1, y);
    x.stroke();
  };

  const logoH = 44;
  const top = 46;
  if (logo && logo.naturalWidth) {
    const logoW = logoH * (logo.naturalWidth / logo.naturalHeight);
    const logoTop = top + 41 - logoH / 2;
    x.drawImage(logo, 48, logoTop, logoW, logoH);
  }
  x.fillStyle = blue;
  x.textAlign = "right";
  x.font = `15px ${F}`;
  x.fillText("I4U.kz Білім беру орталығы", W - 48, top + 30);
  x.fillText("Образовательный центр I4U.kz", W - 48, top + 52);
  hline(138, 48, W - 48, 0.8);

  x.textAlign = "center";
  x.font = `17px ${F}`;
  x.fillText("ТЕСТІЛЕНУШІНІҢ ҰБТ НӘТИЖЕСІ", W / 2, 188);
  x.fillText("РЕЗУЛЬТАТЫ ЕНТ ТЕСТИРУЕМОГО", W / 2, 210);

  const field = (label, value, y, lx) => {
    x.fillStyle = ink;
    x.textAlign = "left";
    x.font = `15px ${F}`;
    x.fillText(label, 48, y);
    x.fillText(value || "—", lx, y);
    hline(y + 4, lx - 2, W - 70, 0.5);
  };
  field("Номер телефона", d.phone, 262, 220);
  field("Группы", d.group, 296, 140);

  x.fillStyle = ink;
  x.textAlign = "center";
  x.font = `20px ${F}`;
  x.fillText(String(d.name || "").toLocaleUpperCase("kk"), W / 2, 352);
  hline(360, 170, W - 170, 0.5);
  x.font = `italic 12px ${F}`;
  x.fillText("Т.А.Ә. бар болған жағдайда / Ф.И.О. при его наличии", W / 2, 378);

  x.fillStyle = ink;
  x.textAlign = "left";
  x.font = `15px ${F}`;
  x.fillText("ҰБТ тапсырған мерзімі:", 48, 418);
  x.fillText(d.date || "", 270, 418);
  hline(423, 266, 420, 0.5);
  x.fillText("Дата сдачи ЕНТ:", 48, 440);
  x.fillText("ҰБТ тапсыру тілі:", 48, 478);
  x.fillText(d.lang || "", 230, 478);
  hline(483, 226, 490, 0.5);
  x.fillText("Язык сдачи ЕНТ:", 48, 500);

  const order = ["history_kz", "reading_literacy", "math_literacy"];
  const rows = d.rows || [];
  const sorted = [
    ...rows.filter((r) => order.includes(r.key)).sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key)),
    ...rows.filter((r) => !order.includes(r.key)),
  ];
  const tx = 48, ty = 528, tw = W - 96, c1 = 42, c2 = 520, rh = 48, headerH = 28;
  const bodyH = headerH + sorted.length * rh + 44 + 34;
  x.strokeStyle = "#262626";
  x.lineWidth = 0.7;
  x.strokeRect(tx, ty, tw, bodyH);
  const hl = (y, width = 0.55) => {
    x.strokeStyle = "#333";
    x.lineWidth = width;
    x.beginPath();
    x.moveTo(tx, y);
    x.lineTo(tx + tw, y);
    x.stroke();
  };
  const vl = (xx, y0, y1) => {
    x.strokeStyle = "#333";
    x.lineWidth = 0.55;
    x.beginPath();
    x.moveTo(xx, y0);
    x.lineTo(xx, y1);
    x.stroke();
  };
  x.fillStyle = blue;
  x.textAlign = "center";
  x.font = `11px ${F}`;
  x.fillText("№", tx + c1 / 2, ty + 18);
  x.fillText("Пәндер атауы / Наименование предметов", tx + c1 + c2 / 2, ty + 18);
  x.fillText("Жинаған балдары / Набранные баллы", tx + c1 + c2 + (tw - c1 - c2) / 2, ty + 18);
  hl(ty + headerH);

  sorted.forEach((r, i) => {
    const y = ty + headerH + i * rh;
    const base = y + 18;
    const [kz, ru] = CERT_NAMES[r.key] || [r.key, r.key];
    x.fillStyle = ink;
    x.textAlign = "center";
    x.font = `13px ${F}`;
    x.fillText(String(i + 1), tx + c1 / 2, y + 28);
    x.textAlign = "left";
    x.fillText(kz, tx + c1 + 8, base);
    const dashX = tx + c1 + 12 + x.measureText(kz).width;
    const dashEnd = tx + c1 + c2 - 8;
    if (dashX < dashEnd) {
      x.setLineDash([1.2, 2.2]);
      x.strokeStyle = "#595959";
      x.lineWidth = 0.6;
      x.beginPath();
      x.moveTo(dashX, base + 2);
      x.lineTo(dashEnd, base + 2);
      x.stroke();
      x.setLineDash([]);
    }
    x.fillStyle = "#404040";
    x.font = `12px ${F}`;
    x.fillText(ru, tx + c1 + 8, base + 16);
    x.fillStyle = ink;
    x.textAlign = "center";
    x.font = `16px ${F}`;
    x.fillText(String(r.score), tx + c1 + c2 + (tw - c1 - c2) / 2, y + 30);
    hl(y + rh);
  });

  const yEnd = ty + headerH + sorted.length * rh;
  vl(tx + c1, ty, yEnd);
  vl(tx + c1 + c2, ty, yEnd + 44);
  hl(yEnd, 0.9);
  x.fillStyle = blue;
  x.textAlign = "right";
  x.font = `13px ${F}`;
  x.fillText("Барлығы / Итого", tx + c1 + c2 - 10, yEnd + 28);
  x.fillStyle = ink;
  x.textAlign = "center";
  x.font = `16px ${F}`;
  x.fillText(String(d.total), tx + c1 + c2 + (tw - c1 - c2) / 2, yEnd + 28);
  hl(yEnd + 44);
  x.fillStyle = ink;
  x.textAlign = "right";
  x.font = `11px ${F}`;
  x.fillText("мүмкін болған", tx + c1 + c2 - 8, yEnd + 60);
  x.fillText("из возможных", tx + c1 + c2 - 8, yEnd + 74);
  x.textAlign = "center";
  x.font = `13px ${F}`;
  x.fillText("140", tx + c1 + c2 + 40, yEnd + 68);
  x.textAlign = "left";
  x.font = `11px ${F}`;
  x.fillText("балдан", tx + c1 + c2 + 64, yEnd + 60);
  x.fillText("баллов", tx + c1 + c2 + 64, yEnd + 74);

  const fy = yEnd + 108;
  x.font = `12px ${F}`;
  x.fillText("Білім беру гранттарын беру конкурсына қатысу үшін жарамсыз", 48, fy);
  x.fillText("Не действителен для участия в конкурсе по присуждению образовательных грантов", 48, fy + 18);
  x.fillText("Ресми сертификат болып табылмайды", 48, fy + 46);
  x.fillText("Не является официальным сертификатом", 48, fy + 64);
  hline(Math.min(fy + 92, H - 46));
  return cv;
}
