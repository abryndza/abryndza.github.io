# Sekcja „O mnie” — design doc

Status: propozycje do wyboru. Kod się nie zmienia.

## Punkt wyjścia (z kodu)

- Trasa `/about` jest już w `navbar.tsx` jako `isPlaceholder`. Nie ma jeszcze strony.
- Font: Google Sans Code (wszędzie, też nagłówki). Styl „terminalowy”.
- Kolory (`globals.css`): `background`, `foreground`, `prose-foreground`, `muted`, `muted-foreground`, `border`, `accent`. Dark jest domyślny.
- Układ: `app-layout`, max 48rem, jedna kolumna.
- Powtarzalne elementy: `border-b border-border` między sekcjami, `dashed-link`, `active-nav` (falowane podkreślenie), plakietka z nazwą pliku na ramce (`code-file-name`), `SocialLinks` z ikonami Tabler, `ArticleItem`.
- Breakpointy: `mobile` 480, `tablet` 640, `laptop` 960, `monitor` 1280.
- Zasady z `AGENTS.md`: Tailwind v4 bez `clsx`, kolory tylko przez CSS vars, Mantine tylko do złożonych interakcji, nazwy w kebab-case, kod w `src/features/<name>/`.

## Zasady wspólne dla wszystkich 10 propozycji

- Jedna kolumna, `app-layout`. Bez nowych kolorów, bez nowych fontów.
- Tylko istniejące tokeny (`accent`, `muted`, `border`).
- Nagłówek strony jak `HomeHero`: `h1`, pod nim opis `italic text-prose-foreground`, na dole `border-b`.
- Treść sekcji w MDX (`src/content/about.mdx`), żeby tekst edytować bez ruszania komponentów. Wyjątek: propozycje 4, 7 i 9 potrzebują danych w TS.
- Zdjęcie opcjonalne. Gdy jest, `next/image`, kwadrat lub okrąg, `alt` zawsze.
- Dostępność: kolejność nagłówków `h1` → `h2`, focus jak teraz (`outline dashed`), brak informacji tylko w kolorze.
- Mobile first: wszystko składa się do jednej kolumny poniżej `tablet`.

---

## 1. Plik README (Recommended)

Strona wygląda jak `README.md` w edytorze. Plakietka `about.md` na ramce (jak `code-file-name`) i zwykły tekst pod nią.

```
┌─ about.md ─────────────────────┐
│ # Adam Bryndza                  │
│ Software Engineer               │
│                                 │
│ ## Czym się zajmuję             │
│ ## Czego używam                 │
│ ## Kontakt                      │
└─────────────────────────────────┘
```

- Najlepiej pasuje do obecnego stylu (ramki, plakietki, mono font).
- Klasa `code-file-name` jest już w CSS. Wystarczy wyciągnąć ją do wspólnego komponentu.
- Minus: dużo „gadżetu”, mało miejsca na osobisty ton.

## 2. Prosty tekst

Jak `HomeHero`, tylko dłuższy. `h1` „O mnie”, 3–4 akapity w `prose`, na końcu `SocialLinks`. Zero ozdób.

- Najtańsze w wykonaniu i w utrzymaniu.
- Reużywa `MdxParagraph`, `MdxHeading`, `MdxLink`.
- Minus: nic nie wyróżnia strony.

## 3. Terminal `whoami`

Blok w stylu terminala: prompt, komenda, wynik.

```
$ whoami
adam-bryndza

$ cat role.txt
Software Engineer

$ ls ./zainteresowania
automatyzacja/  ai/  rust/
```

- Użyć istniejącego `code-block` (bez Shiki, statycznie) i kolorów `muted`.
- Minus: czytelność dla czytników ekranu (dodać `aria-label` z normalnym tekstem), a „zabawa w terminal” szybko się nudzi.

## 4. Oś czasu

Pionowa linia po lewej (`border-l border-border`), na niej punkty: rok, miejsce, jedno zdanie. Najnowsze na górze.

```
2026 ● Software Engineer
        Czym się zajmuję
2024 ● ...
2022 ● ...
```

- Dobre, jeśli chcesz pokazać drogę zawodową.
- Dane w TS (`about-timeline.ts`), render w komponencie. Punkt w kolorze `accent`.
- Minus: trzeba dbać o aktualność.

## 5. Hero ze zdjęciem + tekst

Na `tablet+`: zdjęcie po lewej (8rem, okrąg lub kwadrat z `border`), tekst po prawej. Na mobile: zdjęcie nad tekstem.

