# Übungsbibliothek

Stand: 16.09.2026. Diese Datei ist die Grundlage für die Übungsdatenbank in der App. Jede Übung hat: beanspruchte Muskeln (primär = Hauptarbeit, sekundär = Mitarbeit), Geräteeinstellung, Ausführung in einfachen Schritten, häufige Fehler und, wo nötig, Kniehinweise.

Die Bio-Force-Übungen folgen der offiziellen Bedienungsanleitung von Finnlo (Kapitel „Bio Force Übungen“, Nr. 1–110). Die Nummer in Klammern ist die Nummer in der Anleitung. Wo ich vom Hersteller abweiche (zum Beispiel Tempo oder Zielmuskel), steht das dabei. Übungen ohne Herstellerfoto (Bodyweight, Kettlebell, Barren, Klimmzuggestell) haben in der App KI-generierte Bilder im Stil der Herstellerfotos (Stand 18.09.2026; Prompts in `app/scripts/kie-jobs/spec.mjs`).

## Begriffe an der Bio Force

Die Anleitung benennt die Zugpunkte so:

| Begriff | Wo am Gerät |
|---|---|
| **Obere Haken (Lat-Tower)** | ganz oben, Zug von oben: Latstange, Griffe für Latzug, Crunches |
| **Haken am Querbalken / Karabiner am senkrechten Rahmen** | auf Schulterhöhe: Drücken, Fliegende, Rudern, Face Pulls, Pallof Press |
| **Untere Haken am Grundrahmen** (hinten, Mitte, vorne) | unten neben dem Sitz, Zug von unten: Kniebeugen, Kreuzheben, Curls, Seitheben, Schulterdrücken |
| **Haken am Beinstrecker** | für das Beinmodul |
| **„Seile unter den Armen“ / „über den Armen“** | Bei sitzenden Drückübungen laufen die Seile entweder unter den Armen (Bankdrücken, waagerecht) oder über den Armen (Schrägdrücken, nach oben) |
| **Sitz angebracht / entfernt** | Sitz mit Beinmodul lässt sich mit einem Handgriff abnehmen. Für stehende Übungen entfernen |
| **Schiebe-Verschluss** | Widerstandsverstellung: Einheit nach oben ziehen, verschieben, absenken. Anzeige rot = verriegelt |

Die Skala an den Schwingarmen zeigt amerikanische Pfund (lb) pro Seite: 5 bis 125, beschriftet in 5er-Schritten, einstellbar bis 100 lb in 2,5-lb-Rasten, darüber nur noch in 5-lb-Schritten (Rückmeldung 27.10.2026; bislang nur beim RDL relevant) (5 lb ≈ 2,3 kg, 50 lb ≈ 22,7 kg, 100 lb ≈ 45,4 kg, 125 lb ≈ 56,7 kg). Widerstand immer als Skalenwert in lb pro Seite notieren. Beide Kabel zusammen ergibt das Doppelte. Die App zeigt den kg-Wert daneben an.

### Zubehör (Yes4All-Set, ergänzt 17.11.2026)

Der User hat von Anfang an ein Zubehör-Set mit einer Öse je Teil: **Doppel-D-Griff** (enger neutraler Griff), **Trizepsseil**, **drehbare gerade Stange** und **V-Stange**. Befestigung an der Bio Force: ein Karabiner in die Öse, beide Seile in diesen Karabiner. Beide Seile ziehen dann am selben Teil, **der Skalenwert bleibt pro Seite** wie bei zwei Handgriffen. In der App steht das Zubehör als Feld `attachment` an der Übung (Chip „Zubehör: …“).

| Übung | Zubehör | Bemerkung |
|---|---|---|
| Latzug enger Griff | Doppel-D-Griff | vom User am Gerät bestätigt |
| Face Pulls | Trizepsseil | im Supersatz mit Reverse Flys bei den Handgriffen bleiben (kein Umstecken) |
| Trizepsdrücken | Trizepsseil, alternativ V-Stange | statt Latstange |
| Cable Crunch | Trizepsseil | statt Handgriffen oder AB-Strap |
| Cable Pull-Through | Trizepsseil | an einem unteren Haken |
| Hammer-Curls, Bizeps-Curls, Rudern | optional Seil, gerade Stange, Doppel-D-Griff | nur als eigener Block, nicht im Supersatz mit Handgriff-Übungen |

---

## A. Brust und Drücken

### Kabel-Schrägdrücken (Bio Force Nr. 34 „Schrägbankdrücken“)
- **Muskeln:** primär obere Brust, vordere Schulter · sekundär Trizeps
- **Einstellung:** Sitz auf der **höchsten Position**, Beinmodul angebracht, Handgriffe an der **zweiten Position von außen**, **Seile über den Armen** führen (am Gerät ermittelt, Technik-Einheit 17.11.2026). Ellbogen etwa 45° am Körper, nicht abspreizen (rechte Schulter, 11.11.2026)
- **Ausführung:**
  1. Aufrecht sitzen, Rücken am Polster. Griffe auf Schulterhöhe, Ellbogen 90°, Handflächen nach unten-vorn.
  2. Arme nach vorne **und oben** strecken, bis die Griffe auf Kopfhöhe sind. Kurz anspannen.
  3. Langsam (2 s) zurück, bis die Ellbogen wieder auf Schulterhöhe und leicht hinter dem Körper sind (Dehnung der Brust).
- **Fehler:** Griffe waagerecht nach vorn drücken (dann arbeitet die mittlere statt der oberen Brust). Handgelenke abknicken. Hohlkreuz.
- **Variante:** einarmig (Nr. 35), andere Hand am Haltegriff der Rückenlehne.

