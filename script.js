const weddingDate = new Date("2027-01-03T10:00:00+07:00").getTime();

function updateCountdown() {
  const distance = weddingDate - Date.now();
  const values = {
    days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((distance / 1000) % 60))
  };
  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

const form = document.getElementById("rsvpForm");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name");
  const attendance = data.get("attendance");
  const message = data.get("message") || "Không có lời nhắn";
  const subject = encodeURIComponent("Xác nhận tham dự tiệc cưới Nhàn & Vy");
  const body = encodeURIComponent(`Tên khách mời: ${name}\nPhản hồi: ${attendance}\nLời chúc: ${message}`);
  // Thay email bên dưới bằng địa chỉ email của cô dâu/chú rể.
  window.location.href = `mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;
});

const musicButton = document.getElementById("musicButton");
const music = document.getElementById("weddingMusic");
musicButton?.addEventListener("click", async () => {
  if (!music || !music.querySelector("source")) {
    alert("Bạn hãy thêm file assets/music.mp3 và bật dòng source trong index.html để sử dụng nhạc nền.");
    return;
  }
  if (music.paused) {
    try { await music.play(); musicButton.setAttribute("aria-pressed", "true"); musicButton.querySelector("span").textContent = "Tắt nhạc"; }
    catch { alert("Trình duyệt chưa cho phép phát nhạc. Hãy chạm lại nút Nhạc."); }
  } else {
    music.pause();
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.querySelector("span").textContent = "Nhạc";
  }
});
