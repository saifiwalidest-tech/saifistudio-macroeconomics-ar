const MODULES = [
  {
    num: "المحور 01",
    title: "الدائرة الاقتصادية الكلية",
    econ: "تفاعل الأسر والمؤسسات والدولة والقطاع الخارجي عبر تدفقات حقيقية (سلع وعمل) ونقدية (أجور وضرائب ومبيعات).",
    pol: "توزيع القوة الاقتصادية بين الدولة والسوق يحدد شكل النظام السياسي ودرجة تدخل الحكومة في الحياة العامة.",
    law: "تنظيم العقود، قانون المنافسة، حماية المستهلك، وضمان حرية المبادرة الاقتصادية دستوريا."
  },
  {
    num: "المحور 02",
    title: "الناتج المحلي الإجمالي (GDP)",
    econ: "قيمة السلع والخدمات النهائية المنتجة داخل حدود الدولة خلال سنة: Y = C + I + G + (X − M)، مع التمييز بين الاسمي والحقيقي.",
    pol: "معيار مركزي لتقييم أداء الحكومات في الانتخابات وتحديد موقع الدولة في الجغرافيا السياسية العالمية.",
    law: "يُعتمد كمرجع في قياس سقف العجز، وتخصيص الميزانيات الجهوية، والالتزام بالمعاهدات الاقتصادية."
  },
  {
    num: "المحور 03",
    title: "التضخم والقدرة الشرائية",
    econ: "الارتفاع المستمر في المستوى العام للأسعار الذي يقلص القيمة الحقيقية للنقود والمدخرات والأجور.",
    pol: "أحد أخطر مصادر عدم الاستقرار الاجتماعي؛ ارتفاع الأسعار يضعف شرعية السياسات العمومية ويزيد الاحتقان.",
    law: "مراجعة الحد الأدنى للأجور، تنظيم الدعم العمومي، العقوبات ضد المضاربة والاحتكار، وحماية عقود الإيجار."
  },
  {
    num: "المحور 04",
    title: "البطالة وسوق العمل",
    econ: "نسبة الأفراد القادرين والباحثين عن عمل دون إيجاد وظيفة؛ تنقسم إلى احتكاكية وهيكلية ودورية.",
    pol: "ملف أولوي في البرامج الحكومية والسياسات الاجتماعية والشبابية ومؤشر للاستقرار السلمي في المجتمع.",
    law: "قانون العمل، الضمان الاجتماعي، حرية التنظيم النقابي، والتشريعات المحفزة للاستثمار والتوظيف."
  },
  {
    num: "المحور 05",
    title: "السياسة النقدية والبنك المركزي",
    econ: "تحكم البنك المركزي في الكتلة النقدية وسعر الفائدة الرئيسي والاحتياطي الإلزامي لتحقيق استقرار الأسعار.",
    pol: "الجدل الدائم حول استقلالية البنك المركزي مقابل خضوعه للتوجهات السياسية للحكومة المنتخبة.",
    law: "القانون النقدي والمصرفي الذي يحدد مهام البنك المركزي وحوكمة البنوك التجارية ومكافحة غسل الأموال."
  },
  {
    num: "المحور 06",
    title: "السياسة المالية والموازنة العامة",
    econ: "استخدام الضرائب والإنفاق الحكومي لتوجيه الطلب الكلي ومعالجة العجز أو تراكم الدين العمومي.",
    pol: "قانون المالية هو الترجمة الرقمية لبرنامج الحكومة ومجال التفاوض السياسي الأساسي بين الأغلبية والمعارضة.",
    law: "المبدأ الدستوري لشرعية الضريبة، الرقابة البرلمانية على الميزانية، ودور محكمة الحسابات في حماية المال العام."
  },
  {
    num: "المحور 07",
    title: "التجارة الدولية وسعر الصرف",
    econ: "التبادل الخارجي وميزان المدفوعات وأثر تقلبات سعر الصرف في تنافسية الصادرات وتكلفة الواردات.",
    pol: "استخدام الرسوم الجمركية والاتفاقيات التجارية والعقوبات الاقتصادية كأدوات للسياسة الخارجية.",
    law: "قانون الجمارك، التحكيم التجاري الدولي، اتفاقيات منظمة التجارة العالمية، وقواعد حماية الاستثمار الأجنبي."
  }
];

