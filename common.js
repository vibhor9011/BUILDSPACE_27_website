const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NAV = [["Home","index.html#home"],["About","index.html#about"],["Tracks","index.html#tracks"],["Timeline","index.html#timeline"],["Prizes","index.html#prizes"],["Sponsors","index.html#sponsors"],["FAQs","index.html#faqs"],["Events","events.html"],["Contact","index.html#contact"]];
document.body.insertAdjacentHTML("afterbegin", `<header class="nav"><a class="brand" href="index.html#home"><img src="assets/wordmark.webp" alt="BUILDSPACE '27"></a>
<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<nav class="links">${NAV.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join("")}<a class="btn btn-red" href="${CONFIG.REGISTER_URL}" target="_blank" rel="noopener">Register Now</a></nav></header>`);
document.body.insertAdjacentHTML("beforeend", `<footer class="foot"><img src="assets/wordmark.webp" alt="BUILDSPACE '27"><p class="big">Space for Ideas to Take Shape.</p><p>Think. Create. Build.</p><p>Organised by Notion Community, VIT Bhopal.</p>
<div class="flinks">${NAV.map(n=>`<a href="${n[1]}">${n[0]}</a>`).join("")}<a href="${CONFIG.SOCIAL.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${CONFIG.SOCIAL.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div>
<small>© 2027 BUILDSPACE '27 · Notion Community, VIT Bhopal. All rights reserved.</small></footer>`);
const nav = document.querySelector(".nav"), burger = document.querySelector(".burger");
burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
nav.querySelectorAll(".links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
const reveal = () => document.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
