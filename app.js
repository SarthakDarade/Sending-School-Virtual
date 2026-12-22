const STUDENTS = [
  { roll: 1, name: "Aarav Rajesh Patil" },
  { roll: 2, name: "Aditi Santosh Kulkarni" },
  { roll: 3, name: "Aditya Prakash Jadhav" },
  { roll: 4, name: "Aishwarya Vijay Deshmukh" },
  { roll: 5, name: "Ajinkya Mahesh Shinde" },
  { roll: 6, name: "Akshay Ramesh Chavan" },
  { roll: 7, name: "Amey Milind Joshi" },
  { roll: 8, name: "Aniket Dattatray Pawar" },
  { roll: 9, name: "Anjali Suresh Mane" },
  { roll: 10, name: "Ankita Dilip Sawant" },
  { roll: 11, name: "Atharva Sandeep Bhosale" },
  { roll: 12, name: "Ashwini Deepak Salunkhe" },
  { roll: 13, name: "Bhagyashri Sanjay Gaikwad" },
  { roll: 14, name: "Chinmay Ravindra Gokhale" },
  { roll: 15, name: "Deepali Ganesh Kadam" },
  { roll: 16, name: "Divya Narayan Mohite" },
  { roll: 17, name: "Ganesh Vitthal Nalawade" },
  { roll: 18, name: "Gauri Ashok Ghatge" },
  { roll: 19, name: "Gaurav Mohan Suryawanshi" },
  { roll: 20, name: "Gayatri Kishor Sutar" },
  { roll: 21, name: "Harshada Pravin Kumbhar" },
  { roll: 22, name: "Harshvardhan Vilas Kore" },
  { roll: 23, name: "Janhavi Hemant Deshpande" },
  { roll: 24, name: "Kalyani Nitin Magdum" },
  { roll: 25, name: "Kedar Shrikant Ranade" },
  { roll: 26, name: "Ketaki Anand Phadke" },
  { roll: 27, name: "Kiran Baburao Chougule" },
  { roll: 28, name: "Komal Rajendra Birajdar" },
  { roll: 29, name: "Madhura Suhas Sathe" },
  { roll: 30, name: "Mahesh Tukaram Kamble" },
  { roll: 31, name: "Manasi Vinayak Thorat" },
  { roll: 32, name: "Mandar Shashikant Shelar" },
  { roll: 33, name: "Mayur Balkrishna Powar" },
  { roll: 34, name: "Mayuri Pandurang Nikam" },
  { roll: 35, name: "Mrunal Pramod Jagtap" },
  { roll: 36, name: "Mugdha Sudhir Rane" },
  { roll: 37, name: "Nandini Kiran Dalvi" },
  { roll: 38, name: "Neha Umesh Tawde" },
  { roll: 39, name: "Nikhil Subhash Shirke" },
  { roll: 40, name: "Nikita Balasaheb Lad" },
  { roll: 41, name: "Nilesh Eknath Gurav" },
  { roll: 42, name: "Omkar Shivaji Patil" },
  { roll: 43, name: "Pallavi Dnyaneshwar Mali" },
  { roll: 44, name: "Pankaj Madhukar Yadav" },
  { roll: 45, name: "Parth Abhijit Kulkarni" },
  { roll: 46, name: "Pooja Laxman Jadhav" },
  { roll: 47, name: "Prachi Sunil Shinde" },
  { roll: 48, name: "Prajakta Sanjay More" },
  { roll: 49, name: "Pranav Vivek Deshmukh" },
  { roll: 50, name: "Pranjal Rajesh Pawar" },
  { roll: 51, name: "Prasad Chandrakant Mane" },
  { roll: 52, name: "Prathamesh Ajit Chavan" },
  { roll: 53, name: "Priyanka Shamrao Sawant" },
  { roll: 54, name: "Rahul Vasant Bhosale" },
  { roll: 55, name: "Rasika Mohan Joshi" },
  { roll: 56, name: "Revati Mahesh Salunkhe" },
  { roll: 57, name: "Rohan Dilip Gaikwad" },
  { roll: 58, name: "Rohini Narayan Kadam" },
  { roll: 59, name: "Rohit Prakash Mohite" },
  { roll: 60, name: "Rupali Suresh Nalawade" },
  { roll: 61, name: "Rushikesh Santosh Ghatge" },
  { roll: 62, name: "Rutuja Ramesh Kore" },
  { roll: 63, name: "Rutvik Pravin Magdum" },
  { roll: 64, name: "Sachin Dattatray Powar" },
  { roll: 65, name: "Sagar Vilas Suryawanshi" },
  { roll: 66, name: "Sakshi Milind Patil" },
  { roll: 67, name: "Samruddhi Ashok Chougule" },
  { roll: 68, name: "Sanika Sandeep Birajdar" },
  { roll: 69, name: "Sanket Kishor Thorat" },
  { roll: 70, name: "Saurabh Hemant Shelar" },
  { roll: 71, name: "Sayali Nitin Nikam" },
  { roll: 72, name: "Sharayu Anand Jagtap" },
  { roll: 73, name: "Shravani Suhas Dalvi" },
  { roll: 74, name: "Shreyas Shrikant Shirke" },
  { roll: 75, name: "Shruti Rajendra Lad" },
  { roll: 76, name: "Shubham Baburao Gurav" },
  { roll: 77, name: "Siddharth Vinayak Tamboli" },
  { roll: 78, name: "Siddhi Pandurang Mujawar" },
  { roll: 79, name: "Sneha Shashikant Shaikh" },
  { roll: 80, name: "Soham Balkrishna Nadaf" },
  { roll: 81, name: "Sonali Pramod Sutar" },
  { roll: 82, name: "Sujata Sudhir Kumbhar" },
  { roll: 83, name: "Suraj Subhash Mali" },
  { roll: 84, name: "Swapnil Eknath Yadav" },
  { roll: 85, name: "Swapnali Madhukar Kamble" },
  { roll: 86, name: "Tanmay Abhijit More" },
  { roll: 87, name: "Tanvi Laxman Rane" },
  { roll: 88, name: "Tejas Chandrakant Tawde" },
  { roll: 89, name: "Tejaswini Ajit Sathe" },
  { roll: 90, name: "Tushar Vasant Deshpande" },
  { roll: 91, name: "Vaibhav Shamrao Phadke" },
  { roll: 92, name: "Vaishnavi Deepak Ranade" },
  { roll: 93, name: "Varsha Ravindra Gokhale" },
  { roll: 94, name: "Vedant Ganesh Patil" },
  { roll: 95, name: "Vikram Shivaji Jadhav" },
  { roll: 96, name: "Vishal Dnyaneshwar Shinde" },
  { roll: 97, name: "Vivek Sunil Pawar" },
  { roll: 98, name: "Yash Sanjay Mane" },
  { roll: 99, name: "Yogesh Umesh Kulkarni" },
  { roll: 100, name: "Zoya Salim Mujawar" }
];

