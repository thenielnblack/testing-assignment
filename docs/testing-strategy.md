# Tesztelési Stratégia - E2E Tesztek (Saucedemo)

## Áttekintés

A saucedemo.com webshop vásárlási folyamatának tesztelése során a cél az volt, hogy a kritikus üzleti folyamatokat és a leggyakoribb felhasználói interakciókat lefedjük automatizált tesztekkel.

## Miért ezeket a teszteket választottam?

### 1. Sikeres vásárlási folyamat (Happy Path)

**Indoklás**: Ez a legkritikusabb teszt, mert ez az alkalmazás fő célja. Ha ez nem működik, az üzleti szempontból katasztrofális. A teljes flow-t végigkövetem:
- Bejelentkezés
- Termékek böngészése
- Kosárba helyezés
- Checkout folyamat
- Rendelés véglegesítése

**Mit validálok**:
- URL változások minden lépésnél (helyes navigáció)
- Kosár badge frissül (állapotkezelés működik)
- Termékek megjelennek a kosárban
- Árak helyesen számolódnak (subtotal, tax, total)
- Sikeres rendelés visszajelzés

### 2. Kosárból termék eltávolítása

**Indoklás**: A felhasználók gyakran meggondolják magukat. Ha nem tudnak terméket eltávolítani, az rossz UX és potenciális vásárlás-megszakítás.

**Mit validálok**:
- Remove gomb működik
- Kosár badge eltűnik/frissül
- Kosár ténylegesen üres

### 3. Hibás bejelentkezési adatok kezelése

**Indoklás**: Biztonsági és UX szempontból kritikus. A felhasználónak egyértelmű visszajelzést kell kapnia, ha rossz adatokat ad meg.

**Mit validálok**:
- Hibaüzenet megjelenik
- Üzenet tartalma érthető
- Nem történik bejelentkezés

### 4. Locked out user tesztelése

**Indoklás**: Az alkalmazás különböző felhasználói szerepeket kezel. Tesztelni kell, hogy a hozzáférés-korlátozás működik.

**Mit validálok**:
- Specifikus hibaüzenet jelenik meg
- Bejelentkezés megtagadva

### 5. Checkout megszakítása és folytatása

**Indoklás**: A felhasználók gyakran félbehagyják a vásárlást. Fontos, hogy a Cancel gomb működjön, és az adatok megmaradjanak.

**Mit validálok**:
- Cancel gomb visszavisz a kosárhoz
- Termékek megmaradnak a kosárban
- Folytatható a vásárlás

### 6. Üres kosárral checkout

**Indoklás**: Edge case, de előfordulhat. Az alkalmazásnak kezelnie kell ezt az esetet.

**Mit validálok**:
- Alkalmazás nem crashel
- Megfelelő viselkedés (ebben az esetben átengedi, de ez lehet design döntés)

### 7. Kötelező mezők validálása

**Indoklás**: Adatintegritás és hibakezelés. A backend-nek szüksége van ezekre az adatokra, így a frontend validációnak működnie kell.

**Mit validálok**:
- Hibaüzenet jelenik meg üres form esetén
- Specifikus mező hiányára utal az üzenet
- Form nem küldhető el

### 8. Termék részletek megtekintése

**Indoklás**: A felhasználók gyakran megnézik a termék részleteit vásárlás előtt. Ez egy fontos navigációs útvonal.

**Mit validálok**:
- Részletek oldal betöltődik
- Minden adat látható (név, leírás, ár, kép)
- Kosárba helyezés működik innen is
- Vissza navigáció működik

## Tesztelési Prioritások

### Magas prioritás (MUST HAVE)
- Sikeres vásárlási folyamat
- Bejelentkezés (sikeres és sikertelen)
- Kosárba helyezés és eltávolítás

### Közepes prioritás (SHOULD HAVE)
- Checkout megszakítása
- Form validáció
- Termék részletek

### Alacsony prioritás (NICE TO HAVE)
- Különböző user role-ok tesztelése
- Edge case-ek (üres kosár, stb.)

## Mit NEM teszteltem (és miért)

1. **Vizuális regressziós tesztek**: Időigényes, és a feladat nem kérte
2. **Teljesítmény tesztek**: Külön eszközöket igényel (Lighthouse, stb.)
3. **Mobilos nézet**: A feladat nem specifikálta
4. **Több böngésző**: Playwright config-ban csak Chrome van, de könnyen bővíthető
5. **Termék szűrés/rendezés**: Nem része a fő vásárlási flow-nak

## Következtetés

A kiválasztott tesztek lefedik a kritikus üzleti folyamatokat, a leggyakoribb felhasználói interakciókat, és a legfontosabb edge case-eket. Ezekkel a tesztekkel biztonságosan élesíthető az alkalmazás, mert a fő funkciók stabilitása garantált.
