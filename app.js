
// IT ACADEMY - DASHBOARD SYSTEM

// مێنیو
const menuBtn = document.getElementById("menuBtn");
const mainMenu = document.getElementById("mainMenu");

if (menuBtn && mainMenu) {
  menuBtn.addEventListener("click", () => {
    mainMenu.classList.toggle("menu-open");
  });
}

// بەشە فێرکارییەکان
const courseData = {
  programming: {
    title: "Programming",
    description: "فێربوونی پرۆگرامسازی، HTML، CSS، JavaScript و بنەماکانی کۆدنووسین."
  },

  cybersecurity: {
    title: "Cybersecurity",
    description: "فێربوونی ئاسایشی سایبەری، پاراستنی داتا و ناسینەوەی مەترسییەکان."
  },

  ai: {
    title: "Artificial Intelligence",
    description: "فێربوونی زیرەکی دەستکرد، Machine Learning و Deep Learning."
  },

  it: {
    title: "IT Fundamentals",
    description: "فێربوونی بنەماکانی کۆمپیوتەر، تۆڕ و تەکنەلۆژیای زانیاری."
  }
};

// کردنەوەی بەش
function openCourse(course) {
  const lessonContent = document.getElementById("lessonContent");
  const lessonArea = document.getElementById("lessonArea");

  const selected = courseData[course];

  if (!selected || !lessonContent) return;

  lessonContent.innerHTML = `
    <h3>${selected.title}</h3>
    <p>${selected.description}</p>
    <p>وانەکان لە قۆناغی داهاتوودا زیاد دەکرێن.</p>
  `;

  lessonArea.scrollIntoView({
    behavior: "smooth"
  });
}

// گۆڕینی مێنیو بۆ شێوازی مۆبایل
document.addEventListener("DOMContentLoaded", () => {
  console.log("IT Academy Dashboard Ready");
});
