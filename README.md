# Krucze 21

Horrorowa gra karciana 3D w stylu 21. Grasz o świece z krukiem w cylindrze.

- **Siedem nocy**: tryb fabularny z dwoma zakończeniami
- **Bez końca**: coraz trudniejsze stoły, klątwy i talizmany
- **Pojedynek**: z botem albo we dwoje na jednym telefonie
- **Online**: jedna osoba otwiera stół i wysyła kod albo link, druga się dosiada (przez przekaźnik `api/t.js` na Vercelu i zapasowo przez publiczne serwery MQTT)

Cała gra jest w pliku `index.html`, a `api/t.js` obsługuje tylko Online. Nie trzeba nic budować, wystarczy otworzyć go w przeglądarce. Biblioteka three.js i czcionki ładują się z internetu.

Uwaga: gra zawiera jumpscare'y i krew. Jumpscare'y można wyłączyć w ustawieniach.
