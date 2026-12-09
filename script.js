// زر رسالة الترحيب
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");

welcomeBtn.addEventListener("click", function () {
  welcomeMsg.textContent = "أهلاً وسهلاً بك في صفحتي البحثية! نتمنى لك قراءة ممتعة 🌟";
});

// زر تغيير لون الخلفية
const colorBtn = document.getElementById("colorBtn");
const colors = ["#f3f6fb", "#fff4e6", "#e8f5e9", "#fce4ec", "#e3f2fd"];
let colorIndex = 0;

colorBtn.addEventListener("click", function () {
  colorIndex = (colorIndex + 1) % colors.length;
  document.body.style.backgroundColor = colors[colorIndex];
});

// زر إظهار / إخفاء الملخص
const toggleBtn = document.getElementById("toggleBtn");
const summary = document.getElementById("summary");

toggleBtn.addEventListener("click", function () {
  summary.classList.toggle("hidden");
});