### Incline Cable Fly (Bio Force Nr. 38 „Fliegende auf der Schrägbank“)
- **Muskeln:** primär obere Brust · sekundär vordere Schulter
- **Einstellung:** Sitz angebracht, Handgriffe, Karabiner auf Schulterhöhe, Seile über den Armen
- **Ausführung:**
  1. Sitzen, Griffe seitlich außen halten, Arme fast gestreckt (leichte Beugung im Ellbogen bleibt), Handflächen nach vorn.
  2. Startposition ist die Dehnung: Arme weit außen und etwas tiefer als die Schulter. Hier 1 s halten.
  3. Arme in einem Bogen nach vorne **und oben** zusammenführen, bis sich die Griffe vor der Stirn fast berühren. Anspannen.
  4. Langsam zurück in die Dehnung.
- **Fehler:** Ellbogen beugen und daraus ein Drücken machen. Zu schwer, dann verkürzt sich die Dehnung.
- **Hinweis:** Die Dehnposition ist der wichtigste Teil (Training in langer Muskellänge).

### Kabel-Bankdrücken (Bio Force Nr. 32)
- **Muskeln:** primär mittlere Brust, vordere Schulter · sekundär Trizeps
- **Einstellung:** Sitz angebracht, Handgriffe, Karabiner auf Schulterhöhe, **Seile unter den Armen**
- **Ausführung:** Griffe auf Brusthöhe, Ellbogen 90°, gerade nach vorn drücken, Ellbogen auf Schulterhöhe halten, langsam zurück. Enger Griff (Nr. 41) betont den Trizeps.
- **Einsatz:** Ab Block 2 als Wechsel zum Schrägdrücken.

### Push-Ups (Goliaz-Standard)
- **Muskeln:** primär Brust, Trizeps, vordere Schulter · sekundär Bauch
- **Ausführung:**
  1. Hände etwas breiter als schulterbreit, Körper von Kopf bis Ferse eine Linie.
  2. Absenken, bis die Brust den Boden berührt. Hände kurz vom Boden lösen.
  3. Hände wieder aufsetzen und vollständig hochdrücken, Ellbogen gestreckt.
- **Fehler:** Hüfte hängt durch oder steht hoch. Ellbogen weit nach außen (belastet die Schulter), besser 45° zum Körper.

### Defizit-Push-Ups
- **Muskeln:** wie Push-Ups, stärkere Dehnung der Brust
- **Aufbau:** Hände auf den Parallettes (Holzgriffe, neutraler Griff), sodass die Brust tiefer als die Hände kommt. Die Parallettes sind den drehbaren Push-Up-Griffen vorzuziehen: fester Stand, mehr Tiefe, keine Rotation, die die Ausführung verändert.
- **Ausführung:** Wie Push-Ups, unten 1 s in der Dehnung halten, ohne die Schultern hochzuziehen. Kein Abheben der Hände.
- **Stufen (App-Varianten, leicht → schwer):** Standard · Füße auf der Box · Tempo 3-1-1 · Füße auf der Box + Tempo 3-1-1 · Füße auf der Box + Zusatzlast (Rucksack oder Scheibe auf dem oberen Rücken, ca. 5 kg). Auf der jeweils schwersten Stufe zuerst die Wiederholungen von 12 auf 15 steigern, dann die nächste Stufe und zurück zu 8–12 (Block 2, Stand 28.10.2026: Box + Tempo, 3 × 12 bei RIR 2–3).

### Dips (Barren)
- **Gerät:** zwei freistehende Dip-Bügel (DH FitLife), Höhe 80–100 cm, Abstand verstellbar
- **Muskeln:** primär untere Brust, Trizeps · sekundär vordere Schulter
- **Ausführung:**
  1. Stütz auf dem Barren, Oberkörper leicht nach vorn geneigt (mehr Brust) oder aufrecht (mehr Trizeps).
  2. Absenken, bis der Oberarm waagerecht ist, Ellbogen etwa 90°. Nicht tiefer, wenn die Schulter zieht.
  3. Hochdrücken bis zur vollen Streckung.
- **Fehler:** Schultern hochziehen, zu tief ablassen mit rundem Rücken.

### Schulterdrücken am Kabel (Bio Force Nr. 60)
- **Muskeln:** primär Schultern (vorderer und seitlicher Anteil) · sekundär Trizeps, oberer Trapez
- **Einstellung:** Sitz angebracht, Handgriffe, Seile von den unteren Haken
- **Ausführung:**
  1. Griffe auf Schulterhöhe, Daumen nach innen, Ellbogen 90°.
  2. Arme in einem leichten Bogen über den Kopf strecken, bis sich die Griffe fast berühren.
  3. Langsam zurück, Ellbogen nicht unter Schulterhöhe fallen lassen.
- **Fehler:** Hohlkreuz, Kopf nach vorn schieben.

### Seitheben am Kabel (Bio Force Nr. 66 stehend / Nr. 67 einarmig / Nr. 73 sitzend)
- **Muskeln:** primär seitliche Schulter · sekundär oberer Trapez
- **Einstellung:** Sitz entfernt (stehend) oder angebracht (sitzend), Handgriffe, untere Haken
- **Ausführung:**
  1. Rücken zum Gerät, Griffe seitlich am Körper, Daumen nach vorn. Für mehr Dehnung: Arm leicht hinter der Hüfte starten (einarmige Variante, Seil läuft hinter dem Körper).
  2. Arm seitlich anheben bis auf Schulterhöhe, Ellbogen leicht gebeugt und fixiert.
  3. Langsam (2–3 s) ablassen.
- **Fehler:** Schwung aus den Beinen, Schulter hochziehen. Leicht anfangen: 5–10 lb pro Seite.

### Trizeps über Kopf (Bio Force Nr. 92)
- **Muskeln:** primär Trizeps (langer Kopf)
- **Einstellung:** Sitz angebracht, Handgriffe, Seile von den unteren Haken hinter dir
- **Ausführung:**
  1. Griffe hinter dem Kopf halten, Ellbogen auf Kopfhöhe und nach vorn gerichtet.
  2. Unterarme nach oben strecken, bis die Arme fast gestreckt sind.
  3. Langsam tief hinter den Kopf zurück (Dehnung).
