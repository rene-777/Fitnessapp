import type { MuscleKey } from './muscles'
import { MOBILITY_EXERCISES } from './mobilityExercises'

export type Category = 'push' | 'pull' | 'beine' | 'core' | 'cardio' | 'warmup' | 'mobility'
export type LoadType = 'bioforce' | 'bodyweight' | 'extern' | 'none'
export type Unit = 'reps' | 'seconds' | 'meters'

export interface Exercise {
  id: string
  name: string
  category: Category
  primary: MuscleKey[]
  secondary: MuscleKey[]
  loadType: LoadType
  unit: Unit
  repsLabel?: string // Beschriftung des Zahlenfelds statt „Wiederholungen“ (z. B. Bleep-Test: VO2max-Stufe)
  bioforceNo?: number // Nummer in der Finnlo-Anleitung, liefert die Fotos
  noEndPhoto?: boolean // Foto einer verwandten Herstellerübung: nur Start und Rollen zeigen, das Endfoto wäre irreführend; bei genImage: nur ein Bild (Halteübung)
  genImage?: string // KI-generiertes Bild (GPT Image 2 über Kie.ai, Stil der Bio-Force-Fotos): public/img/gen/{genImage}_{start|end}.webp, erzeugt mit scripts/kie-gen.mjs
  smallStep?: boolean // kleine Übung: nur eine Raste (2,5 lb) steigern, und erst bei Wiederholungen über dem Ziel (siehe suggestLoad)
  seat?: 'on' | 'off' // Bio Force: Sitz angebracht oder entfernt; innerhalb eines Supersatzes nie mischen
  attachment?: string // Zubehör statt der Standard-Handgriffe (Yes4All-Set: Doppel-D-Griff, Trizepsseil, V-Stange, gerade Stange); beide Seile hängen über einen Karabiner in der einen Öse, der Skalenwert bleibt pro Seite
  variants?: string[] // Körpergewicht: Ausführungsvarianten von leicht nach schwer, die erste ist der Standard; wird je Satz gespeichert (SetLog.variant)
  equipment: string
  setup?: string
  steps: string[]
  tips?: string[]
  knee?: string
}

const bf = (no: number) => no

