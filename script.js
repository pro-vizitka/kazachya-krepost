const copyBtn = document.querySelector("[data-copy]");
const copyNote = document.getElementById("copy-note");

if (copyBtn && copyNote) {
  copyBtn.addEventListener("click", async () => {
    const phone = copyBtn.getAttribute("data-copy") || "";
    try {
      await navigator.clipboard.writeText(phone);
      copyNote.textContent = "Номер скопирован: " + phone;
    } catch {
      copyNote.textContent = "Скопируйте вручную: " + phone;
    }
  });
}