- **Fehler:** Ellbogen nach außen kippen. Hohlkreuz.

### Trizepsdrücken (Bio Force Nr. 94)
- **Muskeln:** primär Trizeps
- **Einstellung:** Sitz entfernt, **Trizepsseil** am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), stehend zum Gerät. Alternative: V-Stange. Die Anleitung zeigt die Latstange.
- **Ausführung:** Seilenden im neutralen Griff, Ellbogen 90° am Körper, Ellbogen strecken und die Seilenden unten leicht auseinanderziehen, kurz halten, zurück. Oberarme bleiben am Körper.

---

## B. Rücken und Ziehen

### Pull-Ups strikt
- **Gerät:** freistehendes Klimmzuggestell (Gravity Fitness), Stange auf 192 cm
- **Muskeln:** primär Latissimus, Bizeps · sekundär oberer Rücken, Unterarme, Bauch
- **Ausführung:**
  1. Obergriff etwas breiter als schulterbreit, aus dem vollen Hang mit gestreckten Armen.
  2. Schulterblätter nach unten ziehen, dann Ellbogen nach unten-hinten, bis das Kinn über der Stange ist.
  3. Kontrolliert (2 s) ablassen bis zum gestreckten Arm.
- **Fehler:** Schwung (Kipping), halbe Wiederholungen, Kinn recken.
- **Varianten:** Chin-Ups (Untergriff, mehr Bizeps), neutraler Griff, langsame Negative (5 s) als Steigerung, Zusatzlast im Rucksack erst ab 20 sauberen Wiederholungen.

### Latzug zur Brust (Bio Force Nr. 42)
- **Muskeln:** primär Latissimus · sekundär Bizeps, oberer Rücken
- **Einstellung:** Sitz angebracht, Latstange am oberen Haken, Gesicht zum Gerät
- **Ausführung:**
  1. Stange weit greifen, leicht zurücklehnen, Brust raus.
  2. Ellbogen nach unten-hinten ziehen, Stange zur oberen Brust.
  3. Kurz anspannen, langsam zurück bis die Arme gestreckt sind und die Schultern nach oben gehen (Dehnung).
- **Fehler:** Stange in den Nacken ziehen, Oberkörper weit nach hinten werfen.
- **Grenze des Geräts (Rückmeldung 19.10.2026):** Die Bio Force hat kein Oberschenkelpolster; ab etwa 45–50 lb je Seite hebt die Last den Sitzenden an. Darüber nicht schwerer, sondern 3 s ablassen, Pause unten oder mehr Wiederholungen. Der schwere vertikale Zug läuft über Pull-Ups mit Zusatzlast.
- **Variante enger Griff:** Nr. 47 „Latzug mit neutralem Griff“, bei uns mit dem **Doppel-D-Griff** am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), Handflächen zueinander, Zug zur Brust. Liegt besser in der Hand als zwei einzelne Handgriffe (Rückmeldung 17.11.2026).

### Latzug einarmig (Bio Force Nr. 46), ersetzt ab Woche 9 den Latzug zur Brust
- **Muskeln:** primär Latissimus · sekundär Bizeps, oberer Rücken, schräge Bauchmuskeln (Stabilisierung)
- **Einstellung:** Sitz auf der **untersten Stufe**, ein Handgriff am Lat-Tower, Gesicht zum Gerät. Die freie Hand hält sich an der Rückenlehne oder seitlich am Sitz fest.
- **Ausführung:**
  1. Schulterblatt nach unten ziehen, dann den Ellbogen eng am Körper nach unten-hinten, Hand bis neben die Brust.
  2. Kurz anspannen, langsam (2–3 s) zurück bis zum gestreckten Arm und zur Dehnung. Erst eine Seite komplett, dann die andere.
- **Warum (Test des Users am 17.11.2026):** Es zieht nur ein Seil, also halb so viel Zug nach oben. Damit bleibt man auch bei Lasten sitzen, bei denen der beidarmige Latzug (ab etwa 45–50 lb je Seite) vom Sitz hebt. Der Skalenwert ist die Last für den arbeitenden Arm; Start mit der letzten Latzug-Last.
- **Fehler:** Oberkörper zur Seite kippen oder verdrehen.

### Rudern stehend (Bio Force Nr. 53 Griffe / Nr. 57 Untergriff)
- **Muskeln:** primär oberer Rücken (Rhomboiden, mittlerer Trapez), Latissimus · sekundär hintere Schulter, Bizeps
- **Einstellung:** Sitz angebracht (dient als Anlehnpolster), Handgriffe an den unteren Haken, stehend vor dem Sitz
- **Ausführung:**
  1. Vor dem Gerät stehen, leicht in die Knie, Kniescheiben ans Sitzpolster lehnen. Griffe mit Daumen nach oben (neutral) halten, Arme gestreckt.
  2. Ellbogen eng am Körper nach hinten ziehen, Hände zum Bauch, Schulterblätter zusammen.
  3. Kurz halten, langsam nach vorn zurück, Schulterblätter am Ende auseinander lassen.
- **Fehler:** Oberkörper nach hinten werfen, Schultern hochziehen.
- **Alternative sitzend:** Auf dem Sitz mit dem Gesicht zum Gerät, Griffe an den unteren Haken. Gleiche Bewegung, weniger Beine.

### Einarmiges Rudern (Bio Force Nr. 54)
- **Muskeln:** wie Rudern, mit mehr Dehnung für den Latissimus
- **Einstellung:** wie Rudern stehend, ein Griff
- **Ausführung:** Schrittstellung, freie Hand am Gerät abstützen. Arm weit nach vorn strecken lassen (Dehnung), dann Ellbogen zur Hüfte ziehen. Beide Seiten.

