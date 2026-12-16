
// IT ACADEMY - APP.JS

// کردنەوە و داخستنی مێنیو
const menuBtn = document.getElementById("menuBtn");
const mainMenu = document.getElementById("mainMenu");

if (menuBtn && mainMenu) {
  menuBtn.addEventListener("click", () => {
    mainMenu.classList.toggle("menu-open");
  });
}

// کردنەوەی بەشە فێرکارییەکان
function openCourse(course) {
  const lessonContent = document.getElementById("lessonContent");

  const courses = {
    programming: {
      title: "Programming",
      description: "بەخێربێیت بۆ بەشی پرۆگرامسازی. لێرە فێری بنەماکانی کۆدنووسین دەبیت."
    },
    cybersecurity: {
      title: "Cybersecurity",
      description: "بەخێربێیت بۆ بەشی ئاسایشی سایبەری و پاراستنی زانیاری."
    },
    ai: {
      title: "Artificial Intelligence",
      description: "بەخێربێیت بۆ بەشی زیرەکی دەستکرد و فێربوونی AI."
    },
    it: {
      title: "IT Fundamentals",
      description: "بەخێربێیت بۆ بەشی بنەماکانی تەکنەلۆژیای زانیاری."
    }
  };

  const selected = courses[course];

  if (!selected || !lessonContent) return;

  lessonContent.innerHTML = `
    <h3>${selected.title}</h3>
    <p>${selected.description}</p>
    <p>وانەکان بە زوویی زیاد دەکرێن.</p>
  `;

  document.getElementById("lessonArea").scrollIntoView({
    behavior: "smooth"
  });
}

// پەیامی بەخێرهاتن
document.addEventListener("DOMContentLoaded", () => {
  console.log("IT Academy is ready!");
});
