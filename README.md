# TIMORA MED AI – echte KI-Version

Diese App ist keine Demo: Sie ruft die OpenAI-API über den Node.js-Server auf.

## Lokal starten
1. Node.js 20 oder neuer installieren.
2. Im Projektordner `npm install` ausführen.
3. `.env.example` in `.env` umbenennen/kopieren.
4. Eine verantwortliche erwachsene Person trägt den API-Schlüssel in `.env` ein. Niemals den Schlüssel in `public/index.html` eintragen oder veröffentlichen.
5. `npm start` ausführen und `http://localhost:3000` öffnen.

## Hosting
Benötigt einen Host, der Node.js-Server ausführt (nicht Netlify Drop als reine statische Website). Umgebungsvariablen im Hosting-Dashboard setzen: `OPENAI_API_KEY`, optional `OPENAI_MODEL`.

## Hinweis
API-Aufrufe können Kosten verursachen. Die API-Einrichtung und Kostenkontrolle sollte eine verantwortliche erwachsene Person übernehmen.