### Australian Pull-Ups (Rudern am Barren oder an niedriger Stange)
- **Gerät:** die Dip-Bügel, unter den Bügeln hängend, neutraler Griff; Bügel auf 80 cm für mehr Bewegungsweg
- **Muskeln:** primär oberer Rücken, Latissimus · sekundär Bizeps, hintere Schulter, Core
- **Ausführung:**
  1. Unter der Stange hängen, Fersen am Boden, Körper gerade wie ein Brett.
  2. Brust zur Stange ziehen, Schulterblätter zusammen.
  3. Langsam ablassen bis zum gestreckten Arm.
- **Schwerer:** Füße erhöht. **Leichter:** Knie beugen, Füße näher.
- **Ersatz ohne niedrige Stange:** Rudern stehend mit Griffen.

### Face Pulls am Kabel
- **Muskeln:** primär hintere Schulter, mittlerer Trapez · sekundär Rotatorenmanschette
- **Einstellung:** Sitz entfernt, **Trizepsseil** an den Seilen von den Karabinern auf Schulterhöhe oder vom oberen Haken (ein Karabiner in der Öse, beide Seile darin eingehängt), stehend mit Gesicht zum Gerät. Im Supersatz mit Reverse Flys bei den zwei Handgriffen bleiben.
- **Ausführung:**
  1. Griffe mit Daumen nach hinten fassen, Arme gestreckt, Schritt zurück bis Spannung da ist.
  2. Griffe zum Gesicht ziehen, Ellbogen hoch und weit nach außen, am Ende zeigen die Fäuste neben die Ohren.
  3. Langsam zurück.
- **Herstellernahe Variante:** Nr. 68 „Delta-Rudern stehend“: Griffe in Hüfthöhe, Ellbogen 90° nach hinten-oben ziehen, nicht über Schulterhöhe.
- **Fehler:** Zu schwer, dann wird es ein Rudern. 15 saubere Wiederholungen sind das Ziel.

### Reverse Flys am Kabel (Bio Force Nr. 70 „Cablecross“)
- **Muskeln:** primär hintere Schulter · sekundär oberer Rücken
- **Einstellung:** Sitz entfernt, Handgriffe an den Karabinern auf Schulterhöhe, **Seile über Kreuz** (linke Hand hält rechtes Seil), stehend zum Gerät
- **Ausführung:**
  1. Griffe vor dem Körper auf Hüft- bis Brusthöhe, Arme fast gestreckt.
  2. Arme nach außen-hinten öffnen, bis die Ellbogen auf Schulterhöhe sind.
  3. Kurz halten, langsam zurück.
- **Fehler:** Ellbogen stark beugen, Oberkörper pendeln.

### Bizeps-Curls am Kabel (Bio Force Nr. 81)
- **Muskeln:** primär Bizeps · sekundär Unterarme
- **Einstellung:** Sitz entfernt, Handgriffe (oder Latstange, Nr. 87), untere Haken, Rücken zum Gerät
- **Ausführung:** Untergriff, Ellbogen am Körper fixiert, Arme beugen, kurz anspannen, langsam strecken. Ellbogen nicht nach vorn schwingen.

### Hammer-Curls (Bio Force Nr. 83)
- **Muskeln:** primär Bizeps, Brachialis · sekundär Unterarme
- **Einstellung:** Sitz entfernt, Handgriffe an den unteren Haken, Rücken zum Gerät, Last in lb pro Seite
- **Ausführung:** Wie Curls, aber Daumen zeigen nach oben (neutraler Griff).

### Shrugs (Bio Force Nr. 62)
- **Muskeln:** primär oberer Trapez
- **Einstellung:** Sitz entfernt, Latstange an den unteren Haken, stehend
- **Ausführung:** Stange vor den Oberschenkeln, Arme gestreckt, Schultern gerade nach oben ziehen, 1 s halten, ablassen. Nicht kreisen.

---

## C. Beine und Hüfte (kniefreundlich)

### Kabel-Kniebeuge (Bio Force Nr. 1)
- **Muskeln:** primär Quadrizeps, Gesäß · sekundär hintere Oberschenkel, Waden, unterer Rücken
- **Einstellung:** Sitz entfernt, Handgriffe über je zwei Karabiner (Seilverlängerung) an den unteren Haken, stehend mit Gesicht zum Gerät
- **Ausführung:**
  1. Je Seite zwei Karabiner zwischen Haken und Griff einhängen. Füße schulterbreit, Griffe aus der tiefen Hocke aufnehmen und auf Schulterhöhe halten (wie ein Rucksack vorn).
  2. Langsam (3 s) in die Knie bis die Oberschenkel etwa parallel zum Boden sind, oder so tief, wie es knieschmerzfrei geht.
  3. 1 s halten, kontrolliert hochdrücken. Oberkörper aufrecht.
- **Knie:** Knie über den Zehen, nicht nach innen fallen lassen. Gewicht auf dem ganzen Fuß. Tiefe nur so weit, wie der Schmerz unter 3/10 bleibt.
- **Seilverlängerung:** Ohne Verlängerung reicht das Seil in der Hocke nicht bis Schulterhöhe, die Griffe müssten mit Last aus den Armen hochgezogen werden (Ellbogenrisiko, deshalb blieb die Last in Block 1 bei 47,5–50 lb stehen). Zwei Karabiner je Seite zwischen Haken und Griff reichen (Test 13.10.2026), ein dritter macht das Aufnehmen bequemer. Ausweichvariante: Griffe seitlich neben dem Körper mit langen Armen; die Schulterhaltung ist die bevorzugte Form. **Aufnehmen und Ablassen (seit 08.11.2026, rechter Ellenbogen):** nur in der tiefen Hocke, wenn der Block aufliegt und das Seil locker ist; nie im Stand mit den Armen hochziehen oder ablassen. Reicht das Seil nicht locker bis zur Schulter, einen Karabiner mehr.

