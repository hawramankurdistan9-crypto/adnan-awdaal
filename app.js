"use strict";

/* =========================
   IT ACADEMY - MAIN SYSTEM
========================= */

// Menu
document.addEventListener("DOMContentLoaded", () => {
    const menuButton =
        document.getElementById("menuBtn") ||
        document.querySelector(".menu-btn");

    if (menuButton) {
        menuButton.addEventListener("click", () => {
            document.body.classList.toggle("menu-open");
        });
    }
});

// Lesson database
const lessons = {

    programming: [
        {
            title: "وانەی ١: بنەماکانی پرۆگرامسازی",
            content: `
                <h3>پرۆگرامسازی چییە؟</h3>
                <p>
                پرۆگرامسازی بریتییە لە نووسینی فەرمان بۆ کۆمپیوتەر،
                بۆ ئەوەی کارێکی دیاریکراو ئەنجام بدات.
                </p>

                <h3>زمانی پرۆگرامسازی چییە؟</h3>
                <p>
                زمانی پرۆگرامسازی ڕێگای پەیوەندیکردنە لەگەڵ کۆمپیوتەر.
                وەک Python و JavaScript و C++.
                </p>

                <h3>نموونەی کۆد</h3>
                <pre><code>print("Hello World")</code></pre>

                <p>
                ئەم کۆدە لە Python دا دەقێک لەسەر شاشە پیشان دەدات.
                </p>

                <h3>هەڵەی باو</h3>
                <p>
                لەبیرکردنی پیت یان نیشانەی پێویست لە کۆددا
                دەتوانێت ببێتە هۆی هەڵە.
                </p>

                <h3>ڕاهێنان</h3>
                <p>کۆدێک بنووسە کە ناوی تۆ لەسەر شاشە پیشان بدات.</p>
            `
        }
    ],

    cyber: [
        {
            title: "وانەی ١: بنەماکانی سایبەرسیکوریتی",
            content: `
                <h3>سایبەرسیکوریتی چییە؟</h3>
                <p>
                سایبەرسیکوریتی زانستی پاراستنی کۆمپیوتەر،
                مۆبایل، تۆڕ و زانیارییەکانە لە هێرش و مەترسییە دیجیتاڵییەکان.
                </p>

                <h3>وشە گرنگەکان</h3>
                <p><b>هێرش:</b> هەوڵدان بۆ دەستگەیشتن یان زیانگەیاندن بە سیستەم.</p>
                <p><b>پاراستن:</b> بەکارهێنانی ڕێگای پاراستنی زانیاری.</p>
                <p><b>وشەی نهێنی:</b> وشەیەکی تایبەت بۆ پاراستنی هەژمار.</p>

                <h3>نموونەی کردارەکی</h3>
                <p>
                وشەی نهێنیی بەهێز دروست بکە کە پیت و ژمارە
                و نیشانەی تایبەتی تێدا بێت.
                </p>

                <h3>هەڵەی باو</h3>
                <p>
                بەکارهێنانی هەمان وشەی نهێنی بۆ هەموو هەژمارەکان
                مەترسییەکی گەورەیە.
                </p>

                <h3>ڕاهێنان</h3>
                <p>
                بۆچی نابێت وشەی نهێنییەکەت بە کەسی تر بدەیت؟
                </p>
            `
        }
    ],

    cybersecurity: [
        {
            title: "وانەی ١: بنەماکانی سایبەرسیکوریتی",
            content: `
                <h3>سایبەرسیکوریتی چییە؟</h3>
                <p>سایبەرسیکوریتی پاراستنی سیستەم و زانیارییە دیجیتاڵییەکانە.</p>
                <h3>پاراستنی هەژمار</h3>
                <p>وشەی نهێنیی بەهێز و پشتڕاستکردنەوەی دوو هەنگاوی بەکاربهێنە.</p>
                <h3>ڕاهێنان</h3>
                <p>دوو ڕێگای پاراستنی هەژمار بنووسە.</p>
            `
        }
    ],

    ai: [
        {
            title: "وانەی ١: بنەماکانی AI",
            content: `
                <h3>Artificial Intelligence چییە؟</h3>
                <p>
                زیرەکی دەستکرد (AI) ئەو تەکنەلۆژیایەیە
                کە سیستەمەکان یارمەتی دەدات شت فێر ببن،
                زانیاری شیکار بکەن و هەندێک بڕیار بدەن.
                </p>

                <h3>نموونەکانی AI</h3>
                <p>
                وەرگێڕانی زمان، ناسینەوەی دەنگ،
                وێنە دروستکردن و یاریدەدەری زیرەک.
                </p>

                <h3>AI چۆن کار دەکات؟</h3>
                <p>
                سیستەمی AI لە داتاکان فێر دەبێت
                و بە پێی ئەو فێربوونە وەڵام یان ئەنجام دروست دەکات.
                </p>

                <h3>ڕاهێنان</h3>
                <p>سێ نموونەی بەکارهێنانی AI لە ژیانی ڕۆژانەدا بنووسە.</p>
            `
        }
    ],

    it: [
        {
            title: "وانەی ١: بنەماکانی IT",
            content: `
                <h3>Information Technology چییە؟</h3>
                <p>
                تەکنەلۆژیای زانیاری (IT) بریتییە لە بەکارهێنانی
                کۆمپیوتەر و تۆڕ و سیستەمەکان بۆ کۆکردنەوە،
                پاراستن، پرۆسەکردن و گواستنەوەی زانیاری.
                </p>

                <h3>Input و Output</h3>
                <p><b>Input:</b> زانیارییەکە کە دەیدەینە کۆمپیوتەر.</p>
                <p><b>Output:</b> ئەنجامەکەیە کە کۆمپیوتەر پێمان دەدات.</p>

                <h3>نموونە</h3>
                <p>
                کاتێک لە کیبۆرد ژمارەیەک دەنووسیت،
                ئەوە Input ـە؛ ئەگەر لە شاشە پیشان بدرێت،
                ئەوە Output ـە.
                </p>

                <h3>ڕاهێنان</h3>
                <p>دوو نموونە بۆ Input و دوو نموونە بۆ Output بنووسە.</p>
            `
        }
    ]
};

