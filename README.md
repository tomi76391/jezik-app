# KORAK // Taktilni hardverski instrument za učenje jezika (A1)

Moderna web aplikacija za učenje jezika za izvorne govornike hrvatskog jezika, dizajnirana u stilu taktilnog industrijskog hardvera (Teenage Engineering / Braun mjerni instrumenti).

## Pokretanje
Otvori `index.html` izravno u bilo kojem modernom web pregledniku ili posluži mapu lokalnim statičkim poslužiteljem. Sve radi lokalno u pregledniku bez vanjskih backend ovisnosti.

## Struktura projekta
- `index.html` — ulazna konzola aplikacije (`JetBrains Mono`, `Pretendard` / `Noto Sans KR`, `Inter`)
- `src/data/languages.js` — konfiguracija 3 ciljna slota (`SLOT_01 // KOREJSKI [A1]`, `SLOT_02 // USKORO`, `SLOT_03 // USKORO`)
- `src/data/korean/a1/` — odvojeni nastavni sadržaj za svih **8 A1 modula** (`part1_m01_m04.js`, `part2_m05_m08.js`, `index.js`, `course.json`)
- `src/data/korean/syllableBuilder.js` — CV i CVC sintesajzer Hangul slogova za Modul 01
- `src/services/storage.js` — `localStorage` telemetrija (60% savladane kartice + 40% položeni kvizovi ≥80%, tjedna matrica `P U S Č P S N` i `STREAK`)
- `public/audio/` — 212 lokalnih MP3 zapisa generiranih prirodnim korejskim glasom `ko-KR-SunHiNeural` (`{id}_word.mp3`, `{id}_example.mp3`, `{quizId}.mp3`)
- `scripts/generate_audio.py` — Python skripta (`edge-tts` + `gTTS` fallback) za generiranje MP3 datoteka iz JSON podataka
- `src/services/speech.js` — HTML5 `Audio` pogon s brzinama `1.0x` i `0.7x`, narančastim LED indikatorom aktivne tipke i automatskim `window.speechSynthesis` (`ko-KR`) fallbackom
- `src/components/` — modularne UI komponente (`Header`, `CourseOverview`, `LessonView`, `HangulSyllableGuide`, `Flashcards`, `Quiz`, `SettingsModal`)
- `src/styles/` — industrijski CSS sustav (`tokens.css`, `layout.css`, `components.css`) sa svijetlom i tamnom ("Mat crni hardver") temom