### Kreuzheben mit Latstange, Variante Romanian Deadlift (nach Bio Force Nr. 7)
- **Muskeln:** primär hintere Oberschenkel, Gesäß · sekundär unterer Rücken, oberer Rücken, Unterarme
- **Einstellung:** Sitz entfernt, Latstange an beiden unteren Haken, stehend mit Gesicht zum Gerät
- **Ausführung:**
  1. Stange im Obergriff vor den Oberschenkeln, aufrecht stehen, Knie leicht gebeugt und so lassen.
  2. Hüfte nach hinten schieben, Oberkörper mit geradem Rücken nach vorn neigen, Stange dicht an den Beinen nach unten führen, bis die hinteren Oberschenkel deutlich ziehen (meist knapp unter dem Knie).
  3. Hüfte nach vorn drücken und aufrichten, Gesäß anspannen. Oben nicht überstrecken.
- **Abweichung vom Hersteller:** Nr. 7 beschreibt das klassische Kreuzheben mit Kniebeugung. Wir nutzen die Romanian-Variante, weil sie die Knie weniger belastet und die hintere Kette dehnt.
- **Fehler:** Runder Rücken, Stange vom Körper weg, Knie beugen statt Hüfte schieben.
- **Grenze des Geräts (Rückmeldung 19.10.2026):** Ab etwa 100 lb je Seite hebt die Last den Stehenden auf der Standplatte an. Darüber nicht schwerer, sondern einbeinig (Single-Leg RDL), 3 s ablassen, Pause unten oder 10–12 Wiederholungen.

### Cable Pull-Through (Bio Force Nr. 6 „Kreuzheben mit gestreckten Beinen“)
- **Muskeln:** primär Gesäß, hintere Oberschenkel · sekundär unterer Rücken
- **Einstellung:** Sitz entfernt, **Trizepsseil** (ersatzweise ein Griff oder der AB-Strap) an einem unteren Haken, Rücken zum Gerät, Seil zwischen den Beinen
- **Ausführung:**
  1. Griff mit beiden Händen zwischen den Beinen halten, Schritt nach vorn bis Spannung da ist.
  2. Hüfte nach hinten schieben, Oberkörper neigt sich, Arme bleiben gestreckt und werden nach hinten zwischen die Beine gezogen.
  3. Hüfte nach vorn drücken, aufrichten, Gesäß fest anspannen.
- **Fehler:** Mit den Armen ziehen. Die Arme sind nur Haken.

### Beinbeuger stehend (Bio Force Nr. 8 „Bein-Curls“)
- **Muskeln:** primär hintere Oberschenkel · sekundär Waden, Gesäß
- **Einstellung:** Sitz und Beinmodul angebracht, stehend mit Gesicht zum Gerät, **kein Zubehör**
- **Ausführung:**
  1. Ein Oberschenkel drückt von vorn gegen das obere Polster des Beinmoduls. Der Knöchel desselben Beins hakt hinter dem unteren Polster ein. Mit den Händen am Gerät festhalten.
  2. Ferse zum Gesäß ziehen (3 s), bis der Unterschenkel waagerecht ist. 1 s halten.
  3. Langsam (3 s) strecken, nicht ganz durchstrecken.
- **Hinweis:** Tempo 3-1-3, leichte Last. Beide Seiten.

### Beinstrecker (Bio Force Nr. 4)
- **Muskeln:** primär Quadrizeps
- **Einstellung:** Sitz und Beinmodul angebracht, sitzend, Unterschenkel hinter dem unteren Polster, Kniekehlen am Drehpunkt
- **Ausführung:**
  1. Aufrecht sitzen, am Sitz festhalten.
  2. Beine langsam (3 s) strecken bis fast gerade. 1 s halten, dabei den Oberschenkel fest anspannen.
  3. Langsam (3 s) ablassen.
- **Knie:** Leichte Last, kein Schmerz über 3/10. Die langsame Ausführung ist der Sehnenreiz, nicht die Last. Bei Schmerz im unteren Bereich: nur die oberen zwei Drittel der Bewegung.

### Split Squat
- **Muskeln:** primär Quadrizeps, Gesäß · sekundär hintere Oberschenkel, Adduktoren
- **Ausführung:**
  1. Großer Schritt nach vorn, hinterer Fuß auf dem Ballen. Handgriffe an den unteren Haken, Griffe auf Schulterhöhe (Last in lb pro Seite); ohne Last auch nur mit Körpergewicht oder Kettlebell vor der Brust.
  2. Hinteres Knie langsam Richtung Boden, vorderes Knie bleibt über dem Fuß, Oberkörper aufrecht.
  3. Über die vordere Ferse hochdrücken.
- **Knie:** Kürzerer Schritt und weniger Tiefe entlasten das vordere Knie. Bei Schmerz Step-Up niedrig.
- **Bio Force:** Nr. 2 „Kniebeugen einbeinig“, Sitz entfernt, Griffe an den unteren Haken auf Schulterhöhe. Leicht starten, die Last kommt zum Körpergewicht dazu.

### Step-Up
- **Muskeln:** primär Quadrizeps, Gesäß · sekundär Waden
- **Aufbau:** Plyo-Box auf 20 in (51 cm, etwa Kniehöhe; die Box hat auch 24 und 30 in, die sind für die Knie zu hoch). Kettlebell 8 kg vor der Brust oder in einer Hand, alternativ zwei Kurzhanteln (je 10 kg) seitlich in den Händen (ab 19.10.2026 die schwerere Option, keine neue Kettlebell nötig).
- **Ausführung:** Ganzer Fuß auf der Stufe, mit dem oberen Bein hochdrücken, das untere Bein schiebt nicht mit. Oben kurz stehen, langsam (3 s) absteigen. Alle Wiederholungen einer Seite, dann wechseln.

### Hüftabduktion mit Fußschlaufe (Bio Force Nr. 16)
- **Muskeln:** primär äußere Hüfte (Gluteus medius) · sekundär Rumpf seitlich
- **Einstellung:** Sitz entfernt, Fußschlaufe am unteren Haken, seitlich zum Gerät stehen, Schlaufe am äußeren Fuß, mit dem Arm am Gerät abstützen
- **Ausführung:** Bein gestreckt seitlich vom Gerät wegziehen, Zehen nach vorn, 1 s halten, langsam zurück. Oberkörper bleibt aufrecht, kein Vor- und Zurückpendeln.
- **Warum:** Hüftkräftigung ist der stärkste Hebel gegen Knieschmerz.

