let lang = "ar";

// تبديل اللغة
document.getElementById("lang").addEventListener("click", (e) => {
  lang = lang === "ar" ? "en" : "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-ar]").forEach((el) => {
    el.textContent = el.dataset[lang];
  });
  document.querySelectorAll(".icon").forEach((el) => {
    const label = lang === "ar" ? el.dataset.labelAr : el.dataset.labelEn;
    el.title = label;
    el.setAttribute("aria-label", label);
  });
  document.getElementById("initial").textContent = lang === "ar" ? "م" : "M";
  e.target.textContent = lang === "ar" ? "English" : "عربي";
});

// إنشاء ملف vCard وتنزيله
document.getElementById("save").addEventListener("click", () => {
  const ar = lang === "ar";
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    ar ? "N:السعيد;محمود;محمد;;" : "N:ALsaeed;Mahmod;Mohammed;;",
    ar ? "FN:محمود محمد السعيد" : "FN:Mahmod Mohammed ALsaeed",
    "TITLE:Full Stack Developer",
    "TEL;TYPE=CELL:+963965124356",
    "TEL;TYPE=CELL:+963912558104",
    "EMAIL:mahmodky0555@gmail.com",
    "URL:https://mahmod-portfolio.netlify.app/",
    "END:VCARD"
  ].join("\r\n");

  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "mahmod-alsaeed.vcf";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

// إذا ما في صورة، منشيلها ليطلع أول حرف من الاسم
const img = document.querySelector(".avatar img");
if (img) {
  if (img.complete && !img.naturalWidth) img.remove();
  else img.addEventListener("error", () => img.remove());
}
