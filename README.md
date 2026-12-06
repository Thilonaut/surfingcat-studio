# Surfing Cat Studio – Website

Statische Website (HTML/CSS/JS, kein Build-Schritt). **Veröffentlicht wird nur der Ordner `site/`.**
Die übrigen Ordner (`brand/`, `assets/`, `draft-endboss-site/`) sind Rohmaterial und gehören nicht auf den Server.

## Aufbau

| Adresse | Datei |
|---|---|
| `/` | `site/index.html`: Startseite mit dem Featured-Spiel, Spiele-Kacheln, Studio |
| `/games/endboss/` | ENDBOSS-Seite mit allen 16 Welten, Minispiel, Trophäenkarten, Bongo, Pressekit |
| `/games/bavarian-jumper/` | Teaser-Seite „In development“ |
| `/games/diving-for-compliments/` | Teaser-Seite „In development“ |
| `/privacy/` | Datenschutz der Website + Liste aller Spiele |
| `/privacy/<spiel>/` | Datenschutzerklärung je Spiel (DE + EN), **feste Adresse** |
| `/impressum/` | Impressum |
| `/support/` | Support und Kontakt, FAQ |

- `site/games.js`: **die eine Datendatei.** Namen, Status, Farben, Bilder, Store-Links, Kontakt-E-Mail.
- `site/js/site.js` baut daraus Kopfzeile, Spiele-Switcher, Hero, Kacheln und Footer auf jeder Seite.
- `site/css/site.css`: Studio-Look (Nachtmeer, Türkis, Creme). `site/css/endboss.css`: ENDBOSS-Look.
- Schriften (Bangers, Fredoka, Nunito, alle OFL) liegen selbst gehostet in `site/assets/fonts/`: keine Google-Fonts-Anfragen, kein Cookie, kein Tracking.

## Ein anderes Spiel groß auf die Startseite

In `site/games.js` bei genau einem Spiel `featured: true` setzen, bei den anderen `false`.

## Ein neues Spiel hinzufügen

1. In `site/games.js` einen Eintrag anlegen (am einfachsten einen bestehenden kopieren, `slug` ändern).
2. Ordner `site/games/bavarian-jumper/` nach `site/games/<neuer-slug>/` kopieren und in der `index.html` Titel, `data-game` und die Workshop-Bilder anpassen.
3. Ordner `site/privacy/bavarian-jumper/` nach `site/privacy/<neuer-slug>/` kopieren und Namen ersetzen.
4. Adresse in `site/sitemap.xml` ergänzen.

Kacheln, Switcher, Footer-Links und Notify-Button erscheinen dann von selbst.

## Vor dem Veröffentlichen ausfüllen (gelb markiert)

- `site/games.js` → `email`: Kontaktadresse (wird auch in die Rechtsseiten eingesetzt, wenn JavaScript läuft).
- In `site/impressum/`, `site/privacy/…`: Name, Anschrift, E-Mail **direkt im HTML** ersetzen (alle Stellen mit `class="blank"`), damit sie auch ohne JavaScript dastehen.
- ENDBOSS-Datenschutz: Altersgruppe, Einwilligungsdialog, Abschnitt zu three.js/cdnjs.
- Datenschutz der Website: Hoster eintragen.
- Alles ist eine sorgfältige Vorlage, **keine Rechtsberatung**. Vor dem Live-Gang prüfen lassen (z. B. Anwalt oder ein Generator wie eRecht24/Datenschutz-Generator).

## Feste URLs für Stores und Spiele

| Spiel | Datenschutz (App Store, Google Play, Einstellungen im Spiel) | Support-URL (App Store) |
|---|---|---|
| ENDBOSS | https://surfingcat.studio/privacy/endboss/ | https://surfingcat.studio/support/#endboss |
| Bavarian Jumper | https://surfingcat.studio/privacy/bavarian-jumper/ | https://surfingcat.studio/support/#bavarian-jumper |
| Diving for Compliments | https://surfingcat.studio/privacy/diving-for-compliments/ | https://surfingcat.studio/support/#diving-for-compliments |

Marketing-URL (App Store, optional): `https://surfingcat.studio/games/<slug>/`
Impressum (für Google Play „Website“/Kontakt und die deutsche Pflicht): https://surfingcat.studio/impressum/

## Link im ENDBOSS-Einstellungsmenü (Vorschlag, im Spiel noch nicht eingebaut)

Im ENDBOSS-Code gibt es `<div id="settings">` mit der Liste `#setList` und darunter den „Back“-Button. Dort, direkt über „Back“, passt eine Zeile mit zwei Knöpfen:

```html
<div class="row" style="margin-top:10px">
  <button class="btn alt" id="setPrivacy">Privacy</button>
  <button class="btn alt" id="setSupport">Support</button>
</div>
```

```js
const openUrl = u => { const B = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Browser;
  if (B) B.open({ url: u }); else window.open(u, '_blank'); };
$('setPrivacy').onclick = () => openUrl('https://surfingcat.studio/privacy/endboss/');
$('setSupport').onclick = () => openUrl('https://surfingcat.studio/support/#endboss');
```

(`@capacitor/browser` öffnet die Seite im In-App-Browser. Ohne das Plugin öffnet `window.open` den System-Browser.)
Für AdMob in der EU gehört in dieselbe Liste ein Knopf „Privacy choices“, der den Einwilligungsdialog (Google UMP) erneut öffnet.

## Hosting (GitHub Pages)

Die Seite liegt im Repository https://github.com/Thilonaut/surfingcat-studio.
GitHub Pages veröffentlicht den Zweig `gh-pages`, der nur den Inhalt von `site/` enthält.
Live unter https://surfingcat.studio (HTTPS erzwungen; die github.io-Adresse leitet dorthin weiter).
`site/CNAME` muss bleiben, sonst verliert GitHub die eigene Domain.
DNS liegt bei Squarespace Domains (4 A + 4 AAAA auf GitHub, `www` → thilonaut.github.io; MX/SPF/DKIM für Google Workspace).

Änderungen veröffentlichen (im Projektordner):

```bash
git add -A && git commit -m "Was sich geändert hat"
git push
git subtree push --prefix site origin gh-pages
```

Nach ein bis zwei Minuten ist die neue Version online.

Andere Hoster (falls später gewünscht):

- **Cloudflare Pages / Netlify:** Projekt anlegen, „Build command“ leer lassen, „Output/Publish directory“ = `site`.
- **GitHub Pages:** Inhalt von `site/` in das veröffentlichte Verzeichnis legen.
- **IONOS/Strato:** Inhalt von `site/` per SFTP in das Web-Verzeichnis hochladen.
- `site/404.html` wird von Cloudflare Pages, Netlify und GitHub Pages automatisch als Fehlerseite benutzt.

Lokal ansehen: `python3 -m http.server 8765 --directory site` und dann http://localhost:8765 öffnen.

## Herkunft der Bilder

- Logo: `brand/surfingcat-logo.webp`, pixelgenau zugeschnitten (ohne dunklen Streifen unten).
- ENDBOSS-Welten: Screenshots aus `Endboss-Studio/prototypes/endboss/index.html`, per Headless-Chrome von einer Kopie aufgenommen (das Spiel-Repo wurde nicht verändert).
- Bavarian Jumper: Renderings und Logo aus `~/Documents/climb`.
- Diving for Compliments: App-Icon, Logo und Menü-Icon aus `~/Documents/submarine`.