// Open course
function openCourse(course) {
    const area = document.getElementById("lessonContent");
    const lessonArea = document.getElementById("lessonArea");

    if (!area || !lessonArea) return;

    if (course === "cybersecurity") {
        course = "cyber";
    }

    if (!lessons[course]) return;

    area.innerHTML = `
        <h3>${course.toUpperCase()}</h3>
        ${lessons[course].map((lesson, index) => `
            <article class="lesson-card">
                <h4>${lesson.title}</h4>
                <button onclick="openLesson('${course}', ${index})">
                    خوێندنەوەی وانە
                </button>
            </article>
        `).join("")}
    `;

    lessonArea.scrollIntoView({ behavior: "smooth" });
}

// Open lesson
function openLesson(course, index) {
    const lesson = lessons[course]?.[index];
    const area = document.getElementById("lessonContent");

    if (!lesson || !area) return;

    stopLesson();

    area.innerHTML = `
        <button onclick="openCourse('${course}')">
            گەڕانەوە بۆ وانەکان
        </button>

        <h2>${lesson.title}</h2>

        <div class="audio-controls">
            <label>زمانی خوێندنەوە:</label>
            <select id="voiceLanguage">
                <option value="ku-IQ">کوردی</option>
                <option value="en-US">English</option>
            </select>

            <label>خێرایی:</label>
            <select id="voiceSpeed">
                <option value="0.7">هێواش</option>
                <option value="1" selected>ئاسایی</option>
                <option value="1.2">خێرا</option>
                <option value="1.5">زۆر خێرا</option>
            </select>

            <div>
                <button onclick="speakLesson()">▶️ دەستپێکردن</button>
                <button onclick="pauseLesson()">⏸️ وەستان</button>
                <button onclick="resumeLesson()">▶️ بەردەوامبوون</button>
                <button onclick="repeatLesson()">🔁 دووبارەکردنەوە</button>
                <button onclick="repeatSentence()">🗣️ دووبارەکردنەوەی ڕستە</button>
                <button onclick="stopLesson()">⏹️ ڕاگرتن</button>
            </div>
        </div>

        <div id="lessonText">${lesson.content}</div>
    `;

    area.scrollIntoView({ behavior: "smooth" });
}

// Get lesson text
function getLessonText() {
    const textArea = document.getElementById("lessonText");
    return textArea ? textArea.innerText : "";
}

// Prepare speech
function createSpeech(text) {
    if (!("speechSynthesis" in window)) {
        alert("خوێندنەوەی دەنگی لەم وێبگەڕەدا پشتگیری ناکرێت.");
        return null;
    }

    const utterance = new SpeechSynthesisUtterance(text);

    const language = document.getElementById("voiceLanguage")?.value || "ku-IQ";
    const speed = Number(document.getElementById("voiceSpeed")?.value || 1);

    utterance.lang = language;
    utterance.rate = speed;

    return utterance;
}

// Play whole lesson
function speakLesson() {
    const text = getLessonText();
    if (!text) return;

    window.speechSynthesis.cancel();

    const speech = createSpeech(text);
    if (speech) window.speechSynthesis.speak(speech);
}

// Pause
function pauseLesson() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.pause();
    }
}

// Resume
function resumeLesson() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.resume();
    }
}

// Stop
function stopLesson() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

// Repeat whole lesson
function repeatLesson() {
    speakLesson();
}

// Repeat first sentence
function repeatSentence() {
    const text = getLessonText();
    if (!text) return;

    const sentences = text.match(/[^.!؟?]+[.!؟?]?/g) || [text];
    const firstSentence = sentences.find(sentence => sentence.trim());

    if (!firstSentence) return;

    window.speechSynthesis.cancel();

    const speech = createSpeech(firstSentence.trim());
    if (speech) window.speechSynthesis.speak(speech);
}

// Console message
console.log("IT Academy Lessons Ready");