### Hüftstrecken stehend / Kickback (Bio Force Nr. 15 und 12)
- **Muskeln:** primär Gesäß · sekundär hintere Oberschenkel
- **Einstellung:** Sitz entfernt, Fußschlaufe am unteren Haken, Gesicht zum Gerät, am Haltegriff abstützen
- **Ausführung:** Bein gestreckt (Nr. 12) oder angewinkelt (Nr. 15) nach hinten drücken, Gesäß anspannen, 1 s halten, zurück. Rücken gerade, kein Hohlkreuz.

### Wadenheben (Bio Force Nr. 9 oder an einer Stufe)
- **Muskeln:** primär Waden
- **Ausführung:** Zehen zum Gerät, untere Handgriffe halten oder auf einer Stufe stehen, Fersen so hoch wie möglich anheben, 1 s halten, ganz tief ablassen (Dehnung).

### Wall Sit
- **Muskeln:** primär Quadrizeps (isometrisch) · sekundär Gesäß
- **Ausführung:** Rücken an der Wand, Füße einen Schritt vor, hinuntergleiten bis Knie 90° oder höher (weniger Beugung = leichter). Halten. Atmen.
- **Zweck:** Isometrische Sehnenvorbereitung, schmerzlindernd. 2 × 30–45 s im Warm-up.

### Bodyweight-Kniebeuge
- **Muskeln:** primär Quadrizeps, Gesäß
- **Ausführung:** Füße schulterbreit, Hüfte nach hinten und unten bis Oberschenkel parallel, Fersen am Boden, hochdrücken. Im Finisher zügig, aber kontrolliert.

---

## D. Core und unterer Rücken

### Cable Crunch (Bio Force Nr. 106)
- **Muskeln:** primär gerade Bauchmuskeln
- **Einstellung:** Sitz angebracht, **Trizepsseil** am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), nach vorn sitzend
- **Ausführung:** Seilenden neben dem Kopf, Ellbogen nach vorn. Wirbelsäule einrollen, Brust Richtung Hüfte ziehen, 1 s halten, langsam aufrollen. Nicht mit den Armen ziehen, Hüfte bleibt ruhig.

### Pallof Press
- **Muskeln:** primär schräge Bauchmuskeln (Anti-Rotation) · sekundär gerade Bauchmuskeln, Schultern
- **Einstellung:** Sitz entfernt, ein Griff am Karabiner auf Schulterhöhe, seitlich zum Gerät stehen
- **Ausführung:**
  1. Griff mit beiden Händen vor der Brust, ein Schritt vom Gerät weg, Füße schulterbreit.
  2. Arme langsam nach vorn strecken, das Kabel will dich zum Gerät drehen, du verhinderst es. 2–3 s halten.
  3. Hände zurück zur Brust. Alle Wiederholungen, dann Seite wechseln.
- **Foto:** Die Übung steht nicht in der Herstelleranleitung (dort nur Nr. 106–110). Die App zeigt Startfoto und Rollen-Diagramm der verwandten Nr. 108 „Oberkörperdrehen stehend“ (gleiche Aufstellung, gleicher Zugpunkt), ohne das Endfoto, weil bei der Pallof Press nicht gedreht wird. Laut Herstellerfoto zu Nr. 108 geht die Aufstellung auch mit angebrachtem Sitz (seitlich neben dem Gerät auf der Bodenplatte), das gibt in Block 2–4 Spielraum beim Sitz-Umbau.

### Oberkörperdrehen stehend / Woodchop (Bio Force Nr. 108)
- **Muskeln:** primär schräge Bauchmuskeln · sekundär gerade Bauchmuskeln, Schultern
- **Einstellung:** Sitz entfernt, ein Griff am Karabiner auf Schulterhöhe, seitlich zum Gerät
- **Ausführung:** Griff mit beiden Händen, Arme gestreckt, Oberkörper vom Gerät wegdrehen, Arme bleiben vor der Brust. Drehen, nicht ziehen. Beide Seiten.

### Rückenstrecker sitzend (Bio Force Nr. 110)
- **Muskeln:** primär unterer Rücken
- **Einstellung:** Sitz angebracht, Handgriffe am oberen Haken, Gesicht zum Gerät, Griffe an die Brust, Ellbogen zur Taille
- **Ausführung:** Aus leicht gebeugter Haltung die Wirbelsäule aufrichten und verlängern, Brustkorb heben, 1 s halten, zurück. Leichte Last.

### Superman / Back Extension am Boden
- **Muskeln:** primär unterer Rücken, Gesäß
- **Ausführung:** Bauchlage, Arme nach vorn. Brust und Beine gleichzeitig leicht anheben, 2 s halten, ablassen. Blick zum Boden.

### Elbow Plank
- **Muskeln:** primär gerade Bauchmuskeln · sekundär Schultern, Gesäß
- **Ausführung:** Unterarmstütz, Ellbogen unter den Schultern, Körper gerade, Gesäß anspannen, Bauch fest. Atmen.

### Side Plank
- **Muskeln:** primär schräge Bauchmuskeln, seitliche Hüfte
- **Ausführung:** Seitlicher Unterarmstütz, Hüfte hoch, Körper gerade. Leichter: unteres Knie am Boden.

### Hanging Knee Raises
- **Gerät:** Klimmzuggestell
- **Muskeln:** primär Hüftbeuger, gerade Bauchmuskeln (unterer Anteil) · sekundär Unterarme
- **Ausführung:** Hang an der Stange, Knie langsam zur Brust ziehen, Becken dabei leicht einrollen, langsam ablassen. Kein Schwung.

