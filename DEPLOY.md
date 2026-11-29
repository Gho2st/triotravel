# Wdrożenie CMS (Payload) na Vercel

Panel: `https://triotravel.pl/admin`. Treści (wycieczki, kuligi, blog, strona główna, dane firmy)
są w bazie Neon, zdjęcia w Vercel Blob.

## Pierwsze wdrożenie

1. **Neon** – utwórz gałąź bazy (np. `cms-preview`) do testów; na produkcję – baza główna.
   Skopiuj connection string (pooled) → `PAYLOAD_DATABASE_URI`.
2. **Vercel → Storage → Blob** – utwórz Blob Store i podepnij do projektu
   (`BLOB_READ_WRITE_TOKEN` doda się sam).
3. **Vercel → Settings → Environment Variables** – ustaw zmienne z `.env.example`
   (`PAYLOAD_DATABASE_URI`, `PAYLOAD_SECRET`, `PAYLOAD_PUBLIC_SERVER_URL`, `DEEPSEEK_API_KEY`,
   `NODEMAILER_EMAIL`, `NODEMAILER_PW`). Usuń nieużywane: `JWT_SECRET`, `ADMIN_LOGIN`.
4. **Vercel → Settings → Build** – Build Command: `npm run vercel-build`
   (najpierw migracja bazy, potem build).
5. **Dane** – jednorazowo, lokalnie, z `PAYLOAD_DATABASE_URI` i `BLOB_READ_WRITE_TOKEN` ustawionymi
   na docelowe (zdjęcia wgrają się do Blob):
   ```bash
   NODE_ENV=production npm run payload -- migrate
   NODE_ENV=production npm run payload -- run scripts/migrate/seed-cms.mjs
   NODE_ENV=production npm run payload -- run scripts/migrate/seed-blog.mjs
   NODE_ENV=production npm run payload -- run scripts/migrate/seed-home.mjs
   ```
   Skrypty można puszczać wielokrotnie (aktualizują, nie dublują).
6. Wejdź na `/admin` – pierwsze utworzone konto jest administratorem. Pozostałe konta zakłada
   administrator (Użytkownicy → Utwórz nowy, rola „Redaktor”).

## Zmiana pól w CMS (dla programisty)

Po zmianie definicji pól (`cms/`) utwórz migrację i dodaj ją do repo:

```bash
NODE_ENV=production npm run payload -- migrate:create opis-zmiany
```

(`NODE_ENV=production` – bez tego polecenie czeka na odpowiedź w trybie deweloperskim.)
Na Vercelu migracje uruchamia `vercel-build`. Lokalnie (`npm run dev`) tabele aktualizują się same.

## Gdzie co jest

| Co | Gdzie |
|---|---|
| Konfiguracja CMS | `payload.config.js`, `cms/` (kolekcje, ustawienia, sekcje, edytor) |
| Pobieranie danych na stronę | `lib/cms.js`, `lib/blog.js` |
| Szablon podstrony wycieczki/kuligu | `app/UI/Trips/TripPage.js`, `app/UI/Trips/TripBlocks.js` |
| Automatyczne tłumaczenie | `lib/translate.js`, `cms/hooks/autoTranslate.js` |
| Migracja danych ze starej strony | `scripts/migrate/` |
