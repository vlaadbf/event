# Invitație de nuntă · Minerva & Virgil

Site static (HTML/CSS/JS, fără server) cu formular RSVP. Răspunsurile ajung într-o foaie Google Sheets, pe care o poți descărca oricând ca Excel (**Fișier → Descărcare → Microsoft Excel (.xlsx)**). Totul e gratuit.

## 1. Detaliile invitației
Toate textele (nume, dată, locații, nași, părinți) sunt în **`config.js`**. Modifică doar acel fișier.

## 2. Conectează RSVP-ul la Google Sheets (5 minute)
1. Creează o foaie nouă pe [sheets.new](https://sheets.new), de ex. „RSVP Nuntă Minerva & Virgil”.
2. În foaie: **Extensii → Apps Script**. Șterge codul existent și lipește conținutul din `google-apps-script/Code.gs`. Salvează.
3. **Implementare (Deploy) → Implementare nouă** → tip **Aplicație web**:
   - *Execută ca*: **Eu**
   - *Cine are acces*: **Oricine**
4. Apasă **Implementează**, autorizează contul (la „Google hasn't verified this app” → *Advanced* → *Go to …*).
5. Copiază **URL-ul aplicației web** (se termină în `/exec`) și pune-l în `config.js` la `rsvpUrl`.

Foaia „RSVP” cu antetul se creează automat la primul răspuns.

> Dacă modifici ulterior `Code.gs`, fă **Implementare → Gestionează implementările → Editează → Versiune nouă**, ca URL-ul să rămână același.

## 3. Hosting gratuit
**GitHub Pages** (Settings → Pages → Source: *Deploy from a branch* → `main` / root). Pe un cont GitHub gratuit, Pages funcționează doar dacă repository-ul este **public**. Codul nu conține date personale; răspunsurile stau doar în foaia ta Google.

Alternativă dacă vrei repository-ul privat: **Netlify** sau **Cloudflare Pages** (gratuite), conectate la acest repository, fără build command, publish directory `/`.

## Testare locală
```
python3 -m http.server 8000
```
apoi deschide http://localhost:8000. Cât timp `rsvpUrl` e gol, formularul rulează în mod demo și nu salvează nimic.