const state = {
  marks: {},
  filter: "all",
  search: ""
};

const els = {
  classSelect: document.getElementById("classSelect"),
  dateInput: document.getElementById("attendanceDate"),
  teacherName: document.getElementById("teacherName"),
  principalEmail: document.getElementById("principalEmail"),
  totalCount: document.getElementById("totalCount"),
  presentCount: document.getElementById("presentCount"),
  absentCount: document.getElementById("absentCount"),
  pendingCount: document.getElementById("pendingCount"),
  progressText: document.getElementById("progressText"),
  attendanceRate: document.getElementById("attendanceRate"),
  presentBar: document.getElementById("presentBar"),
  absentBar: document.getElementById("absentBar"),
  searchInput: document.getElementById("searchInput"),
  filterButtons: document.querySelectorAll(".filter-btn"),
  markRemainingBtn: document.getElementById("markRemainingBtn"),
  resetBtn: document.getElementById("resetBtn"),
  rosterList: document.getElementById("rosterList"),
  emptyState: document.getElementById("emptyState"),
  bottomSummaryText: document.getElementById("bottomSummaryText"),
  openReportBtn: document.getElementById("openReportBtn"),
  reportModal: document.getElementById("reportModal"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  modalMeta: document.getElementById("modalMeta"),
  repTotal: document.getElementById("repTotal"),
  repPresent: document.getElementById("repPresent"),
  repAbsent: document.getElementById("repAbsent"),
  repPercent: document.getElementById("repPercent"),
  unmarkedWarning: document.getElementById("unmarkedWarning"),
  unmarkedWarnCount: document.getElementById("unmarkedWarnCount"),
  absentListBox: document.getElementById("absentListBox"),
  emailToPreview: document.getElementById("emailToPreview"),
  emailBodyPreview: document.getElementById("emailBodyPreview"),
  copyReportBtn: document.getElementById("copyReportBtn"),
  gmailLink: document.getElementById("gmailLink"),
  mailtoLink: document.getElementById("mailtoLink"),
  toast: document.getElementById("toast")
};

let toastTimer = null;

function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

function storageKey() {
  return `ssv-attendance::${els.classSelect.value}::${els.dateInput.value}`;
}

function loadSavedMarks() {
  try {
    const raw = localStorage.getItem(storageKey());
    state.marks = raw ? JSON.parse(raw) : {};
  } catch {
    state.marks = {};
  }
}

function saveMarks() {
  try {
    localStorage.setItem(storageKey(), JSON.stringify(state.marks));
  } catch {
    // Ignore storage quota errors
  }
}

function getSummary() {
  let present = 0;
  let absent = 0;
  const absentStudents = [];

  for (const student of STUDENTS) {
    const mark = state.marks[student.roll];
    if (mark === "present") {
      present++;
    } else if (mark === "absent") {
      absent++;
      absentStudents.push(student);
    }
  }

  const total = STUDENTS.length;
  const pending = total - present - absent;
  const marked = present + absent;
  const percent = marked > 0 ? ((present / total) * 100).toFixed(1) : "0.0";

  return { total, present, absent, pending, marked, percent, absentStudents };
}

function updateStats() {
  const { total, present, absent, pending, marked, percent } = getSummary();

  els.totalCount.textContent = total;
  els.presentCount.textContent = present;
  els.absentCount.textContent = absent;
  els.pendingCount.textContent = pending;

  els.progressText.textContent = `${marked} of ${total} marked`;
  els.attendanceRate.textContent = marked > 0 ? `Attendance: ${percent}%` : "Attendance: —";

  els.presentBar.style.width = `${(present / total) * 100}%`;
  els.absentBar.style.width = `${(absent / total) * 100}%`;

  els.bottomSummaryText.textContent =
    pending === 0
      ? `All ${total} students marked — ${present} Present, ${absent} Absent.`
      : `${present} Present · ${absent} Absent · ${pending} Unmarked`;
}

function getVisibleStudents() {
  const q = state.search.trim().toLowerCase();

  return STUDENTS.filter((student) => {
    const mark = state.marks[student.roll] || "pending";
    if (state.filter !== "all" && mark !== state.filter) {
      return false;
    }

    if (!q) return true;
    return (
      student.name.toLowerCase().includes(q) ||
      String(student.roll).includes(q)
    );
  });
}

function renderRoster() {
  const list = getVisibleStudents();
  els.rosterList.innerHTML = "";

  if (list.length === 0) {
    els.emptyState.classList.remove("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  const fragment = document.createDocumentFragment();

  for (const student of list) {
    const status = state.marks[student.roll];
    const li = document.createElement("li");
    li.className = "student-row" + (status === "absent" ? " is-absent" : "");
    li.dataset.roll = student.roll;

    const rollSpan = document.createElement("span");
    rollSpan.className = "roll-badge";
    rollSpan.textContent = String(student.roll).padStart(2, "0");

    const nameSpan = document.createElement("span");
    nameSpan.className = "student-name";
    nameSpan.textContent = student.name;

    const actions = document.createElement("div");
    actions.className = "status-toggle";

    const presentBtn = document.createElement("button");
    presentBtn.type = "button";
    presentBtn.className = "mark-btn present" + (status === "present" ? " active" : "");
    presentBtn.dataset.action = "present";
    presentBtn.textContent = "Present";

    const absentBtn = document.createElement("button");
    absentBtn.type = "button";
    absentBtn.className = "mark-btn absent" + (status === "absent" ? " active" : "");
    absentBtn.dataset.action = "absent";
    absentBtn.textContent = "Absent";

    actions.append(presentBtn, absentBtn);
    li.append(rollSpan, nameSpan, actions);
    fragment.appendChild(li);
  }

  els.rosterList.appendChild(fragment);
}

function buildEmailContent() {
  const summary = getSummary();
  const className = els.classSelect.value;
  const dateStr = els.dateInput.value;
  const teacher = els.teacherName.value.trim() || "Class Teacher";

  const subject = `Daily Attendance Report - ${className} (${dateStr})`;

  const absentLines =
    summary.absentStudents.length > 0
      ? summary.absentStudents
        .map((s, idx) => `${idx + 1}. Roll No. ${String(s.roll).padStart(2, "0")} - ${s.name}`)
        .join("\n")
      : "None (100% Attendance today)";

  const body = [
    "Respected Principal,",
    "",
    `Please find below the attendance summary for ${className} on ${dateStr}:`,
    "",
    `Total Students : ${summary.total}`,
    `Present        : ${summary.present}`,
    `Absent         : ${summary.absent}`,
    `Unmarked       : ${summary.pending}`,
    `Attendance %   : ${summary.percent}%`,
    "",
    "List of Absent Students:",
    absentLines,
    "",
    "Regards,",
    teacher,
    "The New High School & Junior College, Kolhapur"
  ].join("\n");

  return { subject, body, summary };
}

function openReportModal() {
  const { subject, body, summary } = buildEmailContent();
  const to = els.principalEmail.value.trim() || "principal@shahuvidyalaya.edu.in";

  els.modalMeta.textContent = `${els.classSelect.value} · ${els.dateInput.value}`;
  els.repTotal.textContent = summary.total;
  els.repPresent.textContent = summary.present;
  els.repAbsent.textContent = summary.absent;
  els.repPercent.textContent = `${summary.percent}%`;

  if (summary.pending > 0) {
    els.unmarkedWarnCount.textContent = summary.pending;
    els.unmarkedWarning.classList.remove("hidden");
  } else {
    els.unmarkedWarning.classList.add("hidden");
  }

  if (summary.absentStudents.length === 0) {
    els.absentListBox.textContent = "No absent students marked.";
  } else {
    const chips = document.createElement("div");
    chips.className = "absent-chips";
    for (const s of summary.absentStudents) {
      const chip = document.createElement("span");
      chip.className = "absent-chip";
      chip.textContent = `#${String(s.roll).padStart(2, "0")} ${s.name}`;
      chips.appendChild(chip);
    }
    els.absentListBox.innerHTML = "";
    els.absentListBox.appendChild(chips);
  }

  els.emailToPreview.textContent = `To: ${to}`;
  els.emailBodyPreview.textContent = body;

  const encodedTo = encodeURIComponent(to);
  const encodedSub = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  els.mailtoLink.href = `mailto:${encodedTo}?subject=${encodedSub}&body=${encodedBody}`;
  els.gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodedTo}&su=${encodedSub}&body=${encodedBody}`;

  els.reportModal.classList.remove("hidden");
}

function closeReportModal() {
  els.reportModal.classList.add("hidden");
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.add("hidden");
  }, 2400);
}

function bindEvents() {
  els.rosterList.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) return;

    const row = btn.closest(".student-row");
    const roll = Number(row.dataset.roll);
    const action = btn.dataset.action;

    if (state.marks[roll] === action) {
      delete state.marks[roll];
    } else {
      state.marks[roll] = action;
    }

    saveMarks();
    updateStats();
    renderRoster();
  });

  els.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderRoster();
  });

  els.filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      els.filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      renderRoster();
    });
  });

  els.markRemainingBtn.addEventListener("click", () => {
    let changed = 0;
    for (const student of STUDENTS) {
      if (!state.marks[student.roll]) {
        state.marks[student.roll] = "present";
        changed++;
      }
    }
    if (changed === 0) {
      showToast("All students are already marked.");
      return;
    }
    saveMarks();
    updateStats();
    renderRoster();
    showToast(`Marked ${changed} remaining student(s) as Present.`);
  });

  els.resetBtn.addEventListener("click", () => {
    if (Object.keys(state.marks).length === 0) return;
    state.marks = {};
    saveMarks();
    updateStats();
    renderRoster();
    showToast("Attendance cleared for this session.");
  });

  [els.classSelect, els.dateInput].forEach((input) => {
    input.addEventListener("change", () => {
      loadSavedMarks();
      updateStats();
      renderRoster();
    });
  });

  els.openReportBtn.addEventListener("click", openReportModal);
  els.closeModalBtn.addEventListener("click", closeReportModal);

  els.reportModal.addEventListener("click", (event) => {
    if (event.target === els.reportModal) {
      closeReportModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !els.reportModal.classList.contains("hidden")) {
      closeReportModal();
    }
  });

  els.copyReportBtn.addEventListener("click", async () => {
    const { subject, body } = buildEmailContent();
    const fullText = `Subject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast("Email report copied to clipboard.");
    } catch {
      showToast("Could not copy automatically. Please copy from the preview.");
    }
  });
}

function init() {
  els.dateInput.value = todayISO();
  loadSavedMarks();
  updateStats();
  renderRoster();
  bindEvents();
}

init();
