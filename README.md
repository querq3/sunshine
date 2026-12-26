# Sunshine

Sunshine ustawia Windowsa pod granie. Patrzy, jaki masz komputer, mówi, co warto w nim zmienić, i robi to, jeśli się zgodzisz. Gdy coś Ci się nie spodoba, klikasz „Cofnij wszystko” i ustawienia wracają do tego, co było.

**[Pobierz najnowszą wersję](https://github.com/querq3/sunshine/releases/latest)** · Windows 10 i 11 · jeden plik, bez instalacji · po polsku

![Ekran startowy](screeny/start.png)

## Co nowego

**0.20.0**
- Raport dla autora może zawierać działające programy oraz błędy Windowsa i sterowników, jeśli się na to zgodzisz.
- Test przepustowości pamięci nie skacze już między dwoma wynikami na tym samym komputerze.
- Po restarcie program dokańcza tylko to, co zatwierdziłeś w planie.
- Nowe porady: Resizable BAR na RTX z serii 30, stary BIOS przy Ryzenach 5000 i więcej programów w autostarcie.
- Gdy aktualizacja programu się nie uda, przeczytasz po polsku, dlaczego.

## Dlaczego kolejny optymalizator

Bo większość z nich obiecuje „+200 FPS”, przestawia sto rzeczy naraz i nie mówi, co zrobiła. Potem przestaje działać drukarka albo Sklep i nie wiadomo, czemu.

Tutaj przy każdej opcji jest napisane, co zmienia, co przez nią tracisz i skąd wiadomo, że działa. Jeśli coś nie daje klatek, też to przeczytasz.

## Jak to wygląda w praktyce

Otwierasz program, a on sprawdza sprzęt i układa plan. Inny dla laptopa, inny dla stacjonarki. Odznaczasz, czego nie chcesz, i klikasz „Zrób to za mnie”.

Sunshine robi pomiar i punkt przywracania, a potem wprowadza zmiany. Po restarcie otwiera się jeszcze raz, mierzy ponownie i pokazuje różnicę. Daj mu na to do czterech minut. Jeżeli różnicy nie ma, to też Ci powie.

![Plan zmian](screeny/plan.png)

## Co potrafi

**Optymalizacja.** 52 ustawienia Windowsa, sieci i karty graficznej. Możesz wziąć gotowy zestaw albo klikać po jednym.

![Lista optymalizacji](screeny/optymalizacja.png)

**Gry.** Znajduje CS2, VALORANT, LoL-a, Fortnite, Minecrafta, Apex, Rainbow Six Siege, Overwatch 2, Marvel Rivals, Rocket League, GTA V (także Enhanced), FiveM i Forzę Horizon 6. Podpowiada ustawienia grafiki, a tam, gdzie się da, sam je wpisuje.

![Ustawienia gier](screeny/gry.png)

**Pomiary.** Zmierzysz klatki w grze przed zmianami i po nich, a przy okazji sprawdzisz, czy ogranicza Cię karta, czy procesor.

![Pomiary](screeny/pomiary.png)

**Prywatność.** Mniej danych wysyłanych do Microsoftu, mniej reklam i podpowiedzi. Przy każdym przełączniku jest napisane, co przestanie działać.

![Prywatność](screeny/prywatnosc.png)

**Czyszczenie.** Śmieci, duże pliki i resztki po tym, co dawno odinstalowałeś. Przy programach startujących z Windowsem przeczytasz, co można wyłączyć, a co lepiej zostawić.

**Aktualizacje.** Po starcie sam sprawdza, które programy mają nowsze wersje. Zaktualizujesz je z jednego miejsca, a Windows Update odłożysz na później.

**Naprawa.** Nie działa Sklep, aktualizacje wiszą, drukarka się zacięła? Jest na to przycisk. Obok znajdziesz listę mitów z poradników, które robią więcej szkody niż pożytku.

![Naprawa](screeny/naprawa.png)

**Sprzęt.** Poradnik po BIOS-ie, XMP i undervoltingu napisany normalnym językiem, do tego test stabilności po podkręcaniu. W samym BIOS-ie program niczego nie zmienia, to robisz Ty.

![Testy sprzętu](screeny/testy.png)

## Czego nie rusza

Czułości myszy, bindów, limitów mocy procesora ani wersji sterownika. Nie wyłącza Defendera i nie grzebie w anticheatach.

## Ile klatek zyskam?

Nie wiem i nikt uczciwy Ci tego nie powie z góry. Na zaśmieconym komputerze możesz poczuć różnicę, na zadbanym może nie być żadnej. Dlatego w środku jest pomiar.

## Zanim zaczniesz

- **Windows może wyskoczyć z ostrzeżeniem.** Program nie ma płatnego podpisu cyfrowego. Pobieraj go tylko stąd. Jeśli antywirus coś zgłosi, nie wyłączaj go na ślepo, tylko daj mi znać.
- **Poprosi o uprawnienia administratora.** Bez nich nie da się zmienić ustawień systemu.
- **Nie wszystko da się cofnąć.** Nie wrócą usunięte na stałe pliki, odinstalowane programy ani wykonane naprawy.
- **To wciąż młody program.** Nie był sprawdzony na każdym sprzęcie, więc przed większymi zmianami sam robi punkt przywracania. Nie usuwaj go od razu.

## Czy coś o mnie wysyła?

Wyniki tylko za Twoją zgodą. Program zapyta o nią raz, po pierwszym pomiarze albo zmianie. Dzięki tym danym widzę, co działa, a co się psuje. Odmowa niczego nie blokuje, a zgodę cofniesz w Ustawieniach.

**Jeśli się zgodzisz, dostanę:**

- podzespoły, włączone opcje, autostart i wykryte gry,
- wyniki pomiarów, historię zmian i błędy Sunshine,
- nazwy działających programów oraz błędy Windowsa, sterowników i gier z ostatnich 30 dni. Tę część możesz wyłączyć osobno, a jeśli zgodziłeś się na wysyłanie w starszej wersji, program zapyta o nią oddzielnie.

**Nie dostanę** nazwy konta ani komputera, listy zainstalowanych programów, pełnych opisów błędów z Windowsa ani tytułów okien. Nie są to jednak dane w pełni anonimowe, bo nazwy programów i gier mogą coś o Tobie zdradzić. Znikają po 180 dniach.

Jest też przycisk „Wyślij” z pełniejszym raportem, już z listą zainstalowanych programów. Działa dopiero, gdy go klikniesz i potwierdzisz.

Poza tym program łączy się z internetem, żeby sprawdzić nowszą wersję Sunshine na GitHubie i nowsze wersje programów przez wingeta, narzędzie Microsoftu. Jedno i drugie możesz wyłączyć. Do pierwszego pomiaru klatek pobiera PresentMon, darmowe narzędzie Intela.

## Coś nie działa?

Napisz do mnie na [Discordzie](https://discord.com/users/478183078356058125) albo załóż zgłoszenie w zakładce [Issues](https://github.com/querq3/sunshine/issues). Najbardziej pomoże wersja programu, model komputera i to, co kliknąłeś tuż przed problemem.

Zrzuty ekranu są zrobione na danych przykładowych, u Ciebie liczby będą inne.

**shy**