### Dead Bug
- **Muskeln:** primär tiefe Bauchmuskeln
- **Ausführung:** Rückenlage, Arme senkrecht, Knie 90° über der Hüfte. Unterer Rücken fest am Boden. Gegenüberliegenden Arm und Bein langsam strecken, ohne dass der Rücken abhebt. Zurück, Seite wechseln.

### Mountain Climbers
- **Muskeln:** primär Bauch, Hüftbeuger · sekundär Schultern, Herz-Kreislauf
- **Ausführung:** Liegestützposition, Knie abwechselnd zügig zur Brust, Hüfte bleibt tief. Zählung: ein Knie = 1.

---

## E. Cardio und Finisher

### Burpees (Goliaz-Standard)
- **Muskeln:** Ganzkörper, Herz-Kreislauf · Brust, Schultern, Beine, Core
- **Ausführung:**
  1. Aus dem Stand in die Liegestützposition, Brust zum Boden (Push-Up).
  2. Hochdrücken, Füße nach vorn.
  3. Strecksprung: Körper ganz gestreckt, Hände hinter dem Kopf verschränkt, Füße verlassen kurz den Boden. Kein hoher Sprung nötig.
- **Für dich ausgeschlossen:** Burpee-Squat-Jumps oder Tuck-Jumps (Knie zur Brust ziehen und landen). Der gestreckte Sprung ist knieverträglich.
- **Zählung im Test:** Nur vollständige Wiederholungen mit Push-Up und Sprung.

### Seilspringen
- **Muskeln:** Waden, Herz-Kreislauf, Schultern
- **Ausführung:** Kleine, flache Sprünge auf dem Vorfuß, Knie weich, Handgelenke drehen das Seil. Im Warm-up locker, in Intervallen zügig.
- **Knie:** Bei Schmerz auf Marschieren mit Armzug wechseln.

### Laufen Zone 2
- **Laufband (CardioStrong TX90, seit Dezember 2026):** 5 min gehen mit 5,5–6 km/h, dann locker traben; Start im Dezember 2026 bei 6,5–7 km/h. Sicherheitsclip anstecken, nicht an den Griffen festhalten, Ventilator oder offenes Fenster. Ohne Laufband: draußen oder Seil 45 s / 15 s.
- **Steuerung:** Sprechtest (ganze Sätze ohne Luftholen) und Puls unter 140 (Polar-Armgurt, gekoppelt mit der Garmin-Uhr); darüber 0,5 km/h langsamer. Strenge Zone 2 (116–128) ginge derzeit nur im Gehen mit Steigung. Gegenprobe für den Armgurt: direkt nach dem Stopp 15 s am Hals zählen (× 4).
- **Garmin:** Tempo und Distanz auf dem Band sind geschätzt; nach dem Lauf „Kalibrieren und speichern“ und die Distanz vom Laufband eintragen.
- **Knie:** Melden sie sich, zügig gehen statt laufen (6 km/h, wenn möglich mit Steigung).
- **Walk-Run (Woche 1–2):** 3 min laufen, 1 min gehen. Ab Woche 3 durchgehend.
- **Technik:** Kurze Schritte, hohe Frequenz (ca. 170–180 Schritte pro Minute), Fuß unter dem Körper aufsetzen, nicht weit vorn. Das schont die Knie.

### Laufintervalle (ab Block 2/3)
- **Ausführung:** Nach 10 min Aufwärmen. Zügig, aber nicht Sprint. Pausen gehend oder trabend.
- **Indoor-Alternative:** Seil- oder Burpee-Intervalle mit gleicher Arbeits- und Pausenzeit.

### Sprints (ab Block 3)
- **Ausführung:** Flache, ebene Strecke, 10–20 s bei 85–95 % der Höchstgeschwindigkeit, 2–3 min Gehpause. Erst nach gründlichem Aufwärmen mit Steigerungsläufen.
- **Knie:** Nie kalt, nie bergab, nicht auf hartem Beton wenn vermeidbar.

### Accumulator (Goliaz, VO2max) – Ausdauer-Benchmark statt Bleep-Test (seit 15.11.2026)
- **Muskeln:** Herz-Kreislauf
- **Aufbau:** Goliaz-App, Audio „Accumulator“. Matte, Pulsgurt, Handy in Hörweite.
- **Ausführung:** Ein „GO“, ein Burpee (Goliaz-Standard), dann bis zum nächsten „GO“ warten. Der Abstand sinkt von 10 s auf 2 s (rund 120 Burpees in 8:14 min). Broken, wenn die Brust vor dem nächsten „GO“ nicht am Boden ist. Die letzte gehörte Zahl (16–65) ist der geschätzte VO2max-Wert.
- **In der App:** Test-Schritt im Plan oder Freies Training → „Als Max-Test speichern“, Feld „VO2max (letzte Zahl)“. Benchmarks `accumulatorVo2` und `accumulatorBurpees` (aus der Tabelle abgeleitet), dazu ein Burpee-Satz für „Wiederholungen gesamt“. Tabelle Zahl → Burpees in `Block3-Wochen9-13.md` Abschnitt 4.
- **Vergleichswert:** Bleep 44 am 11.08.2026 entspricht 75 Burpees nach etwa 6:30 min.
- **Knie:** Normale Goliaz-Burpees, weich landen; bei unruhigen Knien verschieben.

### Bleep-Test (Goliaz, VO2max) – bis Woche 8 Ausdauer-Benchmark, seit 15.11.2026 durch den Accumulator ersetzt
- **Muskeln:** Herz-Kreislauf
- **Aufbau:** Goliaz-App, Audio „Bleep“. Zwei Marker im Abstand von genau 20 m (Maßband, nicht GPS), Pulsgurt.
- **Ausführung:** Nach gründlichem Warm-up an Marker A starten. Auf „GO“ zum anderen Marker laufen, dort bis zum nächsten „GO“ warten; die Zeitfenster werden immer kürzer. Wer einen Marker vor dem „GO“ nicht erreicht, ist „broken“; den nächsten rechtzeitig erreichen rettet, sonst sofort stoppen. Die letzte gehörte Zahl ist der VO2max-Wert.
- **In der App:** Freies Training → „Bleep-Test (Goliaz, VO2max)“ → „Als Max-Test speichern“, Feld „VO2max-Stufe“. Benchmark `bleepVo2`, erscheint in der Analyse.
- **Vergleichswert:** 44 am 11.08.2026 (8:41 min, Ø 142, max. 162).
- **Knie:** Viele Wenden. Nur an Tagen mit ruhigen Knien (Kurz-Check Knie ≤ 2), Wenden mit kurzen Schritten abbremsen.

