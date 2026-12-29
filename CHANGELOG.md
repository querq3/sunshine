# Lista zmian

Najnowsze na górze. Pliki do pobrania są w [wydaniach](https://github.com/querq3/sunshine/releases).

## 0.24.2

- **O nowej wersji mówi okno na środku ekranu**, raz na uruchomienie i nigdy w trakcie pomiaru ani zmian. Zaktualizujesz jednym kliknięciem.
- Gdy zmiana albo punkt przywracania się nie uda, a działa inny antywirus niż Defender, od razu widać, jak dodać Sunshine do wyjątków.

## 0.24.1

- **Mniej czytania.** Przewodnik i lista optymalizacji pokazują nazwę i to, co tracisz. Reszta otwiera się po kliknięciu.
- **„Zakończ zadanie” na pasku zadań.** Zawieszoną grę zamkniesz prawym przyciskiem na jej ikonie. Windows 11 od wersji 23H2, strona Wygoda i prywatność.
- **Ostrzejsze porady.** Program wprost odradza dodatkowe antywirusy, Edge obok innej przeglądarki i zbędne aplikacje Windowsa. Plan sam usunie te ostatnie, chyba że odznaczysz. Przywrócisz je z Dziennika, ale bez ich ustawień.
- **Mniej usług w tle.** Mapy, śledzenie skrótów i asystent zgodności nie startują same, a bez drukarki wyłącza się też usługa druku.
- **Lepszy profil NVIDII.** Plan włącza niskie opóźnienie Ultra we wszystkich wykrytych grach, pełny zegar na komputerach stacjonarnych i shadery bez limitu miejsca.
- Gdy pomiar pokaże, że karta czeka na procesor, program powie, co podnieść w grze, a co obniżyć.
- Przy Avaście i AVG program pokazuje, jak dodać go do wyjątków i gdzie zgłosić pomyłkę.
- Porady w przewodniku znikają, gdy zrobisz to, o co proszą. Wcześniej na przykład po udanym próbnym punkcie przywracania ostrzeżenie zostawało.
- Aktualizator Edge ma w autostarcie ocenę „Możesz wyłączyć”.
- Ograniczenie telemetrii wchodzi też tam, gdzie Windows miał zadanie z wyłączonym wyzwalaczem. Program brał je za wyłączone, zostawiał włączone i wycofywał całą opcję.
- Rozpoznaje SmoothWizarda, bo dwa optymalizatory naraz potrafią cofać sobie zmiany.
- Przy starym BIOS-ie przypomina o kluczu BitLockera i o tym, że do starszej wersji nie zawsze da się wrócić.
- Przewodnik mierzy komputer krócej: trzy próby zamiast pięciu, czyli niecała minuta przed zmianami i niecała po nich. Małe różnice trudniej wtedy wykryć, więc na stronie Pomiary zostaje pięć prób.

## 0.24.0

- **Diagnoza.** Mówisz, co się dzieje: gry przycinają, coś się wywala, był niebieski ekran, Windows wolno startuje albo laguje internet. Program łączy ślady z dzienników Windowsa, awarii, dysków i sterowników i pokazuje, od czego zacząć. Przy każdej przyczynie są dowody i napis „Pewne”, „Prawdopodobne” albo „Poszlaka”. Niczego sam nie zmienia i nie wysyła wyniku autorowi.
- Widać, od kiedy są awarie i co zmieniło się na komputerze tuż przed pierwszą: sterownik, aktualizacja, program albo opcja Sunshine.
- Program mówi, ile trwa start Windowsa i co go wydłuża. Gdy Windows tego nie mierzy, dowiesz się dlaczego.
- Czego nie dało się sprawdzić, jest na osobnej liście, a nie jako „wszystko dobrze”.
- **Tryb awaryjny** w Narzędziach. Działa na jeden raz, a zwykły restart z niego wychodzi. Gdy inny program ustawił go na stałe, Sunshine to wykryje i pomoże wrócić.
- **Windows Update bez sterowników.** Łatki przychodzą dalej, ale Windows nie podmienia przy nich sterownika karty. Nie działa w Windows Home.

## 0.23.2

- Czyszczenie nie zaznacza już samo zrzutów po awariach. Bez nich nie da się ustalić, który sterownik zawinił.
- Przewodnik mówi, gdy na komputerze są programy, które często dokłada instalator czegoś innego: RAV od ReasonLabs i McAfee WebAdvisor.
- Podpowiada, że punkty przywracania mogą nie działać, gdy Windows zgłasza błędy swoich kopii. Od razu zrobisz próbny.
- Wspomina o dawnych niebieskich ekranach, po których zostały same raporty.
- Setki powtórzonych raportów Windowsa nie zasłaniają już awarii gier.

## 0.23.1

- Program nie wisi już na punkcie przywracania. Czeka na Windowsa najwyżej 30 sekund, pokazuje odliczanie i da się to przerwać. Potem pyta, czy iść dalej bez punktu, czy poczekać dłużej.
- Punkt przywracania można wyłączyć w planie albo w Ustawieniach. Zmiany dalej cofniesz z dziennika.
- Nieudany punkt przywracania jest teraz w dzienniku, razem z powodem.
- Program ostrzega, gdy internet idzie przez wolną przejściówkę USB, a karta sieciowa w komputerze jest wyłączona. Mówi też, gdy kabel działa tylko z prędkością 100 Mb/s.
- Zawieszenia karty graficznej liczy z plików Windowsa z prawdziwą datą, bo dziennik potrafi powtarzać stare raporty setki razy.

## 0.23.0

- **Przewodnik sam bada komputer.** Sprawdza, od kiedy nie był restartowany, co startuje z Windowsem, czy ping skacze już w domu, jak szybko odpowiada DNS, co się ostatnio wywalało i kto używał mikrofonu. Na końcu pokazuje tylko to, co warto poprawić. Wyniki zostają u Ciebie.
- **Wyszukiwarka całego programu.** Naciśnij Ctrl+F i wpisz, czego szukasz. Znajdzie opcję, narzędzie, naprawę albo stronę i od razu tam przeniesie.
- **Wygląd i wygoda.** Pełne menu pod prawym przyciskiem, pasek zadań od lewej, Eksplorator otwarty na „Ten komputer”, Alt+Tab bez kart przeglądarki i kilka innych. FPS od tego nie przybędzie, dlatego jest to osobno.
- **Serwer DNS.** W Pomiarach porównasz swój z Cloudflare, Google i Quad9. Program zmieni go tylko, gdy klikniesz, a jeśli strony przestaną się otwierać, sam wróci do poprzedniego.
- **Autostart z opóźnieniem.** Program, którego nie chcesz wyłączać, może ruszyć minutę po zalogowaniu.
- **Skąd ten niebieski ekran.** Program tłumaczy kod błędu na zwykły język i pokazuje sterownik, na który wskazał Windows. Gdy to tylko poszlaka, mówi to wprost.
- **Lista programów przed formatem.** Zapisujesz jeden plik, a po świeżym Windowsie wczytujesz go i instalujesz zaznaczone programy. Są w nim nazwy programów i włączone opcje Sunshine, bez haseł i kluczy.
- **Największe foldery.** Widzisz, co zajmuje dysk, i wchodzisz coraz głębiej.
- **Kamera i mikrofon.** Możesz je zablokować aplikacjom ze Sklepu. Zwykłych programów, takich jak Discord, to nie dotyczy.
- „Naprawa” nazywa się teraz „Narzędzia” i ma wszystko na jednej liście. W Optymalizacji zostały tylko rzeczy, które mogą wpłynąć na gry.
- „NVIDIA: pełny zegar w grach” nie wchodzi już do planu ani do całego profilu NVIDII. W niezależnym teście nic nie dał, więc włączysz go tylko ręcznie.
- Przy integralności pamięci, HAGS i sieciówce są nowsze wyniki testów i informacja, że Windows zaczął sam włączać integralność pamięci.
- Gdy część dziennika cofania się uszkodzi, program odzyskuje ją z kopii. Jeśli czegoś brakuje, mówi o tym, zamiast twierdzić, że wróciło wszystko.

## 0.22.1

- Test stabilności nie udaje, że sprawdził rdzeń, do którego Windows go nie dopuścił. Zamiast wyniku dostajesz wtedy wyjaśnienie.
- Test pamięci zostawia Windowsowi więcej miejsca. Gdy wolna jest mniej niż ćwierć RAM-u, mówi, żeby najpierw zamknąć programy.
- W danych dla autora komunikaty o błędach nie zawierają już ścieżek do Twoich plików, a nazwa konta znika także wtedy, gdy długi komunikat jest przycięty.
- Naprawa internetu mówi, gdy Windows mógł pominąć część ustawień.
- Tryb gry i integralność pamięci mają teraz wyniki testów ze źródłem.

## 0.22.0

- W Czyszczeniu jest nowa zakładka „Sterowniki”. Usuwa stare wersje, obok których działa już nowsza, i wpisy po sprzęcie, którego dawno nie podłączałeś. Przed usunięciem sterownika robi kopię.
- Cały profil NVIDII włączysz jednym kliknięciem: miejsce na shadery, spokojniejsza karta po alt-tab, szybsze filtrowanie tekstur. Limit klatek pod G-SYNC włączasz osobno.
- „Mity z poradników” znajdują cztery nowe rodzaje śladów po cudzych paczkach, w tym wyłączone zabezpieczenia Windowsa.

## 0.21.0

- Pomiar nie widzi już różnic, których nie ma. Robi pięć prób zamiast trzech, a gdy komputer pracował w innych warunkach, mówi o tym i nie ocenia.
- Klatki w grze mierzysz przed planem i po nim, w trzech osobnych przebiegach. Na końcu widzisz jedno i drugie obok siebie.
- To, co da więcej niż przełączniki, na przykład za wolna pamięć albo wyłączony Resizable BAR, jest na samej górze planu.
- Gdy Windows nie zrobi punktu przywracania, program pyta, zanim cokolwiek zmieni.
- Nowy „Ratunek”: plik, którym cofniesz zmiany, nawet jeśli Windows nie chce się uruchomić.
- Wyszukiwarka opcji (Ctrl+F), prostszy ekran startowy i obsługa Narratora.

## 0.20.2

- Aktualizacje mają podpis autora. Program nie zainstaluje pliku, którego nie podpisałem.
- Gdy dziennik zmian się uszkodzi, Sunshine nic nie rusza i pyta, co zrobić.
- Raport nie zawiera już numerów, po których dałoby się rozpoznać konkretną kartę sieciową albo pendrive.
- Jeśli wyłączona usługa jeszcze działa, program mówi, że zniknie po restarcie.
- Sieciówka dostaje tylko te ustawienia, które zna jej sterownik.

## 0.20.1

- Pomiar po restarcie rusza już 30 sekund po włączeniu komputera, a nie po trzech minutach. Możesz go powtórzyć jednym przyciskiem.
- Program ostrzega, gdy nie widzi działającego antywirusa, zapora stoi albo Windows nie potrafi uruchomić usług aktualizacji.
- Zwykłego wpisu sterownika NVIDII nie bierze już za ślad po paczce tweaków.

## 0.20.0

- Raport dla autora może zawierać działające programy oraz błędy Windowsa i sterowników, jeśli się na to zgodzisz.
- Test przepustowości pamięci nie skacze już między dwoma wynikami na tym samym komputerze.
- Po restarcie program dokańcza tylko to, co zatwierdziłeś w planie.
- Nowe porady: Resizable BAR na RTX z serii 30, stary BIOS przy Ryzenach 5000 i więcej programów w autostarcie.
- Gdy aktualizacja programu się nie uda, przeczytasz po polsku, dlaczego.
