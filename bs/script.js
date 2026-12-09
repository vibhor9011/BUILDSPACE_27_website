const $ = id => document.getElementById(id), C = CONFIG;
$("reg").href = C.REGISTER_URL;
// countdown
const pad = n => String(n).padStart(2, "0");
if (C.EVENT_DATE) { const t = new Date(C.EVENT_DATE).getTime();
  const tick = () => { const x = Math.max(0, t - Date.now()); $("d").textContent = pad(Math.floor(x/864e5)); $("h").textContent = pad(Math.floor(x%864e5/36e5)); $("m").textContent = pad(Math.floor(x%36e5/6e4)); $("s").textContent = pad(Math.floor(x%6e4/1e3)); };
  tick(); setInterval(tick, 1000);
} else { $("count").hidden = true; $("tba").hidden = false; }
// decorative: binary + floaters
$("home").querySelector(".binary").textContent = Array.from({length: 600}, () => Math.random() < .5 ? 0 : 1).join(" ");
const cols = ["#2E80CF", "#D34C3F", "#1F4CA5", "#FFF0B3", "#A49796"];
$("home").querySelector(".floaters").innerHTML = Array.from({length: 12}, (_, i) => `<i style="left:${(i*83)%96}%;top:${(i*47)%88}%;width:${12+(i%4)*8}px;height:${12+(i%4)*8}px;background:${cols[i%5]};animation-delay:${-i*.9}s"></i>`).join("");
// tracks
const shapes = { cube: "▣", prism: "◆", tri: "▲", ring: "◎" };
$("trackGrid").innerHTML = C.TRACKS.map(t => `<article class="card trk rv"><div class="shape s-${t.shape}">${shapes[t.shape] || "■"}</div><h3>${esc(t.name)}</h3><p>${esc(t.desc)}</p></article>`).join("");
// timeline
$("tl").innerHTML = C.TIMELINE.map((x, i) => `<button class="step rv${i ? "" : " on"}" data-i="${i}"><b>${i+1}</b><span>${esc(x[0])}</span></button>`).join("");
const showStep = i => { $("tlDetail").innerHTML = `<h3>${esc(C.TIMELINE[i][0])}</h3><p>${esc(C.TIMELINE[i][1])}</p>`; document.querySelectorAll(".step").forEach((s, j) => s.classList.toggle("on", i === j)); };
$("tl").addEventListener("click", e => { const b = e.target.closest(".step"); if (b) showStep(+b.dataset.i); }); showStep(0);
// prizes
$("podium").innerHTML = [C.PRIZES[1], C.PRIZES[0], C.PRIZES[2]].filter(Boolean).map(p => `<article class="pod p${p.rank} rv"><div class="medal">${p.rank}</div><h3>${esc(p.place)}</h3><p>${esc(p.note)}</p></article>`).join("");
$("special").innerHTML = C.SPECIAL.map(s => `<div class="card sky rv"><p>${esc(s)}</p></div>`).join("");
// sponsors
$("spons").innerHTML = C.SPONSORS.map(([n, k]) => `<h3 class="sh">${esc(n)}</h3><div class="slots">${Array.from({length: k + 1}, () => `<div class="slot">Logo placeholder</div>`).join("")}</div>`).join("");
// faq
$("faqList").innerHTML = C.FAQS.map(([q, a], i) => `<div class="faq"><button aria-expanded="false" aria-controls="a${i}">${esc(q)}<span>+</span></button><div class="ans" id="a${i}"><p>${esc(a)}</p></div></div>`).join("");
$("faqList").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const o = b.parentElement.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
// contact
$("contacts").innerHTML = C.CONTACTS.map(c => `<p><b>${esc(c.name)}</b>, ${esc(c.role)}<br>${esc(c.phone)}</p>`).join("");
$("mail").href = "mailto:" + C.EMAIL; $("mail").textContent = C.EMAIL; $("ig").href = C.SOCIAL.instagram; $("li").href = C.SOCIAL.linkedin;
$("form").addEventListener("submit", e => { e.preventDefault(); const f = new FormData(e.target);
  location.href = `mailto:${C.EMAIL}?subject=${encodeURIComponent("BUILDSPACE '27 enquiry from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\n" + f.get("email"))}`;
  $("fmsg").textContent = "Opening your email app…"; });
// hero parallax (pointer devices only)
if (matchMedia("(hover:hover)").matches && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  const st = $("stage"); $("home").addEventListener("pointermove", e => { const x = (e.clientX / innerWidth - .5) * 14, y = (e.clientY / innerHeight - .5) * -14; st.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`; });
}
reveal();
