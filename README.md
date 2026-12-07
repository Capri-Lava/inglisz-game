# Inglisz Game

Turowy pojedynek na słówka w stylu brytyjskiego komiksu, w ramce czerwonej budki telefonicznej.
Dwa światy: Londyn (King Arthur kontra Nigel Bumble) i Kosmos (Lord Nocturn kontra Cadet Bumpkin, miecze energetyczne i blastery). Dobra odpowiedź to Twój cios, zła odpowiedź to cios przeciwnika.

- Słówka z podręcznika (`js/words.js`): rozdziały „Człowiek”, „Rodzina” (Życie rodzinne i towarzyskie) i „Dom”. Rozdziały wybiera się na ekranie startowym.
- 90% pytań to słówka podkreślone, 10% pozostałe.
- Gra pamięta wyniki każdego słówka w przeglądarce (localStorage). Słówka z błędami wracają częściej, aż zostaną opanowane. Ikona wykresu pokazuje postępy i najtrudniejsze słówka.
- Tłumaczenie na zmianę: PL → EN i EN → PL. Odpowiedzi celowo bywają mylące (tight / tights, reliable / responsible…).
- Czas na odpowiedź zaczyna się od 4 s i skraca o 5% z każdym pytaniem (najmniej 2 s).
- Wszystko działa w przeglądarce, bez instalacji. Grafika rysowana w pikselach, muzyka i efekty z syntezatora (WebAudio).

Uruchomienie lokalnie: otwórz `index.html` albo `python3 -m http.server` i wejdź na `http://localhost:8000`.

Nowe słówka: dopisz linijki w `js/words.js` w formacie `angielski|polski|kategoria|*` (gwiazdka = podkreślone). Linia `## Nazwa` zaczyna nowy rozdział.
