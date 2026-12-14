const target = new Date("2027-01-05T08:00:00+07:00").getTime();
function tick(){
  const left = target - Date.now();
  const v = {
    days: Math.max(0, Math.floor(left / 86400000)),
    hours: Math.max(0, Math.floor(left / 3600000) % 24),
    minutes: Math.max(0, Math.floor(left / 60000) % 60),
    seconds: Math.max(0, Math.floor(left / 1000) % 60)
  };
  Object.entries(v).forEach(([id,n])=>{const el=document.getElementById(id);if(el)el.textContent=String(n).padStart(2,"0");});
}
tick(); setInterval(tick,1000);
const form=document.getElementById("rsvpForm");
form?.addEventListener("submit",e=>{
  e.preventDefault();
  const d=new FormData(form);
  const subject=encodeURIComponent("Phản hồi thiệp cưới Nhàn & Hương");
  const body=encodeURIComponent(`Tên: ${d.get("name")}\nPhản hồi: ${d.get("attendance")}\nLời chúc: ${d.get("message")||"Không có"}`);
  // Thay dongoctrung2207@gmail.com bằng email nhận phản hồi.
  location.href=`mailto:dongoctrung2207@gmail.com?subject=${subject}&body=${body}`;
});
const toTop=document.getElementById("toTop");
window.addEventListener("scroll",()=>toTop.classList.toggle("visible",window.scrollY>500));
toTop?.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
