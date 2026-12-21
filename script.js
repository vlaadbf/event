(function () {
  const C = window.INVITATIE;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const setAll = (sel, text) => $$(sel).forEach((el) => (el.textContent = text));

  // ---------- Completează textele din config ----------
  const date = new Date(C.data);
  const dataLunga = date.toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const dataScurta = date.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" });

  setAll("[data-bride]", C.mireasa);
  setAll("[data-groom]", C.mire);
  setAll("[data-initials]", C.mireasa[0] + "&" + C.mire[0]);
  setAll("[data-date-long]", dataLunga);
  setAll("[data-date-short]", dataScurta.replace(/\//g, "."));
  setAll("[data-message]", C.mesaj);
  setAll("[data-rsvp-deadline]", C.rsvpPanaLa);
  document.title = `${C.mireasa} & ${C.mire} · Invitație de nuntă`;

  if (C.parinti) setAll("[data-parents]", C.parinti); else $("[data-parents-wrap]").remove();
  if (C.nasi) setAll("[data-godparents]", C.nasi); else $("[data-godparents-wrap]").remove();
  if (!C.parinti && !C.nasi) $("#family").remove();

  const evBox = $("#events");
  C.evenimente.forEach((ev) => {
    const card = document.createElement("div");
    card.className = "event-card reveal";
    card.innerHTML = `
      <h3></h3>
      <p class="time"></p>
      <p class="place"></p>
      <p class="addr"></p>
      ${ev.harta ? '<a target="_blank" rel="noopener">Vezi pe hartă</a>' : ""}`;
    card.querySelector("h3").textContent = ev.titlu;
    card.querySelector(".time").textContent = ev.ora;
    card.querySelector(".place").textContent = ev.loc;
    card.querySelector(".addr").textContent = ev.adresa;
    if (ev.harta) card.querySelector("a").href = ev.harta;
    evBox.appendChild(card);
  });

  // ---------- Plic ----------
  const env = $("#envelope");
  const content = $("#content");
  const open = () => {
    content.hidden = false;
    env.classList.add("open");
    setTimeout(() => env.remove(), 1000);
  };
  env.addEventListener("click", open);
  env.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && open());

  // ---------- Countdown ----------
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let diff = Math.max(0, date - new Date());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    $("#cd-days").textContent = d;
    $("#cd-hours").textContent = pad(h);
    $("#cd-mins").textContent = pad(m);
    $("#cd-secs").textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Animații la scroll ----------
  document.querySelectorAll("section:not(.hero) > h2, .family-item, .countdown, form").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && (e.target.classList.add("visible"), io.unobserve(e.target)));
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  // ---------- RSVP ----------
  const form = $("#rsvp-form");
  const status = $("#form-status");
  const ifYes = $(".if-yes");

  form.addEventListener("change", (e) => {
    if (e.target.name === "participare") ifYes.classList.toggle("hidden", e.target.value === "Nu");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    const fd = new FormData(form);

    if (fd.get("website")) return; // bot
    if (!fd.get("nume").trim()) return showErr("Vă rugăm să completați numele.");
    if (!fd.get("participare")) return showErr("Vă rugăm să alegeți dacă veți participa.");

    if (fd.get("participare") === "Nu") {
      fd.set("adulti", "0"); fd.set("copii", "0");
      fd.set("meniu", ""); fd.set("cazare", ""); fd.set("insotitori", "");
    }
    fd.delete("website");

    const btn = form.querySelector("button");
    btn.disabled = true;
    status.textContent = "Se trimite...";

    try {
      if (C.rsvpUrl) {
        // no-cors: Google Apps Script nu trimite antete CORS, dar primește datele
        await fetch(C.rsvpUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(fd) });
      } else {
        console.warn("rsvpUrl nu e setat în config.js; mod demo, nimic nu a fost salvat.", Object.fromEntries(fd));
        await new Promise((r) => setTimeout(r, 600));
      }
      form.querySelectorAll("label, fieldset, .if-yes, button").forEach((el) => (el.style.display = "none"));
      status.className = "form-status ok";
      status.textContent = fd.get("participare") === "Da"
        ? "Mulțumim! Abia așteptăm să sărbătorim împreună. ♡"
        : "Mulțumim că ne-ați anunțat. Ne veți lipsi! ♡";
    } catch (err) {
      showErr("Nu am putut trimite confirmarea. Vă rugăm încercați din nou.");
      btn.disabled = false;
    }
  });

  function showErr(msg) {
    status.className = "form-status err";
    status.textContent = msg;
  }
})();
