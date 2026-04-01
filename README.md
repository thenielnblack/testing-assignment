# Tesztelési Projekt - E2E és API Tesztek

Ez a projekt automatizált E2E és API teszteket tartalmaz a következő alkalmazásokhoz:
- **E2E tesztek**: [www.saucedemo.com](https://www.saucedemo.com) webshop
- **API tesztek**: [reqres.in](https://reqres.in) REST API

## Technológiai Stack

- **Playwright** - E2E és API tesztelési framework
- **TypeScript** - Típusbiztos kód
- **Node.js** - Futtatókörnyezet

## Előfeltételek

A projekt futtatásához szükséges:
- **Node.js** (v18 vagy újabb) - [Letöltés](https://nodejs.org/)
- **npm** (Node.js-sel együtt települ)

## Telepítés

1. Klónozd le a repository-t:
```bash
git clone <repository-url>
cd <repository-folder>
```

2. Telepítsd a függőségeket:
```bash
npm install
```

3. Telepítsd a Playwright böngészőket:
```bash
npx playwright install
```

## Tesztek Futtatása

### Összes teszt futtatása
```bash
npm run test:all
```

### Csak E2E tesztek futtatása
```bash
npm run test:e2e
```

### Csak API tesztek futtatása
```bash
npm run test:api
```

### Tesztek futtatása UI módban (interaktív)
```bash
npm run test:ui
```

### HTML riport megtekintése
```bash
npm run test:report
```

## Projekt Struktúra

```
.
├── tests/
│   ├── e2e/
│   │   └── purchase-flow.spec.ts    # E2E tesztek a vásárlási folyamatra
│   └── api/
│       └── reqres-api.spec.ts       # API tesztek a reqres.in végpontra
├── docs/
│   ├── testing-strategy.md          # Tesztelési stratégia dokumentáció
│   └── release-notes.md             # Release notes
├── playwright.config.ts             # Playwright konfiguráció
├── package.json                     # Projekt függőségek
└── README.md                        # Ez a fájl
```

## E2E Tesztek Leírása

A `tests/e2e/purchase-flow.spec.ts` fájl 8 tesztesetet tartalmaz:

1. **Sikeres vásárlási folyamat** - Teljes flow a bejelentkezéstől a rendelés befejezéséig
2. **Kosárból termék eltávolítása** - Kosár kezelés tesztelése
3. **Hibás bejelentkezési adatok** - Negatív teszt
4. **Locked out user** - Hozzáférés megtagadás tesztelése
5. **Checkout megszakítása** - Cancel funkció működése
6. **Üres kosár checkout** - Edge case kezelés
7. **Kötelező mezők validálása** - Form validáció
8. **Termék részletek** - Navigáció és termék adatok

## API Tesztek Leírása

A `tests/api/reqres-api.spec.ts` fájl 8 tesztesetet tartalmaz:

1. **Státuszkód ellenőrzés** - 200 OK válasz
2. **Válasz struktúra** - JSON séma validáció
3. **Email formátum** - Email címek validálása
4. **Avatar URL-ek** - URL formátum és elérhetőség
5. **Pagination** - Lapozás működése
6. **Response time** - Teljesítmény ellenőrzés
7. **Content-Type header** - HTTP header validáció
8. **User ID egyediség** - Adatintegritás ellenőrzés

## Dokumentációk

- **Tesztelési Stratégia**: `docs/testing-strategy.md` - Részletes leírás a tesztelési megközelítésről
- **Release Notes**: `docs/release-notes.md` - Felhasználói tájékoztató az új funkciókról

## Hibaelhárítás

### Playwright böngészők hiányoznak
```bash
npx playwright install
```

### Port foglalt hiba
Győződj meg róla, hogy nincs más folyamat, ami használja a szükséges portokat.

### Timeout hibák
Lassú internet kapcsolat esetén növeld a timeout értékeket a `playwright.config.ts` fájlban.

## Kapcsolat

Kérdések esetén: sziacs.laszlo@amfk.hu

## Licenc

Ez a projekt oktatási célokat szolgál.
