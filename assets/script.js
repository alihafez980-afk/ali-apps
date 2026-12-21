// روابط التحميل: استبدل القيم بروابط GitHub Releases أو Google Play بعد النشر.
// اتركها فارغة لتعطيل الزر مع رسالة «قريبًا».
const DOWNLOAD_URLS = {
  azkar: "",        // مثال: https://github.com/USERNAME/REPO/releases/download/v1.0/azkar.apk
  // لإضافة تطبيق جديد: ضيف سطر هنا بمفتاحه ورابط تحميله
};
const CONTACT_EMAIL = ""; // مثال: hello@example.com — يظهر في صفحة التواصل

document.querySelectorAll("[data-download]").forEach((el) => {
  const url = DOWNLOAD_URLS[el.dataset.download];
  if (url) {
    el.href = url;
  } else {
    el.setAttribute("aria-disabled", "true");
    el.title = "رابط التحميل هيتفعّل بعد النشر";
    if (!el.dataset.keepText) el.textContent = "التحميل قريبًا";
  }
});

const mail = document.querySelector("[data-contact-email]");
if (mail) {
  if (CONTACT_EMAIL) {
    mail.innerHTML = '<a href="mailto:' + CONTACT_EMAIL + '">' + CONTACT_EMAIL + "</a>";
  } else {
    mail.textContent = "هيتضاف بريد التواصل الرسمي مع إطلاق الموقع.";
  }
}

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
}

const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();
