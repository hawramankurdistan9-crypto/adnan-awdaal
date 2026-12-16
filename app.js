
const courses = {
  it: {
    name: "بنەماکانی IT",
    lessons: [
      {
        title: "وانەی ١: IT چییە؟",
        ku: `IT واتە تەکنەلۆژیای زانیاری. ئەم بوارە بەکارهێنانی کۆمپیوتەر، نەرمەکاڵا، تۆڕ و زانیاری دەگرێتەوە.

کۆمپیوتەر ئامێرێکە کە داتای وەردەگرێت، پرۆسەی لەسەر ئەنجام دەدات و ئەنجام پیشان دەدات.

Input: زانیارییەکە کە دەیدەینە کۆمپیوتەر، وەک کیبۆرد.
Process: کاری لەسەر زانیارییەکە دەکات.
Output: ئەنجامی کارەکە، وەک نیشاندانی لەسەر شاشە.

هەنگاوی پراکتیکی:
١. مۆبایلەکەت بکەرەوە.
٢. بڕۆ بۆ Settings.
٣. بەشی About phone بدۆزەوە.
٤. زانیارییەکانی مۆبایلەکەت ببینە.
٥. جیاوازی RAM و Storage تێبگە.

RAM شوێنی کاری کاتییە؛ Storage شوێنی هەڵگرتنی فایلەکانە.

هەڵەی باو: RAM و Storage بە یەک شت دانان. ئەمانە دوو کاری جیاوازن.`,
        en: `IT means Information Technology. It includes computers, software, networks and information.

A computer receives input, processes data and produces output.

Input is information provided to a computer.
Process is the work performed on that information.
Output is the result.

Practical exercise:
Open your phone settings, find About phone, and identify its RAM and storage.

RAM is temporary working memory. Storage keeps your files and apps.`
      },
      {
        title: "وانەی ٢: Hardware و Software",
        ku: `Hardware بەشی فیزیکی کۆمپیوتەرە، واتە ئەو پارچانەی دەستت پێیان دەگات، وەک شاشە، کیبۆرد، ماوس و پرۆسێسەر.

Software بەرنامە و سیستەمەکانن کە لەسەر ئامێرەکە کار دەکەن، وەک Android، Windows و Chrome.

جیاوازی:
Hardware ئامێرەکەیە.
Software فەرمان و بەرنامەکانن.

پراکتیکی:
١. لە مۆبایلەکەت Settings بکەرەوە.
٢. ناوی سیستەمی کارپێکردن بدۆزەوە.
٣. دوای ئەوە شاشە و کامێرا وەک Hardware بناسە.
٤. بەرنامەی Camera وەک Software بناسە.

تاقیکردنەوە: کامەیان Hardware ـە؟ شاشە یان Android؟`,
        en: `Hardware means the physical parts of a computer, such as a screen, keyboard and processor.

Software means programs and operating systems, such as Android, Windows and Chrome.

Practical exercise: identify your phone screen as hardware and its Camera app as software.`
      }
    ]
  },

  programming: {
    name: "پرۆگرامسازی",
    lessons: [
      {
        title: "وانەی ١: پرۆگرامسازی چییە؟",
        ku: `پرۆگرامسازی بریتییە لە نووسینی فەرمان بۆ کۆمپیوتەر بۆ ئەوەی کارێکی دیاریکراو ئەنجام بدات.

زمانەکانی پرۆگرامسازی:
Python، JavaScript، Java و C++.

پراکتیکی یەکەم:
١. بڕۆ بۆ وێبسایتی Programiz.
٢. Python Online Compiler بکەرەوە.
٣. ئەم کۆدە بنووسە:

print("Hello World")

٤. دوگمەی Run دابگرە.
٥. ئەنجامەکە ببینە.

ڕوونکردنەوە:
print فەرمانی پیشاندانی دەقە.
Hello World ئەو دەقەیە کە پیشان دەدرێت.

هەڵەی باو: لەبیرکردنی پەرانتێز یان نیشانەی دەوروبەری دەق.`,
        en: `Programming means writing instructions that tell a computer what to do.

Popular languages include Python, JavaScript, Java and C++.

Practical exercise:
Open Programiz Python Online Compiler.
Write:

print("Hello World")

Press Run.

The print command displays text.`
      },
      {
        title: "وانەی ٢: درووستکردنی یەکەم بەرنامە",
        ku: `ئێستا بەرنامەیەکی بچووک درووست دەکەین.

١. Python Online Compiler بکەرەوە.
٢. ئەم کۆدە بنووسە:

name = input("ناوت بنووسە: ")
print("بەخێربێیت", name)

٣. Run دابگرە.
٤. ناوێک بنووسە.
٥. ئەنجامەکە بخوێنەوە.

input زانیاری لە بەکارهێنەر وەردەگرێت.
name گۆڕاوێکە بۆ هەڵگرتنی زانیاری.
print ئەنجام پیشان دەدات.

ئەرک: بەرنامەکە بگۆڕە بۆ ئەوەی تەمەنتیش بپرسێت.`,
        en: `Let's create a small program.

Open a Python online compiler and enter:

name = input("Enter your name: ")
print("Welcome", name)

Run the program and enter a name.

input receives information.
A variable stores information.
print displays the result.

Exercise: modify the program to ask for your age.`
      }
    ]
  },

  web: {
    name: "گەشەپێدانی وێب",
    lessons: [
      {
        title: "وانەی ١: درووستکردنی یەکەم پەڕەی وێب",
        ku: `وێبسایت بە سێ تەکنەلۆژیای سەرەکی درووست دەکرێت:

HTML: پێکهاتەی پەڕە.
CSS: ڕووکار و ڕەنگ و دیزاین.
JavaScript: جووڵە و کارلێک.

پراکتیکی:
١. وێبسایتی W3Schools بکەرەوە.
٢. HTML Tryit Editor هەڵبژێرە.
٣. ئەم کۆدە دابنێ:

<h1>سڵاو جیهان</h1>
<p>ئەمە یەکەم وێبسایتمە.</p>

٤. Run بکە.
٥. ئەنجامەکە ببینە.

h1 ناونیشانی سەرەکییە.
p بۆ نووسینی پەرەگرافە.

ئەرک: ناونیشانەکە بگۆڕە بۆ ناوی خۆت.`,
        en: `Web development uses three main technologies.

HTML creates page structure.
CSS controls appearance.
JavaScript adds interaction.

Open W3Schools HTML Tryit Editor and enter:

<h1>Hello World</h1>
<p>This is my first website.</p>

Press Run and observe the result.`
      }
    ]
  },

  ai: {
    name: "زیرەکی دەستکرد",
    lessons: [
      {
        title: "وانەی ١: AI چییە؟",
        ku: `AI واتە Artificial Intelligence یان زیرەکی دەستکرد.

AI سیستەمێکە کە دەتوانێت لە داتا فێرببێت، زمان تێبگات، وێنە بناسێتەوە و یارمەتی چارەسەرکردنی کێشە بدات.

نمونە:
١. یاریدەدەری زیرەک.
٢. وەرگێڕی ئۆتۆماتیکی.
٣. ناسینەوەی وێنە.
٤. درووستکردنی وێنە و دەق.

پراکتیکی:
١. پرسیارێکی ڕوون بۆ AI بنووسە.
٢. داوای ڕوونکردنەوەی بابەتێک بکە.
٣. داوای نموونە بکە.
٤. وەڵامەکە لەگەڵ سەرچاوەیەکی متمانەپێکراو بەراورد بکە.

ئاگاداری: هەموو وەڵامەکانی AI هەمیشە ڕاست نین.`,
        en: `AI means Artificial Intelligence.

AI systems can learn from data, understand language, recognize images and help solve problems.

Examples include virtual assistants, translation and image recognition.

Practical exercise: ask an AI assistant to explain a topic, provide examples, and verify the answer using reliable sources.

Remember: AI can make mistakes.`
      }
    ]
  },

  cyber: {
    name: "سایبەرسیکوریتی",
    lessons: [
      {
        title: "وانەی ١: پاراستنی هەژمار",
        ku: `سایبەرسیکوریتی بریتییە لە پاراستنی ئامێر و هەژمار و زانیاری لە مەترسییە ئەلیکترۆنییەکان.

وشەی نهێنیی بەهێز:
١. درێژ بێت.
٢. پێکهاتەی جۆراوجۆری تێدا بێت.
٣. بۆ هەر هەژمارێک وشەی نهێنیی جیاواز بەکاربهێنە.
٤. دوو هەنگاوی پشتڕاستکردنەوە چالاک بکە.

پراکتیکی:
١. بچۆ بۆ Settings ـی هەژمارێکت.
٢. بەشی Security بکەرەوە.
٣. Two-step verification بدۆزەوە.
٤. ئەگەر هەبوو چالاکی بکە.

هەڵەی باو: هەمان وشەی نهێنی بۆ هەموو هەژمارەکان بەکارهێنان.`,
        en: `Cybersecurity protects devices, accounts and information from digital threats.

Use long, unique passwords and enable two-step verification.

Practical exercise:
Open an account's security settings, find two-step verification, and enable it if available.

Never reuse the same password for every account.`
      }
    ]
  },

  network: {
    name: "تۆڕەکانی کۆمپیوتەر",
    lessons: [
      {
        title: "وانەی ١: Network چییە؟",
        ku: `Network کۆمەڵێک ئامێرە کە بە یەکەوە پەیوەستن بۆ گواستنەوەی زانیاری.

LAN تۆڕێکی ناوخۆییە، وەک تۆڕی ماڵ.
WAN تۆڕێکی فراوانە، وەک ئینتەرنێت.

Router ئامێرێکە کە پەیوەندی نێوان تۆڕەکان ڕێکدەخات.

پراکتیکی:
١. Wi-Fi ـی مۆبایلەکەت بکەرەوە.
٢. ناوی تۆڕە بەردەستەکان ببینە.
٣. بە تۆڕێکی متمانەپێکراوەوە پەیوەست ببە.
٤. تێبگە کە مۆبایلەکەت بووە ئەندامی تۆڕەکە.`,
        en: `A network connects devices so they can exchange information.

LAN is a local network, such as a home network.
WAN covers a wider area, such as the Internet.
A router helps connect networks.

Practical exercise: open your phone's Wi-Fi settings and identify available networks.`
      }
    ]
  },

  database: {
    name: "بنکەدراوە",
    lessons: [
      {
        title: "وانەی ١: Database چییە؟",
        ku: `Database شوێنێکی ڕێکخراوە بۆ هەڵگرتن و بەڕێوەبردنی زانیاری.

Table خشتەیەکە.
Row ڕیزێکە.
Column ستوونێکە.

پراکتیکی:
١. وێنەی خشتەیەک لە کاغەز بکێشە.
٢. سێ ستوون دابنێ: ناو، تەمەن، شار.
٣. دوو ڕیز زانیاری تێدا بنووسە.
٤. تێبینی بکە چۆن زانیارییەکان ڕێکخراون.

ئەمە بنەمای تێگەیشتن لە Database ـە.`,
        en: `A database stores and organizes information.

A table contains rows and columns.

Practical exercise:
Draw a table with three columns: Name, Age and City.
Add two example rows and observe how information is organized.`
      }
    ]
  },

  systems: {
    name: "سیستەمەکانی کۆمپیوتەر",
    lessons: [
      {
        title: "وانەی ١: Operating System",
        ku: `Operating System یان سیستەمی کارپێکردن، بەرنامەی سەرەکییە کە بەڕێوەبردنی ئامێر دەکات.

نمونە:
Android، Windows، Linux و macOS.

ئەرکەکانی:
١. بەڕێوەبردنی فایل.
٢. کارپێکردنی بەرنامەکان.
٣. بەڕێوەبردنی بیرگە.
٤. پەیوەندی نێوان بەکارهێنەر و ئامێر.

پراکتیکی:
١. Settings ـی مۆبایلەکەت بکەرەوە.
٢. About phone هەڵبژێرە.
٣. Android version بدۆزەوە.
٤. زانیارییەکە تۆمار بکە.`,
        en: `An operating system manages a device and its applications.

Examples include Android, Windows, Linux and macOS.

It manages files, memory, applications and interaction with hardware.

Practical exercise: open About phone and identify your Android version.`
      }
    ]
  }
};

