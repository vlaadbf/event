(function () {
  const C = window.INVITATIE;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const setAll = (sel, text) => $$(sel).forEach((el) => (el.textContent = text));

  // ---------- Completează textele din config ----------
  const date = new Date(C.data);
  const dataLunga = date.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
  const dataScurta = date.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" });

  setAll("[data-bride]", C.mireasa);
  setAll("[data-groom]", C.mire);
  setAll("[data-initial-bride]", C.mireasa[0]);
  setAll("[data-initial-groom]", C.mire[0]);
  setAll("[data-city]", C.oras || "");
  setAll("[data-date-long]", dataLunga);
  setAll("[data-date-short]", dataScurta.replace(/\//g, "."));
  setAll("[data-message]", C.mesaj);
  setAll("[data-rsvp-deadline]", C.rsvpPanaLa);
  document.title = `${C.mireasa} & ${C.mire} · Invitație de nuntă`;

  // fiecare familie pe rândul ei
  const fillFamily = (sel, wrap, list) => {
    list = [].concat(list || []).filter(Boolean);
    if (!list.length) return $(wrap).remove(), false;
    const box = $(sel);
    list.forEach((name) => {
      const line = document.createElement("span");
      line.className = "family-line";
      line.textContent = name;
      box.appendChild(line);
    });
    return true;
  };
  const areParinti = fillFamily("[data-parents]", "[data-parents-wrap]", C.parinti);
  const areNasi = fillFamily("[data-godparents]", "[data-godparents-wrap]", C.nasi);
  if (!areParinti && !areNasi) $("#family").remove();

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

  // ---------- Fotografii ----------
  const img = (src, alt) => {
    const el = document.createElement("img");
    el.src = src; el.alt = alt; el.loading = "lazy";
    return el;
  };
  const gallery = $("#gallery");
  if (C.galerie && C.galerie.length) {
    C.galerie.forEach((src) => gallery.appendChild(img(src, `${C.mireasa} și ${C.mire}`)));
  } else gallery.remove();

  if (C.povesteFoto) $("#story-photo").appendChild(img(C.povesteFoto, `${C.mireasa} și ${C.mire}`));
  else $("#story-photo").remove();

  const storyText = $("#story-text");
  if (C.poveste && C.poveste.length) {
    C.poveste.forEach((t) => { const p = document.createElement("p"); p.textContent = t; storyText.appendChild(p); });
  } else $("#story").remove();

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
  document.querySelectorAll("section > .title, .welcome-text, .signature, .story-photo, .story-body, .family-item, .countdown, form").forEach((el) => el.classList.add("reveal"));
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
