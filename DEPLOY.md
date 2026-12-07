# Wdrożenie CMS (Payload) na Vercel

Panel: `https://triotravel.pl/admin`. Treści (wycieczki, kuligi, blog, strona główna, dane firmy)
są w bazie Neon, zdjęcia w Vercel Blob.

## Pierwsze wdrożenie

1. **Neon** – CMS używa głównej bazy (`neondb`), tabele są w osobnym schemacie `payload`
   (stare tabele w `public` nie są ruszane). `PAYLOAD_DATABASE_URI` = ta sama wartość co `DATABASE_URL`.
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
   NODE_ENV=production npm run payload -- run scripts/migrate/seed-pages.mjs
   ```
   Skrypty można puszczać wielokrotnie (aktualizują, nie dublują).
6. Wejdź na `/admin` – pierwsze utworzone konto jest administratorem. Pozostałe konta zakłada
   administrator (Użytkownicy → Utwórz nowy, rola „Redaktor”).

## Zmiana pól w CMS (dla programisty)

Po zmianie definicji pól (`cms/`) utwórz migrację i dodaj ją do repo:

```bash
NODE_ENV=production npm run payload -- migrate:create opis-zmiany
```

- `NODE_ENV=production` – bez tego polecenie czeka na odpowiedź w trybie deweloperskim.
- **`BLOB_READ_WRITE_TOKEN` musi być ustawiony** – wtyczka Vercel Blob dodaje do zdjęć kolumnę
  `_objectkey`; migracja wygenerowana bez tokena próbowałaby ją usunąć.

Na Vercelu migracje uruchamia `vercel-build`. Lokalnie (`npm run dev` z bazą na `localhost`) tabele
aktualizują się same. **Baza produkcyjna nigdy nie zmienia się sama** – `payload.config.js` pozwala
na automatyczne zmiany tylko na `localhost`, więc `npm run dev` z adresem Neona jej nie przerobi.

## Kopie zapasowe

Co chroni treść, od najprostszego:

1. **Kosz** w panelu – usunięte wycieczki, wpisy, zdjęcia i PDF-y można przywrócić.
2. **Wersje** w panelu – poprzednie wersje każdej treści.
3. **Neon → Restore** – cała baza, ale tylko z ostatnich 6 godzin.
4. **Codzienna kopia** (`.github/workflows/backup.yml`) – 30 dni wstecz, zaszyfrowana. GitHub → Actions →
   „Kopia zapasowa CMS” → wybrany dzień → Artifacts.

Odtworzenie kopii nadpisuje całą treść CMS (razem z kontami), więc najpierw zrób w Neonie nową gałąź i tam sprawdź:

```bash
export BACKUP_PASSWORD='hasło z sekretów GitHuba'
openssl enc -d -aes-256-cbc -pbkdf2 -iter 200000 -pass env:BACKUP_PASSWORD -in cms-2026-12-07.sql.gz.enc | gunzip > cms.sql
psql -v ON_ERROR_STOP=1 --single-transaction -d "adres bazy" -f cms.sql
```

Kopia nie zawiera plików zdjęć – te są w Vercel Blob (w kopii są ich adresy i opisy).

## Gdzie co jest

| Co | Gdzie |
|---|---|
| Konfiguracja CMS | `payload.config.js`, `cms/` (kolekcje, ustawienia, sekcje, edytor) |
| Pobieranie danych na stronę | `lib/cms.js`, `lib/blog.js` – zawsze przez cache (`lib/cms-cache.js`), inaczej każde wejście budzi bazę |
| Odświeżanie strony po zapisie | `cms/hooks/revalidate.js` (etykiety opisane w `lib/cms-cache.js`) |
| Szablon podstrony wycieczki/kuligu | `app/UI/Trips/TripPage.js`, `app/UI/Trips/TripBlocks.js` |
| Stałe strony (transport, Kasprowy, listy, atrakcje, partnerzy, rezerwacje, oferta) | `lib/pages.js` (adresy), `app/UI/Pages/` (szablon i sekcje), CMS: Strony |
| Nowa stała strona | dopisz klucz w `lib/pages.js`, `page.js` z `createCmsPage("klucz")`, migracja (`migrate:create`) |
| Polityka cookies | w kodzie (`app/[locale]/polityka-cookies`) – zmienia się razem z kodem narzędzi analitycznych |
| Automatyczne tłumaczenie | `lib/translate.js`, `cms/hooks/autoTranslate.js` |
| Migracja danych ze starej strony | `scripts/migrate/` |