const completed = new Set(
  JSON.parse(localStorage.getItem("itAcademyCompleted") || "[]")
);

let currentCourse = "";
let currentLesson = null;
let speechRate = 1;
let speechLanguage = "ku-IQ";
let speechSentences = [];
let currentSentence = 0;

function showSection(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = document.getElementById(id);
  if (target) target.classList.add("active");

  document.getElementById("sidebar")?.classList.remove("open");
}

document.getElementById("menuBtn")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});

function openCourse(id) {
  if (!courses[id]) return;

  currentCourse = id;
  const course = courses[id];

  showSection("lesson");

  document.getElementById("lessonArea").innerHTML = `
    <h2>${course.name}</h2>
    <p>وانەکانت هەڵبژێرە بۆ دەستپێکردنی فێربوون.</p>
    <div class="course-grid">
      ${course.lessons.map((lesson, index) => `
        <button class="course-card"
          onclick="openLesson('${id}', ${index})">
          📖
          <h3>${lesson.title}</h3>
        </button>
      `).join("")}
    </div>
  `;
}

function openLesson(courseId, index) {
  const lesson = courses[courseId]?.lessons[index];
  if (!lesson) return;

  currentCourse = courseId;
  currentLesson = lesson;

  speechSentences = lesson.ku.split(/(?<=[.!؟])/).filter(s => s.trim());
  currentSentence = 0;

  const key = courseId + "-" + index;
  const isDone = completed.has(key);

  document.getElementById("lessonArea").innerHTML = `
    <button class="back-btn" onclick="openCourse('${courseId}')">← گەڕانەوە</button>
    <h2>${lesson.title}</h2>

    <div class="audio-panel">
      <h3>🔊 خوێندنەوەی دەنگی وانە</h3>

      <label>زمانی خوێندنەوە:</label>
      <select id="audioLanguage" onchange="changeSpeechLanguage(this.value)">
        <option value="ku-IQ">کوردی سۆرانی</option>
        <option value="en-US">English</option>
      </select>

      <label>خێرایی:</label>
      <select onchange="setSpeechRate(this.value)">
        <option value="0.7">0.7x</option>
        <option value="1" selected>1x</option>
        <option value="1.25">1.25x</option>
        <option value="1.5">1.5x</option>
        <option value="2">2x</option>
      </select>

      <div class="audio-buttons">
        <button onclick="speakLesson()">▶️ پەخش</button>
        <button onclick="pauseLesson()">⏸️ ڕاگرتن</button>
        <button onclick="resumeLesson()">▶️ بەردەوامبوون</button>
        <button onclick="stopLesson()">⏹️ وەستاندن</button>
        <button onclick="repeatLesson()">🔁 دووبارەکردنەوەی وانە</button>
        <button onclick="repeatSentence()">🔂 دووبارەکردنەوەی ڕستە</button>
      </div>
      <p id="audioStatus">ئامادەیە بۆ خوێندنەوە.</p>
    </div>

    <div class="lesson-text">
      <h3>📘 ڕوونکردنەوە بە کوردی</h3>
      ${lesson.ku.split("\n").map(line =>
        line.trim() ? `<p>${escapeHTML(line)}</p>` : ""
      ).join("")}

      <h3>🌍 English Explanation</h3>
      ${lesson.en.split("\n").map(line =>
        line.trim() ? `<p dir="ltr">${escapeHTML(line)}</p>` : ""
      ).join("")}
    </div>

    <button class="main-btn" onclick="markCompleted('${key}')">
      ${isDone ? "✓ تەواوکراوە" : "✓ وانەکەم تەواو کرد"}
    </button>
  `;

  showSection("lesson");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function getSpeechText() {
  return speechLanguage === "en-US"
    ? currentLesson?.en || ""
    : currentLesson?.ku || "";
}

function speakText(text) {
  if (!("speechSynthesis" in window)) {
    document.getElementById("audioStatus").textContent =
      "ئەم وێبگەڕە پشتگیری خوێندنەوەی دەنگی ناکات.";
    return;
  }

  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = speechLanguage;
  utterance.rate = speechRate;

  utterance.onstart = () => {
    const status = document.getElementById("audioStatus");
    if (status) status.textContent = "خوێندنەوە دەستی پێکرد.";
  };

  utterance.onend = () => {
    const status = document.getElementById("audioStatus");
    if (status) status.textContent = "خوێندنەوە تەواو بوو.";
  };

  utterance.onerror = () => {
    const status = document.getElementById("audioStatus");
    if (status) status.textContent =
      "دەنگی ئەم زمانە لە ئامێرەکەتدا بەردەست نییە یان هەڵەیەک ڕوویدا.";
  };

  speechSynthesis.speak(utterance);
}

function speakLesson() {
  speakText(getSpeechText());
}

function pauseLesson() {
  if ("speechSynthesis" in window) speechSynthesis.pause();
}

function resumeLesson() {
  if ("speechSynthesis" in window) speechSynthesis.resume();
}

function stopLesson() {
  if ("speechSynthesis" in window) speechSynthesis.cancel();
}

function repeatLesson() {
  speakLesson();
}

function repeatSentence() {
  const text = getSpeechText();
  const sentences = text.split(/(?<=[.!؟])/).filter(s => s.trim());

  if (!sentences.length) return;

  currentSentence = (currentSentence + 1) % sentences.length;
  speakText(sentences[currentSentence].trim());
}

function changeSpeechLanguage(language) {
  speechLanguage = language;
  stopLesson();
}

function setSpeechRate(rate) {
  speechRate = Number(rate) || 1;
}

function markCompleted(key) {
  completed.add(key);
  localStorage.setItem(
    "itAcademyCompleted",
    JSON.stringify([...completed])
  );

  updateProgress();

  const button = document.querySelector("#lessonArea .main-btn");
  if (button) button.textContent = "✓ تەواوکراوە";
}

function updateProgress() {
  const total = Object.values(courses)
    .reduce((sum, course) => sum + course.lessons.length, 0);

  const count = completed.size;
  const percent = total ? Math.round(count / total * 100) : 0;

  const countElement = document.getElementById("completedCount");
  const bar = document.getElementById("progressBar");
  const text = document.getElementById("progressText");

  if (countElement) countElement.textContent = count;
  if (bar) bar.style.width = percent + "%";
  if (text) text.textContent = percent + "% تەواوکراوە";
}

function showCourses() {
  const list = document.getElementById("courseList");
  if (!list) return;

  list.innerHTML = Object.entries(courses).map(([id, course]) => `
    <button class="course-card" onclick="openCourse('${id}')">
      📚
      <h3>${course.name}</h3>
      <p>${course.lessons.length} وانە</p>
    </button>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  showCourses();
  updateProgress();
});
