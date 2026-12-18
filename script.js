// ===== ส่วนที่ใช้ทุกหน้า =====
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== หน้าโปรไฟล์: คำทักทายตามช่วงเวลา =====
const greetingEl = document.getElementById("greeting");
if (greetingEl) {
  const h = new Date().getHours();
  let text = "สวัสดีตอนเย็น";
  if (h >= 5 && h < 12) text = "สวัสดีตอนเช้า";
  else if (h >= 12 && h < 17) text = "สวัสดีตอนบ่าย";
  else if (h >= 17 && h < 21) text = "สวัสดีตอนเย็น";
  else text = "สวัสดีตอนดึก";
  greetingEl.textContent = text;
}

// ===== หน้าติดต่อ: ตรวจสอบฟอร์ม =====
const form = document.getElementById("contactForm");

if (form) {
  const summary = document.getElementById("summary");
  const message = document.getElementById("message");
  const count = document.getElementById("count");

  // กฎของแต่ละช่อง: คืนข้อความ error หรือ "" ถ้าถูกต้อง
  const rules = {
    name(v) {
      if (!v) return "กรุณากรอกชื่อ-นามสกุล";
      if (v.length < 2) return "ชื่อต้องมีอย่างน้อย 2 ตัวอักษร";
      return "";
    },
    email(v) {
      if (!v) return "กรุณากรอกอีเมล";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "รูปแบบอีเมลไม่ถูกต้อง เช่น you@example.com";
      return "";
    },
    phone(v) {
      if (!v) return "กรุณากรอกเบอร์โทรศัพท์";
      if (!/^0\d{9}$/.test(v)) return "เบอร์โทรต้องเป็นตัวเลข 10 หลัก ขึ้นต้นด้วย 0";
      return "";
    },
    subject(v) {
      if (!v) return "กรุณากรอกหัวข้อ";
      return "";
    },
    message(v) {
      if (!v) return "กรุณากรอกข้อความ";
      if (v.length < 10) return "ข้อความต้องมีอย่างน้อย 10 ตัวอักษร";
      return "";
    }
  };

  function validateField(id) {
    const input = document.getElementById(id);
    const box = input.closest(".field");
    const error = rules[id](input.value.trim());
    document.getElementById(id + "-msg").textContent = error;
    box.classList.toggle("invalid", error !== "");
    box.classList.toggle("valid", error === "");
    return error;
  }

  // ตรวจทันทีเมื่อออกจากช่อง และตรวจซ้ำขณะพิมพ์ถ้าช่องนั้นเคย error
  Object.keys(rules).forEach(id => {
    const input = document.getElementById(id);
    input.addEventListener("blur", () => validateField(id));
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("invalid")) validateField(id);
    });
  });

  // ช่องเบอร์โทรรับเฉพาะตัวเลข
  document.getElementById("phone").addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "");
  });

  message.addEventListener("input", () => { count.textContent = message.value.length; });

  form.addEventListener("submit", e => {
    e.preventDefault();

    const errors = Object.keys(rules).map(validateField).filter(Boolean);

    if (errors.length > 0) {
      summary.textContent = "กรอกข้อมูลไม่ครบถ้วน: พบ " + errors.length + " ช่องที่ต้องแก้ไข";
      summary.classList.add("show");
      form.querySelector(".invalid input, .invalid textarea").focus();
      return;
    }

    summary.classList.remove("show");
    alert("ส่งข้อความเสร็จสิ้น");

    form.reset();
    count.textContent = "0";
    form.querySelectorAll(".field").forEach(f => f.classList.remove("valid", "invalid"));
  });
}
