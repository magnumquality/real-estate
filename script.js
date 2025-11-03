// تحميل المشاريع من localStorage
document.addEventListener("DOMContentLoaded", () => {
  const projectsGrid = document.getElementById("projectsGrid");
  const stored = JSON.parse(localStorage.getItem("projects")) || [];

  if (projectsGrid) {
    projectsGrid.innerHTML = stored.map(
      p => `
      <div class="project-card">
        <img src="${p.img}" alt="">
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
        </div>
      </div>`
    ).join("");
  }

  const form = document.getElementById("addProjectForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("projectName").value;
      const desc = document.getElementById("projectDesc").value;
      const img = document.getElementById("projectImg").value;

      const newProject = { name, desc, img };
      stored.push(newProject);
      localStorage.setItem("projects", JSON.stringify(stored));
      alert("تمت إضافة المشروع بنجاح ✅");
      form.reset();
    });
  }
});

// زر تغيير اللغة (بسيط رمزي)
function toggleLanguage() {
  alert("ميزة تغيير اللغة سيتم تفعيلها لاحقًا 🌐");
}