const QUIZ = [
  {
    q: "ما المعادلة الصحيحة لحساب الناتج المحلي الإجمالي وفق منهج الإنفاق؟",
    opts: [
      "Y = C + I + G + (X − M)",
      "Y = C − I + G + M",
      "Y = T + G + X",
      "Y = C + S + T"
    ],
    ans: 0,
    exp: "يتكون الإنفاق الكلي من الاستهلاك (C) والاستثمار (I) والإنفاق الحكومي (G) وصافي الصادرات (X − M)."
  },
  {
    q: "أي مؤسسة تتولى عادةً إدارة السياسة النقدية وتعديل سعر الفائدة الرئيسي؟",
    opts: ["البرلمان", "المحكمة الدستورية", "البنك المركزي", "غرفة التجارة"],
    ans: 2,
    exp: "البنك المركزي هو الجهة المختصة بالتحكم في السياسة النقدية وسعر الفائدة لحماية استقرار الأسعار والعملة."
  },
  {
    q: "متى يظهر عجز في الموازنة العامة للدولة؟",
    opts: [
      "عندما تتجاوز الصادرات الواردات",
      "عندما يتجاوز الإنفاق العام الإيرادات الضريبية وغيرها",
      "عندما ينخفض معدل البطالة",
      "عندما يتساوى الناتج الاسمي والحقيقي"
    ],
    ans: 1,
    exp: "عجز الموازنة يحدث عندما تكون نفقات الدولة أكبر من إيراداتها خلال السنة المالية."
  },
  {
    q: "لماذا يفرّق الاقتصاديون بين الناتج الاسمي والناتج الحقيقي؟",
    opts: [
      "لاستبعاد أثر التضخم وقياس النمو الفعلي للإنتاج",
      "لحساب قيمة الواردات فقط",
      "لإلغاء دور القطاع الخاص",
      "لتحديد سعر الصرف الثابت"
    ],
    ans: 0,
    exp: "الناتج الحقيقي يعزل أثر تغيّر الأسعار (التضخم) ليُظهر التغير الفعلي في حجم الإنتاج."
  },
  {
    q: "ما المبدأ الدستوري المرتبط بفرض الضرائب وإقرار الموازنة العامة؟",
    opts: [
      "عدم جواز فرض ضريبة أو إنفاق مال عام إلا بقانون يقرّه البرلمان",
      "سرية الموازنة عن الرقابة القضائية",
      "إعفاء الحكومة من تقديم حسابات ختامية",
      "تحديد الضرائب من طرف البنوك التجارية"
    ],
    ans: 0,
    exp: "شرعية الضريبة والموافقة البرلمانية المسبقة على قانون المالية ركن أساسي في دولة القانون."
  },
  {
    q: "ماذا يحدث غالباً عند ارتفاع معدل التضخم بسرعة مع ثبات الأجور الاسمية؟",
    opts: [
      "ترتفع القدرة الشرائية للمواطنين",
      "تنخفض القدرة الشرائية للأجور والمدخرات",
      "يختفي الدين العمومي تلقائياً",
      "يصبح ميزان المدفوعات صفراً"
    ],
    ans: 1,
    exp: "ارتفاع الأسعار مع ثبات الدخل الاسمي يقلّص كمية السلع والخدمات التي يستطيع الفرد شراءها."
  }
];

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

/* Render modules */
let activeLens = "all";
const modulesGrid = document.getElementById("modules-grid");

