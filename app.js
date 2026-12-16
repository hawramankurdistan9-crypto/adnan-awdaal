
// IT ACADEMY - LESSON SYSTEM

const menuBtn = document.getElementById("menuBtn");
const mainMenu = document.getElementById("mainMenu");

if (menuBtn && mainMenu) {
  menuBtn.addEventListener("click", () => {
    mainMenu.classList.toggle("menu-open");
  });
}

const lessons = {
  programming: [
    {
      title: "وانەی ١: Programming چییە؟",
      content: `
        <h3>Programming چییە؟</h3>
        <p>
          Programming پرۆسەی نووسینی فەرمانە بۆ کۆمپیوتەر،
          بۆ ئەوەی کارێکی دیاریکراو ئەنجام بدات.
        </p>
        <h4>بۆچی پرۆگرامسازی گرنگە؟</h4>
        <p>
          بە پرۆگرامسازی دەتوانین وێبسایت،
          ئەپلیکەیشن، یاری و سیستەمی زیرەکی دەستکرد درووست بکەین.
        </p>
        <h4>نموونە:</h4>
        <pre><code>console.log("Hello World");</code></pre>
        <p>ئەم کۆدە وشەی Hello World لە کۆنسۆڵ پیشان دەدات.</p>
      `
    }
  ],

  cybersecurity: [
    {
      title: "وانەی ١: Cybersecurity چییە؟",
      content: `
        <h3>Cybersecurity چییە؟</h3>
        <p>
          ئاسایشی سایبەری کۆمەڵێک ڕێگا و تەکنەلۆژیایە
          بۆ پاراستنی کۆمپیوتەر، تۆڕ و زانیاری.
        </p>
        <h4>ئامانجەکان</h4>
        <p>پاراستنی نهێنی، دروستی و بەردەستبوونی داتا.</p>
      `
    }
  ],

  ai: [
    {
      title: "وانەی ١: AI چییە؟",
      content: `
        <h3>Artificial Intelligence چییە؟</h3>
        <p>
          AI واتە زیرەکی دەستکرد؛ ئەو تەکنەلۆژیایانەی
          کە سیستەمەکان یارمەتیدەدەن لە داتا فێر ببن
          و هەندێک ئەرک ئەنجام بدەن.
        </p>
      `
    }
  ],

  it: [
    {
      title: "وانەی ١: IT چییە؟",
      content: `
        <h3>Information Technology</h3>
        <p>
          IT بریتییە لە بەکارهێنانی کۆمپیوتەر،
          نەرمەکاڵا و تۆڕ بۆ هەڵگرتن و گواستنەوەی زانیاری.
        </p>
      `
    }
  ]
};

function openCourse(course) {
  const area = document.getElementById("lessonContent");
  const lessonArea = document.getElementById("lessonArea");

  if (!lessons[course] || !area) return;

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

function openLesson(course, index) {
  const lesson = lessons[course][index];
  const area = document.getElementById("lessonContent");

  area.innerHTML = `
    <button onclick="openCourse('${course}')">گەڕانەوە بۆ وانەکان</button>
    <h2>${lesson.title}</h2>
    ${lesson.content}
  `;

  area.scrollIntoView({ behavior: "smooth" });
}

console.log("IT Academy Lessons Ready");
