# Sunshine

[![Wersja](https://img.shields.io/github/v/release/querq3/sunshine?label=wersja&color=ff6b81)](https://github.com/querq3/sunshine/releases/latest)
[![Pobrania](https://img.shields.io/github/downloads/querq3/sunshine/total?label=pobrania&color=ff6b81)](https://github.com/querq3/sunshine/releases)
[![Skan Defenderem](https://github.com/querq3/sunshine/actions/workflows/skan.yml/badge.svg)](https://github.com/querq3/sunshine/actions/workflows/skan.yml)

Sunshine ustawia Windowsa pod granie. Patrzy, jaki masz komputer, mówi, co warto w nim zmienić, i robi to, jeśli się zgodzisz. Gdy coś Ci się nie spodoba, klikasz „Cofnij wszystko” i ustawienia wracają do tego, co było.

**[Pobierz najnowszą wersję](https://github.com/querq3/sunshine/releases/latest)** · Windows 10 i 11 · jeden plik, bez instalacji · po polsku · [strona](https://querq3.github.io/sunshine/) · [lista zmian](CHANGELOG.md)

![Ekran startowy](screeny/start.png)

## Dlaczego kolejny optymalizator

Bo większość z nich obiecuje „+200 FPS”, przestawia sto rzeczy naraz i nie mówi, co zrobiła. Potem przestaje działać drukarka albo Sklep i nie wiadomo, czemu.

Tutaj przy każdej opcji jest napisane, co zmienia, co przez nią tracisz i skąd wiadomo, że działa. Jeśli coś nie daje klatek, też to przeczytasz.

## Jak to wygląda w praktyce

Otwierasz program, a on sprawdza sprzęt i układa plan. Inny dla laptopa, inny dla stacjonarki. Przy okazji szuka rzeczy, o których możesz nie wiedzieć: komputera bez restartu od dwóch tygodni, programów, które się wywalają, albo pingu, który skacze już w domu.

![Przewodnik](screeny/przewodnik.png)

Odznaczasz, czego nie chcesz, i klikasz „Zrób to za mnie”.

Sunshine robi punkt przywracania i pomiar, a potem wprowadza zmiany. Po restarcie otwiera się jeszcze raz, mierzy ponownie i pokazuje różnicę. Każdy pomiar trwa niecałą minutę. Jeżeli różnicy nie ma, to też Ci powie.

![Plan zmian](screeny/plan.png)

## Co potrafi

**Optymalizacja.** 34 ustawienia Windowsa, sieci i karty graficznej, które mogą wpłynąć na gry. Możesz wziąć gotowy plan albo klikać po jednym.

![Lista optymalizacji](screeny/optymalizacja.png)

**Gry.** Znajduje CS2, VALORANT, LoL-a, Fortnite, Minecrafta, Apex, Rainbow Six Siege, Overwatch 2, Marvel Rivals, Rocket League, GTA V (także Enhanced), FiveM i Forzę Horizon 6. Podpowiada ustawienia grafiki, a tam, gdzie się da, sam je wpisuje.

![Ustawienia gier](screeny/gry.png)

**Pomiary.** Zmierzysz klatki w grze przed zmianami i po nich, a przy okazji sprawdzisz, czy ogranicza Cię karta, czy procesor. Jest też test łącza i porównanie serwerów DNS.

![Pomiary](screeny/pomiary.png)

**Wygoda i prywatność.** Pełne menu pod prawym przyciskiem, pasek zadań od lewej, mniej danych wysyłanych do Microsoftu, mniej reklam i podpowiedzi. FPS od tego nie przybędzie i program mówi to wprost.

![Wygląd i wygoda](screeny/wygoda.png)

**Czyszczenie.** Śmieci, duże pliki i foldery, stare sterowniki i resztki po tym, co dawno odinstalowałeś. Przy programach startujących z Windowsem przeczytasz, co można wyłączyć, co uruchomić minutę później, a co lepiej zostawić.

**Aktualizacje.** Po starcie sam sprawdza, które programy mają nowsze wersje. Zaktualizujesz je z jednego miejsca, a Windows Update odłożysz na później.

**Narzędzia.** Nie działa Sklep, aktualizacje wiszą, drukarka się zacięła? Jest na to przycisk. Obok znajdziesz listę mitów z poradników (youtube, discord), które robią więcej szkody niż pożytku. Po niebieskim ekranie sprawdzisz, co znaczył kod i który sterownik mógł zawinić, a przed formatem zapiszesz listę programów, żeby potem zainstalować je z jednego pliku. A gdy nie wiesz, gdzie coś jest, naciśnij Ctrl+F i wpisz.

![Narzędzia](screeny/narzedzia.png)

**Diagnoza.** Gry przycinają, coś się wywala, Windows wolno startuje? Mówisz, co się dzieje, a program przegląda dzienniki Windowsa, awarie, dyski i sterowniki i pokazuje, od czego zacząć. Przy każdej przyczynie zobaczysz dowody i to, na ile jest pewna.

**Sprzęt.** Poradnik po BIOS-ie, XMP i undervoltingu, do tego test stabilności po podkręcaniu. W samym BIOS-ie program niczego nie zmienia, to robisz Ty.

![Testy sprzętu](screeny/testy.png)

## Czego nie rusza

Czułości myszy, bindów, limitów mocy procesora ani sterownika, którego używasz. Nie grzebie w anticheatach. Defendera nie wyłącza, a foldery gier dopisze do jego wyjątków tylko wtedy, gdy sam to włączysz.

## Ile klatek zyskam?

Nie wiem i nikt uczciwy Ci tego nie powie z góry. Na zaśmieconym komputerze możesz poczuć różnicę, na zadbanym może nie być żadnej. Dlatego w środku jest pomiar.

## Zanim zaczniesz

- **Windows może wyskoczyć z ostrzeżeniem.** Program nie ma płatnego certyfikatu. Pobieraj go tylko stąd i przeczytaj część [„Czy to wirus?”](#czy-to-wirus).
- **Poprosi o uprawnienia administratora.** Bez nich nie da się zmienić ustawień systemu.
- **Nie wszystko da się cofnąć.** Nie wrócą usunięte na stałe pliki, odinstalowane programy ani wykonane naprawy.
- **To wciąż młody program.** Nie był sprawdzony na każdym sprzęcie, więc przed większymi zmianami sam robi punkt przywracania. Nie usuwaj go od razu. Gdy Windows zacina się na jego robieniu, wyłączysz to w Ustawieniach. W Dzienniku jest też instrukcja na wypadek, gdyby Windows nie wstał. Zrób jej zdjęcie telefonem.

## Czy to wirus?

Nie, ale pytanie jest rozsądne. Sunshine prosi o uprawnienia administratora, zmienia rejestr i usługi, a jego kod jest zamknięty i zaciemniony. Takie programy antywirusy czasem oznaczają na wyrost.

- **Skan.** Każde wydanie sprawdza Microsoft Defender na komputerze GitHuba, a nie na moim. Potem skan powtarza się co tydzień. Wyniki widać w zakładce [Actions](https://github.com/querq3/sunshine/actions/workflows/skan.yml). To jeden antywirus, więc nie jest to gwarancja.
- **Drugie zdanie.** Możesz wrzucić plik na [VirusTotal](https://www.virustotal.com/gui/home/upload), gdzie sprawdzi go kilkadziesiąt antywirusów.
- **Ten sam plik.** Przy każdym wydaniu GitHub pokazuje sumę SHA-256. W PowerShellu porównasz ją poleceniem `Get-FileHash .\Sunshine.exe`.
- **Aktualizacje.** Od wersji 0.20.2 program przyjmuje tylko nowe wersje podpisane moim kluczem.

- **Avast i AVG.** Potrafią zablokować Sunshine. Jeśli masz plik z tej strony i mu ufasz, dodaj do wyjątków tylko jego: Menu, Ustawienia, Ogólne, Wyjątki. Pomyłkę [zgłosisz tutaj](https://www.avast.com/submit-a-sample).

Jeśli antywirus coś zgłosi, nie wyłączaj go. [Daj mi znać](https://github.com/querq3/sunshine/issues/new?template=antywirus.yml), co dokładnie napisał.

## Czy coś o mnie wysyła?

Wyniki tylko za Twoją zgodą. Program zapyta o nią raz, po pierwszym pomiarze albo zmianie. Dzięki tym danym widzę, co działa, a co się psuje. Odmowa niczego nie blokuje, a zgodę cofniesz w Ustawieniach.

**Jeśli się zgodzisz, dostanę:**

- podzespoły, włączone opcje, autostart i wykryte gry,
- wyniki pomiarów, historię zmian i błędy Sunshine,
- nazwy działających programów oraz błędy Windowsa, sterowników i gier z ostatnich 30 dni. Tę część możesz wyłączyć osobno, a jeśli zgodziłeś się na wysyłanie w starszej wersji, program zapyta o nią oddzielnie.

**Nie dostanę** nazwy konta ani komputera, listy zainstalowanych programów, pełnych opisów błędów z Windowsa ani tytułów okien. Nie są to jednak dane w pełni anonimowe, bo nazwy programów i gier mogą coś o Tobie zdradzić. Znikają po 180 dniach.

Jest też przycisk „Wyślij” z pełniejszym raportem, już z listą zainstalowanych programów. Działa dopiero, gdy go klikniesz i potwierdzisz.

Poza tym program łączy się z internetem, żeby sprawdzić nowszą wersję Sunshine na GitHubie i nowsze wersje programów przez wingeta, narzędzie Microsoftu. Jedno i drugie możesz wyłączyć. Żeby zmierzyć łącze, wysyła kilka pingów i zapytań DNS do Cloudflare, Google i Quad9. Do pierwszego pomiaru klatek pobiera PresentMon, darmowe narzędzie Intela.

## Coś nie działa?

Napisz do mnie na [Discordzie](https://discord.com/users/478183078356058125) albo [załóż zgłoszenie](https://github.com/querq3/sunshine/issues/new/choose). Najbardziej pomoże wersja programu, model komputera i to, co kliknąłeś tuż przed problemem.

Zrzuty ekranu są zrobione na danych z aplikacji testowej.

## Licencja

Program jest darmowy, ale nie jest open source. Możesz go pobrać i używać, nie możesz go przerabiać, sprzedawać ani rozdawać jako swojego. Całość jest w pliku [LICENSE](LICENSE.md).

**shy**