export const EXERCISES: Exercise[] = [
  // ---------- PUSH ----------
  {
    id: 'schraegdruecken', name: 'Kabel-Schrägdrücken', category: 'push',
    primary: ['brust_oben', 'schulter_vorn'], secondary: ['trizeps'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(34),
    equipment: 'Bio Force, Sitz auf der höchsten Position, Beinmodul angebracht, Handgriffe an der zweiten Position von außen, Seile über den Armen',
    setup: 'Sitz ganz nach oben stellen, Griffe an der zweiten Position von außen einhängen. Aufrecht sitzen, Rücken am Polster. Griffe auf Schulterhöhe, Ellbogen 90°, Handflächen nach unten-vorn. Die Seile laufen über den Oberarmen.',
    steps: [
      'Arme nach vorne und oben strecken, bis die Griffe auf Kopfhöhe sind.',
      'Oben 1 s anspannen.',
      'Langsam (2 s) zurück, bis die Ellbogen wieder auf Schulterhöhe und leicht hinter dem Körper sind (Dehnung der Brust).',
    ],
    tips: ['Nicht waagerecht nach vorn drücken, sonst arbeitet die mittlere statt der oberen Brust.', 'Handgelenke gerade, kein Hohlkreuz.', 'Ellbogen etwa 45° am Körper, nicht weit abspreizen (rechte Schulter, 11.11.2026).', 'Einstellung am Gerät ermittelt (Technik-Einheit 17.11.2026): Sitz höchste Position, Griffe zweite Position von außen.'],
  },
  {
    id: 'fliegende-oben', name: 'Incline Cable Fly', category: 'push',
    primary: ['brust_oben'], secondary: ['schulter_vorn'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(38),
    equipment: 'Bio Force, Sitz angebracht, Handgriffe, Karabiner auf Schulterhöhe, Seile über den Armen',
    setup: 'Sitzen, Griffe seitlich außen halten, Arme fast gestreckt (leichte Beugung bleibt), Handflächen nach vorn. Start ist die Dehnung: Arme weit außen und etwas tiefer als die Schulter.',
    steps: [
      'In der Dehnung 1 s halten.',
      'Arme in einem Bogen nach vorne und oben zusammenführen, bis sich die Griffe vor der Stirn fast berühren.',
      'Kurz anspannen, langsam zurück in die Dehnung.',
    ],
    tips: ['Ellbogenwinkel bleibt gleich, sonst wird es ein Drücken.', 'Die Dehnposition ist der wichtigste Teil. Lieber leichter.'],
  },
  {
    id: 'bankdruecken', name: 'Kabel-Bankdrücken', category: 'push',
    primary: ['brust', 'schulter_vorn'], secondary: ['trizeps'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(32),
    equipment: 'Bio Force, Sitz angebracht, Handgriffe, Karabiner auf Schulterhöhe, Seile unter den Armen',
    setup: 'Griffe auf Brusthöhe, Ellbogen 90°, Handflächen nach unten.',
    steps: ['Gerade nach vorn drücken, Ellbogen auf Schulterhöhe halten.', 'Kurz anspannen, langsam zurück.'],
    tips: ['Enger Griff (Daumen nach innen) betont den Trizeps.'],
  },
  {
    id: 'pushup', name: 'Push-Ups (Goliaz-Standard)', category: 'push',
    primary: ['brust', 'trizeps', 'schulter_vorn'], secondary: ['bauch'], loadType: 'bodyweight', unit: 'reps', genImage: 'pushup',
    variants: ['Standard', 'Defizit (Parallettes)', 'Füße auf der Box', 'Defizit + Füße erhöht', 'Tempo 3-1-1'],
    equipment: 'Boden',
    steps: [
      'Hände etwas breiter als schulterbreit, Körper von Kopf bis Ferse eine Linie.',
      'Absenken, bis die Brust den Boden berührt. Hände kurz vom Boden lösen.',
      'Hände aufsetzen und vollständig hochdrücken.',
    ],
    tips: ['Hüfte nicht durchhängen lassen.', 'Ellbogen etwa 45° zum Körper, nicht weit nach außen.'],
  },
  {
    id: 'pushup-defizit', name: 'Defizit-Push-Ups', category: 'push',
    primary: ['brust', 'trizeps'], secondary: ['schulter_vorn', 'bauch'], loadType: 'bodyweight', unit: 'reps', genImage: 'pushup_defizit',
    // Stufen von leicht nach schwer; der User kombiniert seit Woche 5 Box und Tempo, deshalb gibt es die Kombination als eigene Stufe.
    // Danach Zusatzlast (Rucksack oder Scheibe auf dem oberen Rücken) und zurück zu 8–12 Wiederholungen.
    variants: ['Standard', 'Füße auf der Box', 'Tempo 3-1-1', 'Füße auf der Box + Tempo 3-1-1', 'Füße auf der Box + Zusatzlast'],
    equipment: 'Parallettes (Holzgriffe auf Stahlfüßen)',
    setup: 'Hände auf den Parallettes, neutraler Griff (Handflächen zueinander), sodass die Brust tiefer als die Hände kommt.',
    steps: ['Wie Push-Ups, unten 1 s in der Dehnung halten.', 'Hochdrücken bis zur vollen Streckung.'],
    tips: ['Schultern unten nicht hochziehen.', 'Kein Abheben der Hände.'],
  },
  {
    id: 'dips', name: 'Dips', category: 'push',
    primary: ['brust', 'trizeps'], secondary: ['schulter_vorn'], loadType: 'bodyweight', unit: 'reps', genImage: 'dips',
    variants: ['Standard', 'Negative 3 s', 'Tempo 3-1-1', 'Pause unten 2 s'],
    equipment: 'Dip-Barren (zwei freistehende Bügel, Höhe 80–100 cm)',
    steps: [
      'Stütz auf dem Barren, Oberkörper leicht nach vorn (mehr Brust) oder aufrecht (mehr Trizeps).',
      'Absenken bis der Oberarm waagerecht ist, Ellbogen etwa 90°.',
      'Hochdrücken bis zur vollen Streckung.',
    ],
    tips: ['Nicht tiefer, wenn die Schulter zieht.', 'Schultern nicht hochziehen.'],
  },
  {
    id: 'schulterdruecken', name: 'Schulterdrücken am Kabel', category: 'push',
    primary: ['schulter_vorn', 'schulter_seit'], secondary: ['trizeps', 'ruecken_oben'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(60),
    equipment: 'Bio Force, Sitz angebracht, Handgriffe, Seile von den unteren Haken',
    setup: 'Griffe auf Schulterhöhe, Daumen nach innen, Ellbogen 90°.',
    steps: ['Arme in leichtem Bogen über den Kopf strecken, bis sich die Griffe fast berühren.', 'Langsam zurück, Ellbogen nicht unter Schulterhöhe.'],
    tips: ['Kein Hohlkreuz, Kopf nicht nach vorn schieben.'],
  },
  {
    id: 'seitheben', name: 'Seitheben am Kabel', category: 'push',
    primary: ['schulter_seit'], secondary: ['ruecken_oben'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(67), smallStep: true,
    equipment: 'Bio Force, Sitz entfernt, ein Handgriff, untere Haken',
    setup: 'Rücken zum Gerät, Griff seitlich am Körper, Daumen nach vorn. Für mehr Dehnung den Arm leicht hinter der Hüfte starten.',
    steps: ['Arm seitlich anheben bis auf Schulterhöhe, Ellbogen leicht gebeugt und fixiert.', 'Langsam (2–3 s) ablassen.'],
    tips: ['Kein Schwung aus den Beinen.', 'Leicht anfangen: 5–10 lb pro Seite.'],
  },
  {
    id: 'trizeps-ueberkopf', name: 'Trizeps über Kopf', category: 'push',
    primary: ['trizeps'], secondary: [], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(92),
    equipment: 'Bio Force, Sitz angebracht, Handgriffe, Seile von den unteren Haken hinter dir',
    setup: 'Griffe hinter dem Kopf halten, Ellbogen auf Kopfhöhe und nach vorn gerichtet.',
    steps: ['Unterarme nach oben strecken, bis die Arme fast gestreckt sind.', 'Langsam tief hinter den Kopf zurück (Dehnung).'],
    tips: ['Ellbogen nicht nach außen kippen.'],
  },
  {
    id: 'trizepsdruecken', name: 'Trizepsdrücken', category: 'push',
    primary: ['trizeps'], secondary: [], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(94), attachment: 'Trizepsseil',
    equipment: 'Bio Force, Sitz entfernt, Trizepsseil am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), stehend zum Gerät',
    setup: 'Seilenden im neutralen Griff fassen (Daumen oben), Ellbogen 90° am Körper.',
    steps: ['Ellbogen strecken und die Seilenden unten leicht auseinanderziehen, kurz halten.', 'Kontrolliert zurück, Oberarme bleiben am Körper.'],
    tips: ['Alternative: V-Stange (schont die Handgelenke, erlaubt etwas mehr Last).', 'Das Foto zeigt die Herstellervariante mit der Latstange (Nr. 94).', 'Skalenwert bleibt pro Seite: beide Seile ziehen am selben Zubehör.'],
  },
  {
    id: 'plyo-pushup', name: 'Plyo-Push-Ups', category: 'push',
    primary: ['brust', 'trizeps'], secondary: ['schulter_vorn'], loadType: 'bodyweight', unit: 'reps', genImage: 'plyo_pushup',
    equipment: 'Boden',
    steps: ['Push-Up mit so viel Kraft, dass die Hände kurz vom Boden abheben.', 'Weich landen, Ellbogen fangen ab.'],
  },
  {
    id: 'kabel-explosiv-druecken', name: 'Explosives Kabeldrücken', category: 'push',
    primary: ['brust', 'schulter_vorn'], secondary: ['trizeps'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(32),
    equipment: 'Bio Force wie Bankdrücken, Last ca. 40–50 % des 10RM',
    steps: ['So schnell wie möglich nach vorn drücken.', 'Exzentrisch kontrolliert 2 s zurück.', '3–5 Wiederholungen, lange Pausen.'],
  },

  // ---------- PULL ----------
  {
    id: 'pullup', name: 'Pull-Ups strikt', category: 'pull',
    primary: ['lat', 'bizeps'], secondary: ['ruecken_oben', 'unterarme', 'bauch'], loadType: 'bodyweight', unit: 'reps', genImage: 'pullup',
    variants: ['Standard', 'Negative 3 s', 'Enger Griff', 'Breiter Griff', 'L-Sit', 'Archer', 'Zusatzlast'],
    equipment: 'Klimmzuggestell (freistehend, Stange auf 192 cm)',
    steps: [
      'Obergriff etwas breiter als schulterbreit, aus dem vollen Hang.',
      'Schulterblätter nach unten ziehen, dann Ellbogen nach unten-hinten, bis das Kinn über der Stange ist.',
      'Kontrolliert (2 s) ablassen bis zum gestreckten Arm.',
    ],
    tips: ['Kein Schwung, keine halben Wiederholungen.', 'Zusatzlast erst ab 20 sauberen Wiederholungen.'],
  },
  {
    id: 'latzug', name: 'Latzug zur Brust', category: 'pull',
    primary: ['lat'], secondary: ['bizeps', 'ruecken_oben'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(42),
    equipment: 'Bio Force, Sitz angebracht, Latstange am oberen Haken, Gesicht zum Gerät',
    setup: 'Stange weit greifen, leicht zurücklehnen, Brust raus.',
    steps: ['Ellbogen nach unten-hinten ziehen, Stange zur oberen Brust.', 'Kurz anspannen.', 'Langsam zurück, bis die Arme gestreckt sind und die Schultern nach oben gehen (Dehnung).'],
    tips: ['Nicht in den Nacken ziehen.', 'Oberkörper nicht nach hinten werfen.', 'Grenze des Geräts: ohne Oberschenkelpolster hebt dich die Last ab etwa 45–50 lb je Seite vom Sitz. Dann nicht schwerer, sondern 3 s ablassen, Pause unten oder mehr Wiederholungen; der schwere vertikale Zug läuft über Pull-Ups mit Zusatzlast.'],
  },
  {
    id: 'latzug-eng', name: 'Latzug enger Griff', category: 'pull',
    primary: ['lat'], secondary: ['bizeps'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(47), attachment: 'Doppel-D-Griff',
    equipment: 'Bio Force, Sitz angebracht, Doppel-D-Griff am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), Handflächen zueinander',
    setup: 'Griff oben fassen, leicht zurücklehnen.',
    steps: ['Ellbogen nach unten ziehen, Hände zur Brust.', 'Langsam zurück in die volle Dehnung.'],
    tips: ['Mit dem Doppel-D-Griff liegt der enge Zug besser in der Hand als mit zwei einzelnen Handgriffen (Rückmeldung 17.11.2026). Das Foto zeigt die Herstellervariante mit zwei Handgriffen (Nr. 47).', 'Skalenwert bleibt pro Seite: beide Seile ziehen am selben Griff.', 'Grenze des Geräts: ohne Oberschenkelpolster hebt dich die Last ab etwa 50 lb je Seite vom Sitz. Dann Tempo, Pause unten oder mehr Wiederholungen statt mehr Last. Für schwere Sätze: Latzug einarmig.'],
  },
  {
    id: 'latzug-einarmig', name: 'Latzug einarmig', category: 'pull',
    primary: ['lat'], secondary: ['bizeps', 'ruecken_oben', 'bauch_schraeg'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(46),
    equipment: 'Bio Force, Sitz auf der untersten Stufe, ein Handgriff am Lat-Tower, Gesicht zum Gerät',
    setup: 'Sitz ganz nach unten stellen. Einen Griff oben fassen, die freie Hand hält sich an der Rückenlehne oder seitlich am Sitz fest und stabilisiert.',
    steps: ['Schulterblatt nach unten ziehen, dann den Ellbogen eng am Körper nach unten-hinten, Hand bis neben die Brust.', 'Kurz anspannen.', 'Langsam (2–3 s) zurück, bis der Arm gestreckt ist und die Schulter nach oben geht (Dehnung). Erst alle Wiederholungen einer Seite, dann die andere.'],
    tips: ['Löst den Latzug zur Brust ab (17.11.2026): Es zieht nur ein Seil, also halb so viel Zug nach oben. Damit bleibst du auch bei Lasten sitzen, bei denen dich der beidarmige Latzug (ab etwa 45–50 lb je Seite) vom Sitz hebt.', 'Skalenwert = Last für den arbeitenden Arm, wie beim beidarmigen Latzug je Seite. Start also mit deiner letzten Latzug-Last, dann steigern.', 'Oberkörper nicht zur Seite kippen oder verdrehen; mit der schwächeren Seite beginnen und die stärkere nur gleich viele Wiederholungen machen lassen.'],
  },
  {
    id: 'rudern-stehend', name: 'Rudern stehend', category: 'pull',
    primary: ['ruecken_oben', 'lat'], secondary: ['schulter_hinten', 'bizeps'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(53),
    equipment: 'Bio Force, Sitz angebracht (als Anlehnpolster), Handgriffe an den unteren Haken, stehend vor dem Sitz',
    setup: 'Vor dem Gerät stehen, leicht in die Knie, Kniescheiben ans Sitzpolster lehnen. Griffe mit Daumen nach oben, Arme gestreckt.',
    steps: ['Ellbogen eng am Körper nach hinten ziehen, Hände zum Bauch, Schulterblätter zusammen.', 'Kurz halten.', 'Langsam nach vorn zurück, Schulterblätter am Ende auseinander lassen.'],
    tips: ['Oberkörper nicht nach hinten werfen.', 'Alternative sitzend: auf dem Sitz mit dem Gesicht zum Gerät.', 'Variante für schwere Sätze: Doppel-D-Griff (beide Seile über einen Karabiner in die Öse), enger neutraler Griff zum Bauch.'],
  },
  {
    id: 'rudern-einarmig', name: 'Einarmiges Rudern', category: 'pull',
    primary: ['lat', 'ruecken_oben'], secondary: ['bizeps', 'schulter_hinten'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(54),
    equipment: 'Bio Force, wie Rudern stehend, ein Griff',
    setup: 'Schrittstellung, freie Hand am Gerät abstützen.',
    steps: ['Arm weit nach vorn strecken lassen (Dehnung).', 'Ellbogen zur Hüfte ziehen, kurz halten.', 'Langsam zurück. Beide Seiten.'],
  },
  {
    id: 'australian-pullup', name: 'Australian Pull-Ups', category: 'pull',
    primary: ['ruecken_oben', 'lat'], secondary: ['bizeps', 'schulter_hinten', 'bauch'], loadType: 'bodyweight', unit: 'reps', genImage: 'australian_pullup',
    variants: ['Standard', 'Füße auf der Box', 'Pause oben 2 s', 'Tempo 3-1-1'],
    equipment: 'Dip-Barren, unter den Bügeln hängend (neutraler Griff)',
    steps: ['Unter der Stange hängen, Fersen am Boden, Körper gerade.', 'Brust zur Stange ziehen, Schulterblätter zusammen.', 'Langsam ablassen bis zum gestreckten Arm.'],
    tips: ['Schwerer: Füße erhöht. Leichter: Knie beugen.', 'Ersatz: Rudern stehend mit Griffen.'],
  },
  {
    id: 'face-pull', name: 'Face Pulls', category: 'pull',
    primary: ['schulter_hinten', 'ruecken_oben'], secondary: [], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(68), smallStep: true, attachment: 'Trizepsseil',
    equipment: 'Bio Force, Sitz entfernt, Trizepsseil an den Seilen von den Karabinern auf Schulterhöhe oder oben (ein Karabiner in der Öse, beide Seile darin eingehängt), stehend zum Gerät. Im Supersatz mit Reverse Flys bei den zwei Handgriffen bleiben (kein Umstecken).',
    setup: 'Seilenden mit den Daumen nach hinten fassen, Arme gestreckt, Schritt zurück bis Spannung da ist.',
    steps: ['Seil zum Gesicht ziehen und dabei auseinanderziehen, Ellbogen hoch und weit nach außen. Am Ende zeigen die Fäuste neben die Ohren.', 'Langsam zurück.'],
    tips: ['Zu schwer wird es ein Rudern. 15 saubere Wiederholungen sind das Ziel.', 'Foto zeigt die Herstellervariante Nr. 68 „Delta-Rudern“ (Zug von unten): Ellbogen nach hinten-oben, nicht über Schulterhöhe.'],
  },
  {
    id: 'reverse-fly', name: 'Reverse Flys am Kabel', category: 'pull',
    primary: ['schulter_hinten'], secondary: ['ruecken_oben'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(70), smallStep: true,
    equipment: 'Bio Force, Sitz entfernt, Handgriffe an den Karabinern auf Schulterhöhe, Seile über Kreuz, stehend zum Gerät',
    setup: 'Linke Hand hält das rechte Seil und umgekehrt. Griffe vor dem Körper auf Hüft- bis Brusthöhe, Arme fast gestreckt.',
    steps: ['Arme nach außen-hinten öffnen, bis die Ellbogen auf Schulterhöhe sind.', 'Kurz halten, langsam zurück.'],
    tips: ['Ellbogen nicht stark beugen, Oberkörper nicht pendeln.'],
  },
  {
    id: 'bizeps-curl', name: 'Bizeps-Curls am Kabel', category: 'pull',
    primary: ['bizeps'], secondary: ['unterarme'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(81),
    equipment: 'Bio Force, Sitz entfernt, Handgriffe, untere Haken, Rücken zum Gerät',
    setup: 'Untergriff, Ellbogen am Körper fixiert.',
    steps: ['Arme beugen, kurz anspannen.', 'Langsam strecken.'],
    tips: ['Ellbogen nicht nach vorn schwingen.', 'Variante: drehbare gerade Stange (beide Seile über einen Karabiner in die Öse, Gesicht zum Gerät).'],
  },
  {
    id: 'hammer-curl', name: 'Hammer-Curls', category: 'pull',
    primary: ['bizeps'], secondary: ['unterarme'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(83),
    equipment: 'Bio Force, Sitz entfernt, Handgriffe an den unteren Haken, Rücken zum Gerät, neutraler Griff (Nr. 83)',
    steps: ['Daumen zeigen nach oben (neutraler Griff).', 'Arme beugen, kurz anspannen, langsam strecken.'],
    tips: ['Als eigener Block auch mit dem Trizepsseil möglich (beide Seile über einen Karabiner in die Öse, Gesicht zum Gerät). Im Supersatz mit Bizeps-Curls bei den Handgriffen bleiben, sonst muss in jeder Runde umgesteckt werden.'],
  },
  {
    id: 'shrugs', name: 'Shrugs', category: 'pull',
    primary: ['ruecken_oben'], secondary: [], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(62),
    equipment: 'Bio Force, Sitz entfernt, Latstange an den unteren Haken, stehend',
    steps: ['Stange vor den Oberschenkeln, Arme gestreckt.', 'Schultern gerade nach oben ziehen, 1 s halten, ablassen.'],
    tips: ['Nicht kreisen.'],
  },

  // ---------- BEINE ----------
  {
    id: 'kabel-kniebeuge', name: 'Kabel-Kniebeuge', category: 'beine',
    primary: ['quadrizeps', 'gesaess'], secondary: ['hamstrings', 'waden', 'ruecken_unten'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(1),
    equipment: 'Bio Force, Sitz entfernt, Handgriffe über je zwei Karabiner (Seilverlängerung) an den unteren Haken, stehend mit Gesicht zum Gerät',
    setup: 'Je Seite zwei Karabiner zwischen Haken und Griff einhängen. Füße schulterbreit, Griffe aus der tiefen Hocke aufnehmen und auf Schulterhöhe halten.',
    steps: ['Langsam (3 s) in die Knie bis die Oberschenkel etwa parallel zum Boden sind, oder so tief wie knieschmerzfrei.', '1 s halten.', 'Kontrolliert hochdrücken, Oberkörper aufrecht.'],
    tips: ['Ohne Verlängerung reicht das Seil in der Hocke nicht bis Schulterhöhe, die Griffe müssten mit Last aus den Armen hochgezogen werden (Ellbogen). Zwei Karabiner je Seite reichen (Test 13.10.2026), ein dritter macht das Aufnehmen bequemer.', 'Ausweichvariante: Griffe seitlich neben dem Körper mit langen Armen. Die Schulterhaltung ist die bevorzugte Form.', 'Aufnehmen und Ablassen nur in der tiefen Hocke, wenn der Block aufliegt und das Seil locker ist; nie im Stand mit den Armen hochziehen oder ablassen (Ellenbogen). Reicht das Seil nicht locker bis zur Schulter: einen Karabiner mehr.'],
    knee: 'Knie über den Zehen, nicht nach innen. Gewicht auf dem ganzen Fuß. Tiefe nur so weit, wie der Schmerz unter 3/10 bleibt.',
  },
  {
    id: 'rdl', name: 'Romanian Deadlift (Latstange)', category: 'beine',
    primary: ['hamstrings', 'gesaess'], secondary: ['ruecken_unten', 'ruecken_oben', 'unterarme'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(7),
    equipment: 'Bio Force, Sitz entfernt, Latstange an beiden unteren Haken, stehend mit Gesicht zum Gerät',
    setup: 'Stange im Obergriff vor den Oberschenkeln, aufrecht, Knie leicht gebeugt und so lassen.',
    steps: [
      'Hüfte nach hinten schieben, Oberkörper mit geradem Rücken nach vorn neigen. Stange dicht an den Beinen nach unten, bis die hinteren Oberschenkel deutlich ziehen.',
      'Hüfte nach vorn drücken und aufrichten, Gesäß anspannen. Oben nicht überstrecken.',
    ],
    tips: ['Runder Rücken und Stange vom Körper weg sind die Hauptfehler.', 'Foto zeigt Nr. 7 (klassisches Kreuzheben mit Kniebeugung). Wir beugen die Knie kaum.', 'Grenze des Geräts: ab etwa 100 lb je Seite hebt dich die Last auf der Standplatte an. Dann nicht schwerer, sondern einbeinig (Single-Leg RDL), 3 s ablassen, Pause unten oder 10–12 Wiederholungen.'],
  },
  {
    id: 'pull-through', name: 'Cable Pull-Through', category: 'beine',
    primary: ['gesaess', 'hamstrings'], secondary: ['ruecken_unten'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(6), attachment: 'Trizepsseil',
    equipment: 'Bio Force, Sitz entfernt, Trizepsseil an einem unteren Haken, Rücken zum Gerät, Seil zwischen den Beinen',
    setup: 'Seilenden mit beiden Händen zwischen den Beinen, Schritt nach vorn bis Spannung da ist.',
    steps: ['Hüfte nach hinten schieben, Oberkörper neigt sich, Arme bleiben gestreckt und gehen nach hinten zwischen die Beine.', 'Hüfte nach vorn drücken, aufrichten, Gesäß fest anspannen.'],
    tips: ['Nicht mit den Armen ziehen. Die Arme sind nur Haken.'],
  },
  {
    id: 'beinbeuger', name: 'Beinbeuger stehend', category: 'beine',
    primary: ['hamstrings'], secondary: ['waden', 'gesaess'], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(8),
    equipment: 'Bio Force, Sitz und Beinmodul angebracht, stehend mit Gesicht zum Gerät, kein Zubehör',
    setup: 'Ein Oberschenkel drückt von vorn gegen das obere Polster. Der Knöchel desselben Beins hakt hinter dem unteren Polster ein. Mit den Händen am Gerät festhalten.',
    steps: ['Ferse zum Gesäß ziehen (3 s), bis der Unterschenkel waagerecht ist. 1 s halten.', 'Langsam (3 s) strecken, nicht ganz durchstrecken.'],
    tips: ['Tempo 3-1-3, leichte Last, beide Seiten.'],
  },
  {
    id: 'beinstrecker', name: 'Beinstrecker', category: 'beine',
    primary: ['quadrizeps'], secondary: [], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(4),
    equipment: 'Bio Force, Sitz und Beinmodul angebracht, sitzend, Kniekehlen am Drehpunkt',
    setup: 'Aufrecht sitzen, am Sitz festhalten, Unterschenkel hinter dem unteren Polster.',
    steps: ['Beine langsam (3 s) strecken bis fast gerade. 1 s halten, Oberschenkel fest anspannen.', 'Langsam (3 s) ablassen.'],
    knee: 'Leichte Last, kein Schmerz über 3/10. Die langsame Ausführung ist der Sehnenreiz. Bei Schmerz unten nur die oberen zwei Drittel der Bewegung.',
  },
  {
    id: 'split-squat', name: 'Split Squat', category: 'beine',
    primary: ['quadrizeps', 'gesaess'], secondary: ['hamstrings', 'huefte'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(2),
    equipment: 'Bio Force, Sitz entfernt, Handgriffe an den unteren Haken, Griffe auf Schulterhöhe (Nr. 2). Ohne Last auch nur mit Körpergewicht oder Kettlebell vor der Brust.',
    setup: 'Großer Schritt nach vorn, hinterer Fuß auf dem Ballen, Griffe auf Schulterhöhe halten.',
    steps: ['Hinteres Knie langsam Richtung Boden, vorderes Knie bleibt über dem Fuß, Oberkörper aufrecht.', 'Über die vordere Ferse hochdrücken.'],
    knee: 'Kürzerer Schritt und weniger Tiefe entlasten das vordere Knie. Bei Schmerz Step-Up niedrig.',
    tips: ['Leicht starten: die Last der Schwingarme kommt zum Körpergewicht dazu.'],
  },
  {
    id: 'step-up', name: 'Step-Up', category: 'beine',
    primary: ['quadrizeps', 'gesaess'], secondary: ['waden'], loadType: 'extern', unit: 'reps', genImage: 'step_up',
    equipment: 'Plyo-Box 20 in (51 cm), Kettlebell 8 kg oder zwei Kurzhanteln (je 10 kg) seitlich',
    steps: ['Ganzer Fuß auf der Stufe, mit dem oberen Bein hochdrücken. Das untere Bein schiebt nicht mit.', 'Oben kurz stehen, langsam (3 s) absteigen.', 'Alle Wiederholungen einer Seite, dann wechseln.'],
  },
  {
    id: 'hueftabduktion', name: 'Hüftabduktion mit Fußschlaufe', category: 'beine',
    primary: ['huefte'], secondary: ['bauch_schraeg'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(16),
    equipment: 'Bio Force, Sitz entfernt, Fußschlaufe am unteren Haken, seitlich zum Gerät, Schlaufe am äußeren Fuß',
    setup: 'Mit dem Arm am Gerät abstützen, aufrecht stehen.',
    steps: ['Bein gestreckt seitlich vom Gerät wegziehen, Zehen nach vorn. 1 s halten.', 'Langsam zurück.'],
    tips: ['Kein Vor- und Zurückpendeln.', 'Hüftkräftigung ist der stärkste Hebel gegen Knieschmerz.'],
  },
  {
    id: 'hueftstrecken', name: 'Hüftstrecken / Kickback', category: 'beine',
    primary: ['gesaess'], secondary: ['hamstrings'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(12),
    equipment: 'Bio Force, Sitz entfernt, Fußschlaufe am unteren Haken, Gesicht zum Gerät, am Haltegriff abstützen',
    setup: 'Schlaufe um den Knöchel, Gesicht zum Gerät, mit beiden Händen abstützen. Das Seil läuft vorn am Standbein vorbei, nicht an den Waden entlang.',
    steps: ['Bein gestreckt nach hinten drücken, Gesäß anspannen, 1 s halten.', 'Zurück. Rücken gerade, kein Hohlkreuz.'],
    tips: ['Ersetzt seit Woche 2 den Cable Pull-Through (Kabel schrammte an den Waden). Je Seite eine Runde, dann Seite wechseln.'],
  },
  {
    id: 'wadenheben', name: 'Wadenheben', category: 'beine',
    primary: ['waden'], secondary: [], loadType: 'bioforce', unit: 'reps', bioforceNo: bf(9),
    equipment: 'Bio Force (untere Griffe, Zehen zum Gerät) oder Stufe',
    steps: ['Fersen so hoch wie möglich anheben, 1 s halten.', 'Ganz tief ablassen (Dehnung).'],
  },
  {
    id: 'wall-sit', name: 'Wall Sit', category: 'beine',
    primary: ['quadrizeps'], secondary: ['gesaess'], loadType: 'bodyweight', unit: 'seconds', genImage: 'wall_sit', noEndPhoto: true,
    equipment: 'Wand',
    steps: ['Rücken an der Wand, Füße einen Schritt vor.', 'Hinuntergleiten bis Knie 90° oder höher (weniger Beugung = leichter). Halten, atmen.'],
    tips: ['Isometrische Sehnenvorbereitung im Warm-up.'],
  },
  {
    id: 'kniebeuge-bw', name: 'Kniebeugen (Körpergewicht)', category: 'beine',
    primary: ['quadrizeps', 'gesaess'], secondary: ['hamstrings'], loadType: 'bodyweight', unit: 'reps', genImage: 'kniebeuge_bw',
    equipment: 'Boden',
    steps: ['Füße schulterbreit, Hüfte nach hinten und unten bis Oberschenkel parallel, Fersen am Boden.', 'Hochdrücken. Im Finisher zügig, aber kontrolliert.'],
  },
  {
    id: 'kb-swing', name: 'Kettlebell-Swing', category: 'beine',
    primary: ['gesaess', 'hamstrings'], secondary: ['ruecken_unten', 'schulter_vorn', 'cardio'], loadType: 'extern', unit: 'reps', genImage: 'kb_swing',
    equipment: 'Kettlebell 8 kg',
    steps: ['Hüftbeuge wie beim Pull-Through, Kettlebell zwischen den Beinen zurückschwingen.', 'Hüfte explosiv nach vorn, Arme schwingen bis Brusthöhe.'],
    tips: ['Der Schwung kommt aus der Hüfte, nicht aus den Armen. Knie nur leicht gebeugt.'],
  },

  // ---------- CORE ----------
  {
    id: 'cable-crunch', name: 'Cable Crunch', category: 'core',
    primary: ['bauch'], secondary: [], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(106), attachment: 'Trizepsseil',
    equipment: 'Bio Force, Sitz angebracht, Trizepsseil am Lat-Tower (ein Karabiner in der Öse, beide Seile darin eingehängt), nach vorn sitzend',
    setup: 'Seilenden links und rechts neben dem Kopf halten, Ellbogen nach vorn.',
    steps: ['Wirbelsäule einrollen, Brust Richtung Hüfte ziehen, 1 s halten.', 'Langsam aufrollen.'],
    tips: ['Nicht mit den Armen ziehen, Hüfte bleibt ruhig.'],
  },
  {
    id: 'pallof', name: 'Pallof Press', category: 'core',
    primary: ['bauch_schraeg'], secondary: ['bauch', 'schulter_vorn'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(108), noEndPhoto: true,
    equipment: 'Bio Force, Sitz entfernt, ein Griff am Karabiner auf Schulterhöhe, seitlich zum Gerät',
    setup: 'Griff mit beiden Händen vor der Brust, ein Schritt vom Gerät weg, Füße schulterbreit.',
    steps: ['Arme langsam nach vorn strecken. Das Kabel will dich zum Gerät drehen, du verhinderst es. 2–3 s halten.', 'Hände zurück zur Brust. Alle Wiederholungen, dann Seite wechseln.'],
    tips: ['Die Pallof Press steht nicht in der Herstelleranleitung. Das Foto zeigt Aufstellung und Zugpunkt der verwandten Übung Nr. 108 „Oberkörperdrehen stehend“. Anders als dort drehst du hier nicht: Oberkörper bleibt still, nur die Arme strecken nach vorn.'],
  },
  {
    id: 'woodchop', name: 'Oberkörperdrehen / Woodchop', category: 'core',
    primary: ['bauch_schraeg'], secondary: ['bauch', 'schulter_vorn'], loadType: 'bioforce', seat: 'off', unit: 'reps', bioforceNo: bf(108),
    equipment: 'Bio Force, Sitz entfernt, ein Griff am Karabiner auf Schulterhöhe, seitlich zum Gerät',
    steps: ['Griff mit beiden Händen, Arme gestreckt, Oberkörper vom Gerät wegdrehen.', 'Drehen, nicht ziehen. Beide Seiten.'],
  },
  {
    id: 'rueckenstrecker', name: 'Rückenstrecker sitzend', category: 'core',
    primary: ['ruecken_unten'], secondary: [], loadType: 'bioforce', seat: 'on', unit: 'reps', bioforceNo: bf(110),
    equipment: 'Bio Force, Sitz angebracht, Handgriffe am oberen Haken, Gesicht zum Gerät, Griffe an die Brust',
    steps: ['Aus leicht gebeugter Haltung die Wirbelsäule aufrichten und verlängern, Brustkorb heben, 1 s halten.', 'Zurück. Leichte Last.'],
  },
  {
    id: 'superman', name: 'Superman', category: 'core',
    primary: ['ruecken_unten', 'gesaess'], secondary: [], loadType: 'bodyweight', unit: 'reps', genImage: 'superman',
    equipment: 'Boden',
    steps: ['Bauchlage, Arme nach vorn. Brust und Beine gleichzeitig leicht anheben, 2 s halten.', 'Ablassen. Blick zum Boden.'],
  },
  {
    id: 'plank', name: 'Elbow Plank', category: 'core',
    primary: ['bauch'], secondary: ['schulter_vorn', 'gesaess'], loadType: 'bodyweight', unit: 'seconds', genImage: 'elbow_plank', noEndPhoto: true,
    equipment: 'Boden',
    steps: ['Unterarmstütz, Ellbogen unter den Schultern, Körper gerade.', 'Gesäß anspannen, Bauch fest, atmen.'],
  },
  {
    id: 'side-plank', name: 'Side Plank', category: 'core',
    primary: ['bauch_schraeg', 'huefte'], secondary: [], loadType: 'bodyweight', unit: 'seconds', genImage: 'side_plank', noEndPhoto: true,
    equipment: 'Boden',
    steps: ['Seitlicher Unterarmstütz, Hüfte hoch, Körper gerade.', 'Leichter: unteres Knie am Boden.'],
  },
  {
    id: 'hanging-knee-raise', name: 'Hanging Knee Raises', category: 'core',
    primary: ['bauch', 'huefte'], secondary: ['unterarme'], loadType: 'bodyweight', unit: 'reps', genImage: 'hanging_knee_raise',
    equipment: 'Klimmzuggestell (freistehend)',
    steps: ['Hang an der Stange, Knie langsam zur Brust ziehen, Becken leicht einrollen.', 'Langsam ablassen, kein Schwung.'],
  },
  {
    id: 'dead-bug', name: 'Dead Bug', category: 'core',
    primary: ['bauch'], secondary: [], loadType: 'bodyweight', unit: 'reps', genImage: 'dead_bug',
    equipment: 'Boden',
    steps: ['Rückenlage, Arme senkrecht, Knie 90° über der Hüfte. Unterer Rücken fest am Boden.', 'Gegenüberliegenden Arm und Bein langsam strecken, ohne dass der Rücken abhebt. Zurück, Seite wechseln.'],
  },
  {
    id: 'mountain-climber', name: 'Mountain Climbers', category: 'core',
    primary: ['bauch', 'huefte'], secondary: ['schulter_vorn', 'cardio'], loadType: 'bodyweight', unit: 'reps', genImage: 'mountain_climber',
    equipment: 'Boden',
    steps: ['Liegestützposition, Knie abwechselnd zügig zur Brust, Hüfte bleibt tief.', 'Zählung: ein Knie = 1.'],
  },

  // ---------- CARDIO ----------
  {
    id: 'burpee', name: 'Burpees (Goliaz-Standard)', category: 'cardio',
    primary: ['cardio'], secondary: ['brust', 'schulter_vorn', 'quadrizeps', 'bauch'], loadType: 'bodyweight', unit: 'reps', genImage: 'burpee',
    equipment: 'Boden',
    steps: [
      'Aus dem Stand in die Liegestützposition, Brust zum Boden (Push-Up).',
      'Hochdrücken, Füße nach vorn.',
      'Strecksprung: Körper ganz gestreckt, Hände hinter dem Kopf, Füße verlassen kurz den Boden.',
    ],
    knee: 'Keine Burpee-Squat-Jumps oder Tuck-Jumps. Der gestreckte Sprung ist knieverträglich.',
  },
  {
    id: 'seil', name: 'Seilspringen', category: 'cardio',
    primary: ['cardio', 'waden'], secondary: ['schulter_vorn'], loadType: 'none', unit: 'seconds',
    equipment: 'Springseil',
    steps: ['Kleine, flache Sprünge auf dem Vorfuß, Knie weich.', 'Handgelenke drehen das Seil.'],
    knee: 'Bei Schmerz auf Marschieren mit Armzug wechseln.',
  },
  {
    id: 'laufen-z2', name: 'Laufen Zone 2', category: 'cardio',
    primary: ['cardio'], secondary: ['waden', 'quadrizeps'], loadType: 'none', unit: 'meters',
    equipment: 'Laufband (CardioStrong TX90) oder draußen, Polar-Armgurt',
    steps: ['Laufband: 5 min gehen mit 5,5–6 km/h, dann locker traben; Start im Dezember 2026 bei 6,5–7 km/h.', 'Locker heißt: Du kannst in ganzen Sätzen sprechen und der Puls bleibt unter 140. Strenge Zone 2 (116–128) erreichst du derzeit nur im Gehen mit Steigung.', 'Kurze Schritte, hohe Frequenz (170–180 pro Minute), Fuß unter dem Körper aufsetzen.'],
    tips: ['Sicherheitsclip anstecken, in der Mitte des Bandes laufen, nicht an den Griffen festhalten.', 'Gegenprobe für den Armgurt: direkt nach dem Stopp 15 s am Hals zählen (× 4) und vergleichen.', 'Ventilator oder offenes Fenster: ohne Fahrtwind steigt der Puls drinnen bei gleichem Tempo spürbar höher.', 'Garmin schätzt Tempo und Distanz auf dem Band aus der Armbewegung (am 18.12. bis 13 km/h statt 8). Nach dem Lauf „Kalibrieren und speichern“ wählen und die Distanz vom Laufband eintragen.'],
    knee: 'Melden sich die Knie: zügig gehen statt laufen (6 km/h, wenn möglich mit Steigung).',
  },
  {
    id: 'walk-run', name: 'Walk-Run', category: 'cardio',
    primary: ['cardio'], secondary: ['waden', 'quadrizeps'], loadType: 'none', unit: 'meters',
    equipment: 'Draußen, Polar-Armgurt',
    steps: ['3 min locker laufen, 1 min gehen, im Wechsel.', 'Herzfrequenz beim Laufen 116–128.'],
    tips: ['Einstieg für Sehnen und Gelenke. Ab Woche 3 durchgehend laufen.'],
  },
  {
    id: 'laufintervall', name: 'Laufintervalle', category: 'cardio',
    primary: ['cardio'], secondary: ['quadrizeps', 'waden'], loadType: 'none', unit: 'seconds',
    equipment: 'Laufband oder draußen',
    steps: ['Nach 10 min Aufwärmen. Zügig, aber kein Sprint.', 'Pausen gehend oder trabend.'],
  },
  {
    id: 'sprint', name: 'Sprints', category: 'cardio',
    primary: ['cardio', 'hamstrings'], secondary: ['gesaess', 'quadrizeps'], loadType: 'none', unit: 'seconds',
    equipment: 'Flache, ebene Strecke',
    steps: ['10–20 s bei 85–95 % der Höchstgeschwindigkeit.', '2–3 min Gehpause. Erst nach Steigerungsläufen.'],
    knee: 'Nie kalt, nie bergab.',
  },
  {
    id: 'cooper', name: '12-Minuten-Lauf (Cooper-Test)', category: 'cardio',
    primary: ['cardio'], secondary: [], loadType: 'none', unit: 'meters',
    equipment: 'Draußen, Polar-Armgurt, Distanzmessung',
    steps: ['In 12 Minuten so weit wie möglich laufen.', 'Gleichmäßig starten, die letzten 3 Minuten steigern.', 'Distanz und Durchschnittsherzfrequenz notieren.'],
  },
  {
    id: 'bleep', name: 'Bleep-Test (Goliaz, VO2max)', category: 'cardio',
    primary: ['cardio'], secondary: [], loadType: 'none', unit: 'reps', repsLabel: 'VO2max-Stufe (letzte Zahl)',
    equipment: 'Goliaz-App (Audio „Bleep“), zwei Marker im Abstand von genau 20 m (mit Maßband messen), Pulsgurt',
    setup: 'Gut aufwärmen (mindestens 8 min, Warm-up Cardio). Start an Marker A.',
    steps: [
      'Auf „GO“ zum anderen Marker laufen und dort bis zum nächsten „GO“ warten. Die Zeitfenster werden immer kürzer.',
      'Broken: Marker vor dem „GO“ nicht erreicht. Den nächsten noch rechtzeitig erreichen rettet dich, sonst sofort stoppen.',
      'Die letzte Zahl, die du vor dem Verpassen gehört hast, ist der VO2max-Wert. Hier eintragen, dazu Max-Puls.',
    ],
    tips: ['Vergleichswert: 44 am 11.08.2026 (8:41 min, max. Puls 162).', 'Ersetzt den Cooper-Test als Ausdauer-Benchmark. Eintragen über „Freies Training“ mit „Als Max-Test speichern“.'],
    knee: 'Viele Wenden: nur an Tagen mit ruhigen Knien (Kurz-Check Knie ≤ 2). Wenden mit kurzen Schritten abbremsen, nicht aus dem Knie drehen.',
  },
  {
    id: 'accumulator', name: 'Accumulator (Goliaz, VO2max)', category: 'cardio',
    primary: ['cardio'], secondary: [], loadType: 'none', unit: 'reps', repsLabel: 'VO2max (letzte Zahl, 16–65)',
    equipment: 'Goliaz-App (Audio „Accumulator“), Matte, Pulsgurt',
    setup: 'Gut aufwärmen (mindestens 8 min, Warm-up Cardio). Handy in Hörweite, Lautstärke hoch.',
    steps: [
      'Ein „GO“, ein Burpee (Goliaz-Standard: Brust am Boden, Strecksprung). Danach bis zum nächsten „GO“ warten.',
      'Der Abstand der Kommandos sinkt von 10 s auf 2 s; der ganze Test dauert höchstens 8:14 min (rund 120 Burpees).',
      'Broken: Die Brust ist vor dem nächsten „GO“ nicht am Boden. Dann sofort stoppen.',
      'Die letzte Zahl, die du davor gehört hast, ist der geschätzte VO2max-Wert. Hier eintragen; die App rechnet die Burpees dazu aus.',
    ],
    tips: [
      'Ersetzt den Bleep-Test als Ausdauer-Benchmark (drinnen, ohne Laufstrecke). Vergleichswert Bleep: 44 am 11.08.2026.',
      'Orientierung: Zahl 30 = 40 Burpees (ca. 4:25 min), 40 = 65 (ca. 6:00), 44 = 75 (ca. 6:30), 50 = 88 (ca. 7:05), 60 = 109 (ca. 7:55).',
      'Ruhig beginnen: Die ersten vier Minuten sind nur 35 Burpees, entschieden wird der Test danach.',
    ],
    knee: 'Normale Goliaz-Burpees mit Strecksprung, weich landen. Bei unruhigen Knien (Kurz-Check über 2) verschieben.',
  },

  // ---------- WARM-UP ----------
  {
    id: 'scapula-pushup', name: 'Scapula-Push-Ups', category: 'warmup',
    primary: ['ruecken_oben'], secondary: [], loadType: 'bodyweight', unit: 'reps', genImage: 'scapula_pushup',
    equipment: 'Boden',
    steps: ['Liegestützposition mit gestreckten Armen. Nur die Schulterblätter zusammenziehen und wieder auseinanderdrücken.'],
  },
  {
    id: 'scapula-pullup', name: 'Scapula Pull-Ups', category: 'warmup',
    primary: ['lat', 'ruecken_oben'], secondary: [], loadType: 'bodyweight', unit: 'reps', genImage: 'scapula_pullup',
    equipment: 'Klimmzuggestell (freistehend)',
    steps: ['Im Hang mit gestreckten Armen nur die Schulterblätter nach unten ziehen, der Körper hebt sich wenige Zentimeter. Langsam zurück.'],
  },
]

// Mobility-Übungen (Mobilisation, Dehnen, Mobility-Check) liegen in mobilityExercises.ts und werden hier angehängt
EXERCISES.push(...MOBILITY_EXERCISES)

export const EXERCISE_MAP: Record<string, Exercise> = Object.fromEntries(EXERCISES.map((e) => [e.id, e]))
export const ex = (id: string): Exercise => {
  const e = EXERCISE_MAP[id]
  if (!e) throw new Error('Unbekannte Übung: ' + id)
  return e
}

export function exerciseImages(e: Exercise): { start?: string; end?: string; pulley?: string } {
  if (e.genImage) {
    const dir = `${import.meta.env.BASE_URL}img/gen`
    return { start: `${dir}/${e.genImage}_start.webp`, end: e.noEndPhoto ? undefined : `${dir}/${e.genImage}_end.webp` }
  }
  if (!e.bioforceNo) return {}
  const n = String(e.bioforceNo).padStart(3, '0')
  const dir = `${import.meta.env.BASE_URL}img/bioforce`
  return { start: `${dir}/bf${n}_start.webp`, end: e.noEndPhoto ? undefined : `${dir}/bf${n}_end.webp`, pulley: `${dir}/bf${n}_pulley.webp` }
}

export const CATEGORY_LABEL: Record<Category, string> = {
  push: 'Drücken (Brust, Schultern, Trizeps)',
  pull: 'Ziehen (Rücken, Bizeps)',
  beine: 'Beine und Hüfte',
  core: 'Core und unterer Rücken',
  cardio: 'Cardio und Finisher',
  warmup: 'Warm-up',
  mobility: 'Mobility (Mobilisation, Dehnen, Tests)',
}