function renderModules() {
  modulesGrid.innerHTML = MODULES.map(m => `
    <article class="module-card">
      <span class="module-num">${m.num}</span>
      <h3>${m.title}</h3>
      ${activeLens === "all" || activeLens === "econ" ? `
        <div class="lens-block"><span class="lens-tag tag-econ">اقتصاد</span>${m.econ}</div>` : ""}
      ${activeLens === "all" || activeLens === "pol" ? `
        <div class="lens-block"><span class="lens-tag tag-pol">سياسة</span>${m.pol}</div>` : ""}
      ${activeLens === "all" || activeLens === "law" ? `
        <div class="lens-block"><span class="lens-tag tag-law">قانون</span>${m.law}</div>` : ""}
    </article>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeLens = btn.dataset.lens;
    renderModules();
  });
});

renderModules();

/* Audio player + chapters sync */
const audioEl = document.getElementById("macro-audio");
const chaptersList = document.getElementById("chapters-list");
const nowTitle = document.getElementById("now-playing-title");
const liveSub = document.getElementById("live-subtitle");
const durEl = document.getElementById("audio-duration");
let chapters = [];

fetch("assets/macro_chapters.json")
  .then(r => r.json())
  .then(data => {
    chapters = data.chapters || [];
    if (data.duration) durEl.textContent = fmtTime(data.duration);
    chaptersList.innerHTML = chapters.map((ch, i) => `
      <li>
        <button type="button" class="chapter-btn${i === 0 ? " active" : ""}" data-start="${ch.start}" data-idx="${i}">
          <span>${ch.title}</span>
          <span class="chapter-time">${fmtTime(ch.start)}</span>
        </button>
      </li>
    `).join("");

    chaptersList.querySelectorAll(".chapter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const start = parseFloat(btn.dataset.start);
        audioEl.currentTime = start;
        audioEl.play().catch(() => {});
        highlightChapter(parseInt(btn.dataset.idx, 10));
      });
    });
  })
  .catch(() => {
    chaptersList.innerHTML = `<li class="chapter-skeleton">تعذّر تحميل قائمة الفصول؛ يمكنك تشغيل الملف الصوتي مباشرة.</li>`;
  });

function highlightChapter(idx) {
  const ch = chapters[idx];
  if (!ch) return;
  nowTitle.textContent = ch.title;
  liveSub.textContent = ch.text;
  chaptersList.querySelectorAll(".chapter-btn").forEach((b, i) => {
    b.classList.toggle("active", i === idx);
  });
}

audioEl.addEventListener("timeupdate", () => {
  const t = audioEl.currentTime;
  const idx = chapters.findIndex(ch => t >= ch.start && t <= ch.end + 0.4);
  if (idx !== -1) highlightChapter(idx);
});

/* Simulators */
const ids = ["c", "i", "g", "x", "m"];
function updateGDP() {
  const v = Object.fromEntries(ids.map(k => [k, Number(document.getElementById(`sim-${k}`).value)]));
  ids.forEach(k => document.getElementById(`val-${k}`).textContent = v[k]);
  const nx = v.x - v.m;
  const gdp = v.c + v.i + v.g + nx;
  document.getElementById("out-gdp").textContent = `${gdp} مليار`;
  const nxEl = document.getElementById("out-nx");
  nxEl.textContent = `${nx >= 0 ? "+" : ""}${nx} مليار`;
  nxEl.style.color = nx >= 0 ? "var(--emerald)" : "var(--danger)";

  const note = nx > 0
    ? "الميزان التجاري يحقق فائضاً مما يدعم احتياطي العملة الصعبة والسيادة الاقتصادية."
    : nx < 0
      ? "الميزان التجاري يسجل عجزاً؛ قد يضغط ذلك على سعر الصرف ويتطلب سياسة تجارية وجمركية متوازنة."
      : "الميزان التجاري متوازن بين الصادرات والواردات.";
  document.getElementById("note-gdp").textContent = note;
}

ids.forEach(k => document.getElementById(`sim-${k}`).addEventListener("input", updateGDP));
updateGDP();

function updateFiscal() {
  const nom = Number(document.getElementById("sim-nom").value) || 0;
  const inf = Number(document.getElementById("sim-inf").value) || 0;
  const rev = Number(document.getElementById("sim-rev").value) || 0;
  const exp = Number(document.getElementById("sim-exp").value) || 0;

  const realGdp = inf > -99 ? nom / (1 + inf / 100) : 0;
  const balance = rev - exp;
  const pct = nom > 0 ? (balance / nom) * 100 : 0;

  document.getElementById("out-real").textContent = `${realGdp.toFixed(1)} مليار`;
  const balEl = document.getElementById("out-fiscal");
  balEl.textContent = `${balance >= 0 ? "+" : ""}${balance.toFixed(1)} مليار`;
  balEl.style.color = balance >= 0 ? "var(--emerald)" : "var(--danger)";
  const pctEl = document.getElementById("out-fiscal-pct");
  pctEl.textContent = `${pct >= 0 ? "+" : ""}${pct.toFixed(1)}%`;
  pctEl.style.color = pct >= 0 ? "var(--emerald)" : "var(--danger)";

  let msg = "الموازنة العامة في وضع متوازن نسبياً؛ راقب جودة الإنفاق الاستثماري.";
  if (pct < -3) msg = "عجز يتجاوز السقف المرجعي التقليدي (3% من الناتج): يتطلب رقابة برلمانية دقيقة وخطط ترشيد لتفادي تضخم الدين العام.";
  else if (pct > 1) msg = "فائض مالي يتيح تكوين احتياطي للاستقرار أو تقليص المديونية العمومية.";
  document.getElementById("note-fiscal").textContent = msg;
}

["sim-nom", "sim-inf", "sim-rev", "sim-exp"].forEach(id => {
  document.getElementById(id).addEventListener("input", updateFiscal);
});
updateFiscal();

/* Quiz */
const quizContainer = document.getElementById("quiz-container");
const quizScore = document.getElementById("quiz-score");
let answered = new Map();

function renderQuiz() {
  answered.clear();
  quizScore.textContent = `0 / ${QUIZ.length}`;
  quizContainer.innerHTML = QUIZ.map((item, qi) => `
    <article class="quiz-card" data-qi="${qi}">
      <h3>${qi + 1}. ${item.q}</h3>
      <div class="quiz-options">
        ${item.opts.map((opt, oi) => `
          <button type="button" class="quiz-opt" data-qi="${qi}" data-oi="${oi}">${opt}</button>
        `).join("")}
      </div>
      <p class="quiz-explain" id="exp-${qi}" hidden></p>
    </article>
  `).join("");

  quizContainer.querySelectorAll(".quiz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const qi = Number(btn.dataset.qi);
      const oi = Number(btn.dataset.oi);
      if (answered.has(qi)) return;
      const item = QUIZ[qi];
      const ok = oi === item.ans;
      answered.set(qi, ok);

      const card = btn.closest(".quiz-card");
      card.querySelectorAll(".quiz-opt").forEach((b, idx) => {
        b.disabled = true;
        if (idx === item.ans) b.classList.add("correct");
        else if (idx === oi) b.classList.add("wrong");
      });

      const exp = document.getElementById(`exp-${qi}`);
      exp.hidden = false;
      exp.textContent = `${ok ? "إجابة صحيحة. " : "إجابة غير دقيقة. "}${item.exp}`;

      const score = [...answered.values()].filter(Boolean).length;
      quizScore.textContent = `${score} / ${QUIZ.length}`;
    });
  });
}

document.getElementById("quiz-reset").addEventListener("click", renderQuiz);
renderQuiz();