- Daje twarz blogowi, buduje zaufanie.
- Wymaga dobrego zdjęcia.
- `grid grid-cols-1 tablet:grid-cols-[8rem_1fr]`.

## 6. Karta wizytówka

Jedna ramka (`border border-border`, tło `muted`) z imieniem, rolą, lokalizacją i linkami. Pod spodem zwykły tekst.

```
┌───────────────────────────────┐
│ Adam Bryndza                  │
│ Software Engineer · Polska    │
│ [GitHub] [LinkedIn] [E-mail]  │
└───────────────────────────────┘
```

- Szybko widać, kim jestem i jak się skontaktować.
- Karta może być też użyta pod artykułami jako „autor”.

## 7. Siatka „Czego używam”

Pod tekstem sekcja z tagami technologii. Reużyć `TagList` / `TagLink`, ale bez linków do `/blog/[tag]`, chyba że istnieje wpis z takim tagiem (wtedy link).

- Szybki przegląd stosu (Rust, TypeScript, Next.js, Bun…).
- Minus: łatwo zrobić „ścianę logo”. Trzymać tylko tekst, bez ikon.

## 8. Pytania i odpowiedzi

Nagłówki `h2` jako pytania: „Czym się zajmuję?”, „Dlaczego blog?”, „Jak się ze mną skontaktować?”. Każde z krótką odpowiedzią.

- Łatwo skanować, dobre dla SEO i dla osób, które czytają tylko wybrane części.
- Pasuje do tonu bloga (rozmowa z czytelnikiem).
- Możliwe `details/summary` (focus jest już ostylowany w `globals.css`).

## 9. Sekcje z numeracją „teraz / wcześniej / poza pracą”

Trzy bloki oddzielone `border-b`, każdy z małą etykietą `text-muted-foreground` i krótkim tekstem. Styl strony „/now”.

```
TERAZ          Piszę o automatyzacji z AI...
WCZEŚNIEJ      ...
POZA PRACĄ     ...
```

- Etykieta po lewej na `tablet+` (`grid-cols-[8rem_1fr]`), nad tekstem na mobile.
- Łatwo aktualizować jedną sekcję („teraz”) bez zmiany reszty.

## 10. Lista ostatnich wpisów + o mnie

Krótki tekst (2–3 zdania), potem „Najnowsze wpisy” z `ArticleItem` i link „Wszystkie wpisy” (`HomeAllArticlesLink`).

- Strona o mnie kieruje do treści, nie jest ślepą uliczką.
- Reużywa gotowych komponentów, prawie zero nowego kodu.
- Minus: duplikuje stronę główną.

---

## Porównanie

| # | Pomysł | Nowy kod | Osobisty ton | Wymaga zdjęcia |
|---|--------|----------|--------------|----------------|
| 1 | README | mały | średni | nie |
| 2 | Prosty tekst | minimalny | wysoki | nie |
| 3 | Terminal | mały | niski | nie |
| 4 | Oś czasu | średni | średni | nie |
| 5 | Hero ze zdjęciem | mały | wysoki | tak |
| 6 | Karta wizytówka | mały | niski | nie |
| 7 | Stos technologii | mały | niski | nie |
| 8 | Q&A | mały | wysoki | nie |
| 9 | Teraz / wcześniej / poza pracą | mały | wysoki | nie |
| 10 | Tekst + wpisy | minimalny | średni | nie |

## Łączenie

Propozycje to klocki. Sensowne zestawy:

- **Zestaw A**: 1 + 5 + 7 (README ze zdjęciem i stosem).
- **Zestaw B**: 2 + 9 (prosty tekst i „teraz”).
- **Zestaw C**: 6 + 8 + 10 (wizytówka, Q&A, wpisy).

## Do ustalenia

1. Którą propozycję (lub zestaw) wybierasz?
2. Czy będzie zdjęcie?
3. Treść: sam napiszesz, czy mam przygotować szkic?
4. Czy dodać e-mail do `SocialLinks`?
5. Czy strona ma być po polsku (jak reszta bloga)?

## Plan wdrożenia po wyborze

1. `src/features/about/` z komponentami i `pages/about.tsx` (`AboutPage`).
2. `src/app/about/page.tsx` jako cienki wrapper, `metadata` z tytułem „O mnie”.
3. W `navbar.tsx` usunąć `isPlaceholder` dla `/about`.
4. Test e2e w Playwright: strona się ładuje, link w menu jest aktywny, mobile i desktop, dark i light.
5. `bun run typecheck` i `bun run lint`.
