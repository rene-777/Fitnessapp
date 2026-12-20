# Laufband cardiostrong TX90 2

Seit Dezember 2026 im Haus (gebraucht übernommen). Dieses Dokument sammelt Gerätedaten, Bedienung, Pulsmessung und Wartung. Quelle für alles, was mit „laut Anleitung“ gekennzeichnet ist: Montage- und Bedienungsanleitung des Herstellers, lokal unter `docs/TX90-Bedienungsanleitung.pdf` (nicht im Repo; Download: https://resources.fitshop.com/pdf/cardiostrong/Bedienungsanleitungen/tx90-2/Montage-und_Bedienungsanleitung_cardiostrong-TX90-2.pdf). Wie das Laufband im Trainingsplan eingesetzt wird, steht in `Block3-Wochen9-13.md` Abschnitt 8.

## 1. Gerät

| | |
|---|---|
| Modell | cardiostrong TX90 2, Art. CST-TX90-2 (Typenschild, Foto lokal unter `docs/TX90-Typenschild.jpg`, wegen der Seriennummer nicht im Repo) |
| Herstelldatum | 05/2019 |
| Hersteller | Sport-Tiedje GmbH (heute Fitshop), Schleswig |
| Klasse, Benutzergewicht | HB, max. 160 kg |
| Motor | DC-Motor, 3,5 PS Dauerleistung |
| Geschwindigkeit | 0,8–20 km/h |
| Steigung | 0–15 % |
| Lauffläche | 152 × 52 cm |
| Konsole | TFT-Touchdisplay mit Android, WLAN, USB |

## 2. Bedienung (laut Anleitung)

- **Tempo:** acht Schnellwahltasten am rechten Handlauf (4, 6, 8, 10, 12, 14, 16, 18 km/h), Tasten + und − an der Konsole, Touchdisplay. Eine Schnellwahltaste beschleunigt das Band von selbst auf den Wert: nicht versehentlich eine hohe Stufe drücken.
- **Steigung:** acht Schnellwahltasten am linken Handlauf (0, 3, 5, 7, 9, 11, 13, 15 %), Pfeiltasten an der Konsole, Touchdisplay.
- **START / STOP:** START im Hauptmenü startet per Quick Start; STOP pausiert, zweites STOP beendet. COOL DOWN fährt Tempo und Steigung langsam herunter.
- **Sicherheitsschlüssel:** Clip vor jedem Lauf an die Kleidung; ohne Schlüssel läuft das Band nicht („Konsole reagiert nicht“ ist laut Fehlertabelle meist ein fehlender oder nicht richtig sitzender Schlüssel).
- **Software-Update:** Einstellungen → WLAN verbinden → zurück → „System und Apps“ → „Update“. Währenddessen das Band nicht benutzen oder ausschalten. Keine zusätzlichen Apps installieren.

## 3. Puls, Uhr und Kopplung (Recherche 20.12.2026)

- Die Konsole zeigt den Puls laut Anleitung nur über die **Handsensoren** oder einen **optionalen Brustgurt**. Den Funkstandard des Empfängers nennt die Anleitung nicht; die Brustgurte des Herstellers senden uncodiert bzw. mit 5,3 kHz, also sehr wahrscheinlich ein analoger 5-kHz-Empfänger. Die Drahtlosverbindung der Konsole ist für Mobilgerät und Lautsprecher beschrieben, nicht für Pulssensoren.
- Der User misst mit dem **Polar Verity Sense** (Armgurt; Bluetooth mit zwei Verbindungen, ANT+), gekoppelt mit der **Garmin Instinct 2X Solar**. Eine direkte Kopplung von Armgurt oder Uhr mit dem Laufband ist danach nicht möglich. **Offen:** Der User prüft am 21.12., ob die Konsole den Verity Sense über die Drahtlosverbindung doch findet.
- **So wird gemessen:** Puls über Armgurt → Uhr (Garmin empfiehlt ANT+, wenn der Sensor beides kann). Tempo und Distanz vom Laufband; die Uhr schätzt beides auf dem Band aus der Armbewegung (am 18.12. bis 13 km/h statt 8) und wird nach jedem Lauf ab 1,5 km angeglichen: „Kalibrieren und speichern“, Distanz vom Band eintragen.
- **Gegenprobe für den Armgurt:** direkt nach dem Stopp 15 s am Hals zählen (× 4) oder beim Ausgehen kurz die Handsensoren greifen.
- **Puls auf der Konsole** (nur für die pulsgesteuerten Programme nötig) ginge mit einem Brustgurt mit 5-kHz-Sender, z. B. Polar H9 oder cardiostrong Brustgurt Smart (Bluetooth, ANT+, 5,3 kHz; Reichweite der 5-kHz-Übertragung etwa 80 cm). Vor einem Kauf den Empfängertyp beim Fitshop-Kundendienst bestätigen lassen.

## 4. Wartung

### 4.1 Laufmatte schmieren (laut Anleitung)

Mindestens **alle 3 Monate oder alle 50 Betriebsstunden**, je nachdem, was zuerst eintritt; außerdem nach längerer Nichtbenutzung und wenn die Reibung der Matte spürbar zunimmt. Zu wenig Schmierung verschleißt Band, Laufplatte, Motor und Platine.

1. Gerät ausschalten, Stecker ziehen. (Geht auch im geklappten Zustand.)
2. Laufmatte seitlich leicht anheben.
3. Etwas Silikonöl oder Silikonspray auf das Laufdeck geben und gleichmäßig verteilen.
4. Band von Hand weiterdrehen, bis die ganze Fläche zwischen Band und Laufplatte geschmiert ist.
5. Überschüssiges Silikon abwischen.

Nur reines Silikonöl oder Silikonspray für Laufbänder verwenden, kein WD-40 und kein anderes Öl (allgemeine Erfahrung, steht so nicht in der Anleitung). Prüfen, ob es nötig ist: Fühlt sich die Unterseite der Matte in der Mitte trocken an, fehlt Schmierung.

### 4.2 Laufmatte justieren (laut Anleitung)

Die Matte soll mittig und gerade laufen. Niemand darf dabei auf dem Band stehen.

1. Band mit etwa 5 km/h laufen lassen.
2. Weicht die Matte nach **links** ab: linke Einstellschraube am hinteren Ende höchstens ¼ Umdrehung im Uhrzeigersinn, rechte höchstens ¼ Umdrehung gegen den Uhrzeigersinn.
3. Weicht sie nach **rechts** ab: rechte Schraube höchstens ¼ Umdrehung im Uhrzeigersinn, linke höchstens ¼ Umdrehung gegen den Uhrzeigersinn.
4. Etwa 30 Sekunden beobachten, die Änderung zeigt sich verzögert. Wiederholen, bis die Matte gerade läuft.

### 4.3 Laufmatte nachspannen (laut Anleitung)

Nötig, wenn die Matte über die Rollen rutscht (spürbares Rucken beim Laufen). Eine Dehnung durch Benutzung ist normal.

1. Band mit 5 km/h laufen lassen.
2. Linke und rechte Einstellschraube direkt nacheinander höchstens ¼ Umdrehung im Uhrzeigersinn.
3. Prüfen, ob die Matte noch rutscht; wenn ja, wiederholen. Nicht überspannen: starke Über- oder Unterspannung schadet dem Gerät.

### 4.4 Wartungskalender (laut Anleitung)

| Teil | Wöchentlich | Monatlich | Vierteljährlich |
|---|---|---|---|
| Display / Konsole | reinigen | inspizieren | |
| Bandspannung | | | inspizieren |
| Bandschmierung | | | inspizieren (schmieren alle 3 Monate oder 50 Stunden) |
| Kunststoffabdeckungen | reinigen | inspizieren | |
| Schrauben und Kabelverbindungen | | | inspizieren |

Nach jeder Einheit das Gerät mit einem feuchten Tuch abwischen (Schweiß), keine Lösungsmittel. Die Zuordnung der Spalten ist aus der Tabelle der Anleitung übernommen, soweit sie im Text eindeutig war; im Zweifel in der PDF nachsehen (Abschnitt 5.5).

### 4.5 Fehlertabelle (Auszug, laut Anleitung)

| Fehler | Ursache | Behebung |
|---|---|---|
| Konsole reagiert nicht | Safety Key fehlt oder steckt nicht richtig | Schlüssel prüfen und einsetzen |
| Laufmatte schief, Schleifgeräusche | Matte nicht zentriert | Matte justieren (4.2) |
| Laufmatte rutscht durch oder stoppt | Bandspannung oder Schmierung nicht in Ordnung | Spannung und Schmierung prüfen (4.1, 4.3) |
| Keine Pulsanzeige | Störquellen im Raum, ungeeigneter oder falsch sitzender Brustgurt, Batterie leer | Störquellen beseitigen, geeigneten Gurt verwenden, Elektroden befeuchten, mit Handpuls gegenprüfen |

## 5. Beobachtungen am Gerät des Users (Stand 20.12.2026)

- **Quietschen bei jedem Aufsetzen des Fußes.** Empfohlene Reihenfolge: erst schmieren (4.1), weil der letzte Zeitpunkt unbekannt ist. Bleibt das Geräusch, nach allgemeiner Erfahrung prüfen: stehen alle Standfüße fest auf dem Boden; erreichbare Schrauben an Rahmen, Konsolenmasten und Klappgelenk nachziehen; läuft die Matte mittig (4.2); Geräusch orten, indem man bei stehendem Band an verschiedenen Stellen das Gewicht verlagert (quietscht es dabei schon, liegt es an Rahmen, Dämpfern oder Füßen, nicht an der Matte). Ein gleichmäßiges Geräusch aus dem Motorbereich oder von den Rollen, auch ohne Aufsetzen, spricht für ein Lager: Kundendienst. **Ergebnis steht aus.**
- **Touchdisplay reagiert teilweise träge** (Tempo und Steigung verstellen). Im Netz kein bekanntes Problem und keine veröffentlichte Lösung gefunden; eine Shop-Bewertung nennt zögerliches Laden und ungenaue Treffer. Abhilfe: Tasten an Handläufen und Konsole statt Touch (Abschnitt 2); Software-Update; nicht bestätigte allgemeine Android-Tipps: Band am Netzschalter eine Minute ausschalten, vor dem Training keine Medien-Apps offen, WLAN testweise trennen, Display abwischen, trockene Finger.
- **Schnellwahltasten an den Handläufen reagieren zu Beginn des Laufs teils verzögert oder gar nicht.** Wird beobachtet; bei einem gebrauchten Gerät von 2019 kann das an den Tasten selbst liegen. Bleibt es dabei oder wird es schlimmer: Fitshop-Kundendienst mit der Seriennummer fragen (auch nach neuerer Firmware).