### Kettlebell-Swing (ab Block 2)
- **Muskeln:** primär Gesäß, hintere Oberschenkel · sekundär unterer Rücken, Schultern, Herz-Kreislauf
- **Ausführung:** Hüftbeuge wie beim Pull-Through, Kettlebell zwischen den Beinen zurückschwingen, Hüfte explosiv nach vorn, Arme schwingen bis Brusthöhe. Der Schwung kommt aus der Hüfte, nicht aus den Armen. Knie nur leicht gebeugt.

### Plyo-Push-Ups (ab Block 2)
- **Muskeln:** Brust, Trizeps, Schultern (explosiv)
- **Ausführung:** Push-Up mit so viel Kraft, dass die Hände kurz vom Boden abheben. Weich landen, Ellbogen fangen ab.

### Explosives Kabeldrücken / Rudern (ab Block 2)
- **Einstellung:** wie Bankdrücken (Nr. 32) bzw. Rudern stehend, Last etwa 40–50 % des 10RM
- **Ausführung:** Konzentrisch so schnell wie möglich, exzentrisch kontrolliert 2 s. 3–5 Wiederholungen pro Satz, lange Pausen. Die Bio Force ist dafür ideal, weil kein Gewicht nachschwingt.

---

## F. Muskelgruppen-Schlüssel für die App

Für die Volumenauswertung zählt jede Übung 1 Satz für jede primäre und 0,5 Sätze für jede sekundäre Muskelgruppe.

| Schlüssel | Muskelgruppe |
|---|---|
| brust_oben | Obere Brust |
| brust | Brust (mittlerer und unterer Anteil) |
| schulter_vorn | Vordere Schulter |
| schulter_seit | Seitliche Schulter |
| schulter_hinten | Hintere Schulter |
| trizeps | Trizeps |
| bizeps | Bizeps und Brachialis |
| unterarme | Unterarme |
| lat | Latissimus |
| ruecken_oben | Oberer Rücken (Trapez, Rhomboiden) |
| ruecken_unten | Unterer Rücken |
| bauch | Gerade und tiefe Bauchmuskeln |
| bauch_schraeg | Schräge Bauchmuskeln |
| quadrizeps | Quadrizeps |
| hamstrings | Hintere Oberschenkel |
| gesaess | Gesäß |
| huefte | Hüfte seitlich (Abduktoren), Hüftbeuger, Adduktoren |
| waden | Waden |
| cardio | Herz-Kreislauf |

---

## G. Mobility (ergänzt 23.09.2026)

Mobilisation für Warm-ups, statisches Dehnen für Cool-downs und die beiden 15-min-Routinen, dazu die vier Tests des Mobility-Checks. Konzept und Abläufe in `Mobility.md`; die vollständigen Ausführungen stehen in der App (`app/src/data/mobilityExercises.ts`). Alle ohne Gerät, außer Dead Hang (Klimmzuggestell) und tiefe Kniebeuge (Kettlebell als Gegengewicht). Rechte Schulter: nur schmerzfrei, keine Dehnung quer vor dem Körper.

**Dynamisch (Warm-up, Routinen):** Schulterkreisen · Cat-Cow · Open Book (BWS-Rotation in Seitlage) · Thread the Needle · Wall Slides (Wand-Engel) · Schulter-CARs · Hüft-CARs · Beinschwünge · Fußgelenke kreisen · Knie-zur-Wand-Mobilisation (Sprunggelenk, Ferse unten) · 90/90-Übergänge · 90/90 halten · tiefe Kniebeuge halten (Fersen am Boden, Kettlebell vor der Brust, Zielbild für Wall Balls) · Waden-Pedal.

**Statisch (Cool-down, Routinen), 30–60 s je Seite:** Couch Stretch (Hüftbeuger, Quadrizeps; Kissen unters Knie) · Hüftbeuger im Kniestand · Adduktoren-Rockback · Figure-4 in Rückenlage (kniefreundliche Taube) · hintere Oberschenkel in Rückenlage mit Handtuch · Quadrizeps im Stand · Wade an der Wand (gestreckt und gebeugt) · Brust im Türrahmen (ersetzt die Schulterdehnung über Kreuz) · Sleeper Stretch (hintere Kapsel, sanft) · Dead Hang (Zehen am Boden zum Dosieren) · Puppy Pose (Lat) · Trizeps über Kopf · Bizeps an der Wand · Unterarme (Gebetsdehnung) · Cobra.

**Mobility-Check (cm, Zollstock, barfuß, immer dieselbe Stelle):**
- **Knie-zur-Wand-Test** je Seite: Abstand große Zehe bis Wand, bei dem das Knie die Wand gerade noch berührt und die Ferse unten bleibt. Größer ist besser; unter 2 cm Änderung ist Messrauschen; Erwachsene etwa 9–12 cm. Fußleiste: Zehe an die Leiste, Versatz konstant.
- **Sit-and-Reach:** Langsitz, Fußsohlen an der Wand, Fingerspitzen über die Zehen hinaus (+) oder davor (−). Bester von drei Versuchen.
- **Überkopf-Reach in Rückenlage** je Seite: Arm gestreckt über den Kopf, unterer Rücken bleibt am Boden, Abstand Handgelenk bis Boden. Kleiner ist besser.
- **90/90-Test** je Seite: 90/90-Sitz aufrecht ohne Abstützen, Abstand hinteres Knie bis Boden (Innenrotation). Kleiner ist besser.
