// Bobot nilai huruf (skala 4.0)
const BOBOT = { "A": 4, "A-": 3.7, "B+": 3.3, "B": 3, "B-": 2.7, "C+": 2.3, "C": 2, "D": 1, "E": 0 };

// Ambil elemen dari HTML
const courseName = document.getElementById("courseName");
const courseSks = document.getElementById("courseSks");
const courseGrade = document.getElementById("courseGrade");
const addBtn = document.getElementById("addBtn");
const errorMessage = document.getElementById("errorMessage");
const emptyMessage = document.getElementById("emptyMessage");
const courseList = document.getElementById("courseList");
const totalSksEl = document.getElementById("totalSks");
const ipkValueEl = document.getElementById("ipkValue");
const predikatEl = document.getElementById("predikat");

// Data disimpan di array courses, diambil dari localStorage jika ada
let courses = [];
try {
  courses = JSON.parse(localStorage.getItem("courses")) || [];
} catch (e) {
  courses = [];
}

function saveCourses() {
  try {
    localStorage.setItem("courses", JSON.stringify(courses));
  } catch (e) {
    // abaikan jika penyimpanan diblokir browser
  }
}

function hitungIPK() {
  let totalSks = 0;
  let totalPoin = 0;
  courses.forEach(function (c) {
    totalSks += c.sks;
    totalPoin += c.sks * BOBOT[c.grade];
  });
  const ipk = totalSks === 0 ? 0 : totalPoin / totalSks;
  return { totalSks: totalSks, ipk: ipk };
}

function tentukanPredikat(ipk, totalSks) {
  if (totalSks === 0) return "-";
  if (ipk >= 3.5) return "Sangat Memuaskan";
  if (ipk >= 3.0) return "Memuaskan";
  if (ipk >= 2.0) return "Cukup";
  return "Perlu Ditingkatkan";
}

function renderCourses() {
  courseList.innerHTML = "";

  courses.forEach(function (c, index) {
    const li = document.createElement("li");

    const info = document.createElement("div");
    info.className = "course-info";

    const nameEl = document.createElement("span");
    nameEl.className = "course-name";
    nameEl.textContent = c.name; // textContent agar aman dari kode HTML

    const metaEl = document.createElement("span");
    metaEl.className = "course-meta";
    metaEl.textContent = c.sks + " SKS • Nilai " + c.grade;

    info.appendChild(nameEl);
    info.appendChild(metaEl);

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", function () {
      deleteCourse(index);
    });

    li.appendChild(info);
    li.appendChild(delBtn);
    courseList.appendChild(li);
  });

  emptyMessage.hidden = courses.length > 0;

  const hasil = hitungIPK();
  totalSksEl.textContent = hasil.totalSks;
  ipkValueEl.textContent = hasil.ipk.toFixed(2);
  predikatEl.textContent = tentukanPredikat(hasil.ipk, hasil.totalSks);
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = message === "";
}

function addCourse() {
  const name = courseName.value.trim();

  if (name === "") {
    showError("Nama mata kuliah tidak boleh kosong.");
    return;
  }

  showError("");
  courses.push({
    name: name,
    sks: Number(courseSks.value),
    grade: courseGrade.value
  });

  courseName.value = "";
  courseName.focus();
  saveCourses();
  renderCourses();
}

function deleteCourse(index) {
  courses.splice(index, 1);
  saveCourses();
  renderCourses();
}

addBtn.addEventListener("click", addCourse);

// Pesan error hilang begitu pengguna mulai mengetik
courseName.addEventListener("input", function () {
  showError("");
});

courseName.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addCourse();
});

renderCourses();
