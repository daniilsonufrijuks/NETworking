window.NET = window.NET || { topics: [] };

/*
 * Latvian overlays for topics 1-6. Each entry mirrors the English topic: arrays line up by index,
 * holes (`[, , "x"]`) keep the English value, and answer indexes are never repeated here.
 */
Object.assign(NET.locale("lv").topics, {
  /* ------------------------------------------------------------------ 1 */
  osi: {
    title: "OSI un TCP/IP modeļi",
    tcpip: "Visi 4 slāņi",
    pdu: "Dati, segments, pakete, kadrs, biti",
    summary: "Slāņu modeļi, kas sadala tīkla saziņu mazākos, skaidri definētos uzdevumos.",
    anatomy: {
      what: "OSI (Open Systems Interconnection) ir 7 slāņu references modelis, kas klasificē katru tīkla saziņas daļu. TCP/IP (“interneta modelis”) ir 4 slāņi, un tas ir gan references modelis, gan reāla protokolu kopa.",
      why: "Datortīkli ir pārāk sarežģīti, lai tos saprastu kā vienu veselu. Slāņi katram protokolam dod skaidru ievadi/izvadi un saskarnes ar slāņiem virs un zem tā, tāpēc dažādi ražotāji var veidot savietojamus produktus.",
      how: "Katrs slānis apkalpo slāni virs sevis un izmanto zemāk esošā slāņa pakalpojumus. Sūtot dati iet lejup pa slāņiem (iekapsulēšana), saņemot – augšup (dekapsulācija).",
      where: "Tīklu projektēšana, dokumentācija un īpaši problēmu meklēšana (“vai tā ir 1. slāņa kabeļa problēma vai 3. slāņa adresācijas problēma?”)."
    },
    parts: [
      ["7 Lietojumu (Application)", "Attēlo datus lietotājam, piem., HTTP, DNS."],
      ["6 Prezentācijas (Presentation)", "Formatēšana, šifrēšana, saspiešana."],
      ["5 Sesijas (Session)", "Atver, pārvalda un slēdz sesijas."],
      ["4 Transporta (Transport)", "Sadala datus segmentos, TCP/UDP, porti."],
      ["3 Tīkla (Network)", "IP adresācija un maršrutēšana."],
      ["2 Kanāla (Data Link)", "Kadri, MAC adreses, komutatori."],
      ["1 Fiziskais (Physical)", "Biti kā signāli kabeļos/radioviļņos."]
    ],
    numbers: [
      [, "slāņi OSI modelī"],
      [, "slāņi TCP/IP modelī: tīkla piekļuves, interneta, transporta, lietojumu"],
      ["1980. g.", "TCP/IP modelis standartizēts (1980. gadu sākumā)"]
    ],
    traps: [
      "OSI 5., 6. un 7. slānis ir apvienoti VIENĀ TCP/IP lietojumu slānī.",
      "OSI 1. un 2. slānis ir apvienoti TCP/IP tīkla piekļuves slānī.",
      "IP (interneta slānis) NEPĀRBAUDA, vai pakete ir pienākusi, tas tikai pārsūta to pareizajā virzienā.",
      "OSI ir tikai references modelis; TCP/IP ir references modelis UN protokolu kopa.",
      "IPv6 nepastāvēja, kad TCP/IP tika izveidots: protokolu kopa nepārtraukti mainās."
    ],
    mnemonic: "No apakšas uz augšu (angļu mnemonika): Please Do Not Throw Sausage Pizza Away = Physical, Data Link, Network, Transport, Session, Presentation, Application.",
    tree: {
      n: "Tīkla modeļi",
      c: [
        {
          n: "OSI: 7 slāņi, references modelis",
          c: [
            { n: "Augšējie slāņi (5-7)", c: [{ n: "Lietojumu" }, { n: "Prezentācijas" }, { n: "Sesijas" }] },
            { n: "Transporta (4)" },
            { n: "Tīkla (3)" },
            { n: "Apakšējie slāņi (1-2)", c: [{ n: "Kanāla" }, { n: "Fiziskais" }] }
          ]
        },
        {
          n: "TCP/IP: 4 slāņi, protokolu + references modelis",
          c: [
            { n: "Lietojumu = OSI 5-7", d: "Attēlo datus lietotājam" },
            { n: "Transporta = OSI 4", d: "Saziņa starp ierīcēm dažādos tīklos" },
            { n: "Interneta = OSI 3", d: "Labākais ceļš (maršrutēšana), IP" },
            { n: "Tīkla piekļuves = OSI 1-2", d: "Vada fizisko aparatūru" }
          ]
        },
        {
          n: "Kāpēc slāņi?",
          c: [
            { n: "Vieglāk izstrādāt jaunus protokolus" },
            { n: "Izmaiņas vienā slānī nesabojā citus" },
            { n: "Dažādu ražotāju savietojamība / konkurence" },
            { n: "Kopīga valoda tīkla funkcijām" }
          ]
        }
      ]
    },
    terms: [
      [, , "Apraksta, ko dara katrs slānis, nebūdams konkrēts protokols."],
      [, , "Satur reālu protokolu kopu (kā TCP/IP)."],
      [, , "TCP/IP slānis, kas vada aparatūru; = OSI 1+2."],
      [, , "TCP/IP slānis, kas izvēlas labāko ceļu; galvenais protokols ir IP."],
      [, , "Labākā ceļa izvēle paketei."]
    ],
    questions: [
      { q: "Sakārto OSI slāņus no 1. (apakšējā) līdz 7. (augšējam).", o: ["Fiziskais", "Kanāla", "Tīkla", "Transporta", "Sesijas", "Prezentācijas", "Lietojumu"], x: "Angļu mnemonika: Please Do Not Throw Sausage Pizza Away." },
      { q: "Savieno OSI slāņa angļu nosaukumu ar latvisko." },
      { q: "Cik slāņu ir TCP/IP modelim?", x: "Tīkla piekļuves, interneta, transporta, lietojumu." },
      { q: "Kuram TCP/IP slānim pieder katrs OSI slānis?", b: ["Lietojumu", "Transporta", "Interneta", "Tīkla piekļuves"], i: [["Sesijas"], ["Prezentācijas"], ["Lietojumu"], ["Transporta"], ["Tīkla"], ["Kanāla"], ["Fiziskais"]], x: "OSI 5-7 apvienojas lietojumu slānī; OSI 1-2 apvienojas tīkla piekļuves slānī." },
      { q: "Kura TCP/IP slāņa galvenais uzdevums ir labākā ceļa izvēle (maršrutēšana)?", o: ["Interneta", "Transporta", "Tīkla piekļuves", "Lietojumu"], x: "Interneta slānis maršrutē paketes; tā galvenais protokols ir IP." },
      { q: "IP pārbauda, vai katra pakete tiešām ir sasniegusi adresātu.", x: "IP tikai pārsūta paketes pareizajā virzienā. Uzticamība ir TCP uzdevums." },
      { q: "TCP/IP ir gan protokolu modelis, gan references modelis.", x: "Tas satur reālu protokolu kopu un, tāpat kā OSI, var aprakstīt slāņus." },
      { q: "Kas NAV slāņu modeļa priekšrocība?", o: ["Tas garantē, ka dati nekad netiek pazaudēti", "Dažādu ražotāju produkti var strādāt kopā", "Izmaiņas vienā slānī negaidīti neietekmē citus slāņus", "Tas dod kopīgu valodu tīkla funkciju aprakstam"], x: "Slāņošana ir par struktūru un savietojamību, nevis piegādes garantiju." },
      { q: "Savieno katru TCP/IP slāni ar tā lomu.", p: [["Tīkla piekļuves", "Vada fiziskās ierīces, kas veido tīklu"], ["Interneta", "Nosaka labāko maršrutu caur tīklu"], ["Transporta", "Nodrošina saziņu starp ierīcēm un tīkliem"], ["Lietojumu", "Attēlo datus lietotājam"]] },
      { q: "Ko nozīmē saīsinājums OSI (angliski)?", a: ["Atvērto sistēmu starpsavienojums"], x: "OSI = Open Systems Interconnection (atvērto sistēmu starpsavienojums)." },
      { q: "Kura numura OSI slānis ir transporta slānis?" },
      { q: "Kurš protokols NEPASTĀVĒJA, kad TCP/IP kopa tika izveidota?", x: "Kopa nepārtraukti attīstās: IPv6 tika pievienots vēlāk." },
      { q: "Kuri divi OSI slāņi veido TCP/IP tīkla piekļuves slāni?", o: ["Fiziskais + kanāla", "Kanāla + tīkla", "Tīkla + transporta", "Sesijas + prezentācijas"] },
      { q: "Kad tika standartizēts pašreizējais TCP/IP modelis?", o: ["1980. gadu sākumā", "1990. gadu sākumā", "1960. gadu beigās", "2000. gados"] }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  "twisted-pair": {
    title: "Vītā pāra kabeļi",
    tcpip: "Tīkla piekļuves",
    pdu: "Biti (elektriskie impulsi)",
    summary: "Vara kabeļi ar savītiem vadu pāriem: mūsdienās visbiežāk lietotais tīkla kabelis.",
    anatomy: {
      what: "Vara kabeļa veids, kurā vadu pāri ir savīti kopā. Divi apakštipi: UTP (Unshielded Twisted Pair, neekranēts, populārākais) un STP (Shielded Twisted Pair, ekranēts).",
      why: "Varš ir lēts, viegli ierīkojams, un tam ir zema pretestība elektriskajai strāvai.",
      how: "Dati tiek sūtīti kā elektriski impulsi; detektors otrā galā tos pārvērš atpakaļ datos. Signāls ar attālumu vājinās, tāpēc kabeļi nedrīkst būt garāki par pieļaujamo. Signāla vada savīšana ar pretējās ķēdes vadu dzēš šķērsrunu.",
      where: "Galiekārtu (datoru, printeru, piekļuves punktu) savienošana ar komutatoriem un maršrutētājiem LAN tīklā, ar RJ-45 savienotājiem."
    },
    parts: [
      [, "Bez ekrāna. Paļaujas tikai uz dzēšanas efektu. Lēts, visizplatītākais."],
      [, "Metāla ekrāns: labāk aizsargā pret traucējumiem, bet dārgāks un grūtāk ierīkojams. Izmanto īpašu ekranētu savienotāju."],
      [, "Savienotājs UTP kabeļa galā."],
      ["Kategorijas (Cat 1-8)", "Augstāka kategorija = ātrāka datu pārraide."],
      [, "Elektromagnētiskie traucējumi no ārējiem avotiem."],
      ["Šķērsruna (crosstalk)", "Troksnis, ko rada signāli blakus esošajos vados."]
    ],
    numbers: [
      [, "vītā pāra kategorijas (augstāka = ātrāka)"],
      [, "apakštipi: UTP un STP"],
      [, "galvenie traucējumu avoti: EMI un šķērsruna"]
    ],
    traps: [
      "Nepareizi zemēts STP ekrāns darbojas kā ANTENA un uztver nevēlamus signālus.",
      "UTP nav nekāda ekrāna; pret troksni tas cīnās tikai ar savīšanu (dzēšanu).",
      "Pret EMI: ekranēšana + pareiza zemēšana. Pret šķērsrunu: pāru savīšana.",
      "Vara signāli ar attālumu vājinās, tāpēc nekad nepārsniedz pieļaujamo garumu."
    ],
    tree: {
      n: "Vītais pāris (varš)",
      c: [
        { n: "Veidi", c: [{ d: "neekranēts, RJ-45, populārākais" }, { d: "ekranēts, dārgāks, jāzemē" }] },
        { n: "Signāls", c: [{ n: "Elektriskie impulsi" }, { n: "Vājinās ar attālumu" }] },
        { n: "Traucējumi", c: [{ d: "risinājums: ekranēšana + zemēšana" }, { n: "Šķērsruna", d: "risinājums: pāru savīšana (dzēšana)" }] },
        { n: "Trokšņa mazināšana", c: [{ n: "Ievelkot kabeļus, izvairies no EMI avotiem" }, { n: "Izvēlies videi piemērotu kabeļa veidu" }] },
        { n: "Kategorijas 1-8", d: "augstāka kategorija = lielāks ātrums" },
        { n: "OSI 1. slānis (fiziskais)" }
      ]
    },
    terms: [
      [, , "Visizplatītākais tīkla datu nesējs; izmanto tikai dzēšanas efektu."],
      [, , "Ar metāla ekrānu pret traucējumiem."],
      [, , "Ārēji signāli, kas traucē datu signālus vara vados."],
      [, , "Troksnis no blakus vadu signālu magnētiskajiem laukiem."],
      [, , "Pārī savīti vadi rada pretējus magnētiskos laukus, kas viens otru dzēš."],
      [, , "Ekrāna savienošana ar zemi, lai tas novadītu traucējumus."]
    ],
    questions: [
      { q: "Kurš mūsdienās ir visizplatītākais tīkla datu nesējs?", o: ["UTP kabelis", "STP kabelis", "Vienmodas optiskā šķiedra", "Koaksiālais kabelis"] },
      { q: "Savieno terminu ar tā nozīmi.", p: [["EMI", "Ārēji signāli, kas traucē datu signālus vara vados"], ["Šķērsruna", "Troksnis, ko rada signāli blakus vados"], ["Dzēšana", "Pārī savīti vadi rada pretējus magnētiskos laukus"], ["Ekranēšana", "Metāla apvalks, kas aizsargā pret EMI"]] },
      { q: "UTP kabeļus aizsargā metāla ekrāns.", x: "U nozīmē Unshielded (neekranēts): tas paļaujas tikai uz dzēšanas efektu." },
      { q: "Kurš savienotājs ir UTP kabeļa galā?", x: "LC, SC un ST ir optiskie savienotāji." },
      { q: "Kas var notikt, ja STP kabelis ir nepareizi zemēts?", o: ["Ekrāns darbojas kā antena un uztver nevēlamus signālus", "Kabelis kļūst ātrāks", "Tas pārvēršas par UTP", "Nekas, zemēšana nav obligāta"] },
      { q: "UTP vai STP?", i: [["Lētāks"], ["Populārākais"], ["Paļaujas tikai uz dzēšanu"], ["Labāka aizsardzība pret troksni"], ["Grūtāk ierīkojams"], ["Īpašs ekranēts savienotājs"]] },
      { q: "Kāpēc tīkla kabeļiem izmanto varu?", o: ["Lēts, viegli ierīkojams, zema pretestība", "Neuzņēmīgs pret EMI", "Pārvada gaismu bez zudumiem", "Darbojas simtiem km"], x: "Neuzņēmība pret EMI un lieli attālumi ir optikas priekšrocības." },
      { q: "Augstāka vītā pāra kategorija ļauj ātrāku datu pārraidi.", x: "Kategorijas ir no 1 līdz 8." },
      { q: "Vītā pāra kategorijas ir numurētas no 1 līdz..." },
      { q: "Kuram OSI slānim pieder kabeļi?", o: ["1. slānis, fiziskais", "2. slānis, kanāla", "3. slānis, tīkla", "4. slānis, transporta"] },
      { q: "Vara kabeļos dati ceļo kā...", o: ["Elektriskie impulsi", "Gaismas impulsi", "Radioviļņi", "Skaņas viļņi"] },
      { q: "Kāpēc vara kabeļi nedrīkst pārsniegt pieļaujamo garumu?", o: ["Jo tālāk signāls ceļo, jo vājāks tas kļūst", "Garos posmos varš kūst", "Komutatori bloķē garus kabeļus", "Tas izraisa IP konfliktus"] },
      { q: "Ko nozīmē saīsinājums UTP (angliski)?", a: ["Neekranēts vītais pāris"], x: "UTP = Unshielded Twisted Pair (neekranēts vītais pāris)." },
      { q: "Kā vītā pāra kabeļi cīnās pret šķērsrunu?", o: ["Savijot signāla vadu ar pretējās ķēdes vadu", "Pievienojot optisko serdi", "Izmantojot RJ-45 savienotājus", "Palielinot spriegumu"] }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  fiber: {
    title: "Optiskie kabeļi",
    tcpip: "Tīkla piekļuves",
    pdu: "Biti (gaismas impulsi)",
    summary: "Plānas stikla šķiedras, kas pārnes datus gaismā: lieli attālumi, liels joslas platums, neuzņēmība pret EMI.",
    anatomy: {
      what: "Kabeļi no lokanām, ļoti plānām, caurspīdīgām stikla šķiedrām (nedaudz biezākām par cilvēka matu), kas darbojas kā gaismas viļņvadi.",
      why: "Lielāki attālumi un lielāks joslas platums nekā jebkuram citam datu nesējam, mazāki signāla zudumi un pilnīga neuzņēmība pret EMI. Trūkums: dārgāks par varu.",
      how: "Gaismas impulsi ceļo pa stikla serdi. Vienmodas (SMF) šķiedrai ir ļoti maza serde un lāzers vienam fokusētam staram; daudzmodu (MMF) šķiedrai ir lielāka serde un LED, tāpēc gaisma ieiet dažādos leņķos un izkliedējas (dispersija).",
      where: "Zemūdens kabeļi, ISP maģistrālie savienojumi, uzņēmumu mugurkaula tīkli un optika līdz mājām (FTTH)."
    },
    parts: [
      ["SMF (vienmodas)", "Ļoti maza serde, dārgs lāzers, viens stars, simtiem km."],
      ["MMF (daudzmodu)", "Lielāka serde, lēti LED, līdz 10 Gb/s līdz 550 m attālumā, lieto LAN."],
      [, "Viens no pirmajiem optiskajiem savienotājiem."],
      [, "Plaši lietots LAN un WAN tīklos."],
      [, "Mazāka SC versija."],
      [, "Kā LC simplex, bet dupleksā (divas šķiedras)."]
    ],
    numbers: [
      [, "maksimālais MMF attālums"],
      [, "MMF joslas platums"],
      ["Simtiem km", "SMF attālums"],
      [, "lietojumi: zemūdens, maģistrālie, uzņēmumu, FTTH"]
    ],
    traps: [
      "MMF ir LIELĀKA dispersija nekā SMF, tāpēc MMF nevar lietot tik tālu. Lielāka dispersija = lielāki signāla zudumi.",
      "SMF = lāzers (dārgs), MMF = LED (lēts).",
      "Optika ir pilnīgi neuzņēmīga pret EMI; varš nav.",
      "Optika joprojām ir 1. slānis (fiziskais), tieši tāpat kā varš."
    ],
    tree: {
      n: "Optiskās šķiedras",
      c: [
        { n: "Priekšrocības", c: [{ n: "Lieli attālumi" }, { n: "Liels joslas platums" }, { n: "Maza vājināšanās" }, { n: "Neuzņēmība pret EMI" }] },
        { n: "Trūkums: dārgi" },
        { n: "Veidi", c: [{ d: "maza serde, lāzers, lieli attālumi" }, { d: "liela serde, LED, 550 m, 10 Gb/s, lielāka dispersija" }] },
        { n: "Savienotāji" },
        { n: "Lietojums", c: [{ n: "Zemūdens" }, { n: "Maģistrālie savienojumi" }, { n: "Uzņēmumu mugurkauls" }, { n: "FTTH" }] }
      ]
    },
    terms: [
      [, , "Maza serde + lāzers; lieli attālumi."],
      [, , "Lielāka serde + LED; LAN attālumi."],
      [, , "Gaismas impulsa izkliede; lielāka dispersija = lielāki signāla zudumi."],
      [, , "Struktūra, kas vada gaismu ar minimāliem zudumiem."],
      [, , "Platjoslas pieslēgums mājām un maziem uzņēmumiem."]
    ],
    questions: [
      { q: "SMF vai MMF?", i: [["Lāzera gaismas avots"], ["Ļoti maza serde"], ["Simtiem kilometru"], ["LED gaismas avots"], ["Lielāka serde"], ["Līdz 550 m"], ["Lielāka dispersija"]] },
      { q: "Optiskie kabeļi ir pilnīgi neuzņēmīgi pret EMI." },
      { q: "Kādu joslas platumu var sasniegt MMF?", o: ["Līdz 10 Gb/s", "Līdz 10 Mb/s", "Līdz 1 Tb/s", "Līdz 100 Mb/s"] },
      { q: "Ko nozīmē lielāka dispersija?", o: ["Lielākus signāla zudumus", "Lielāku ātrumu", "Mazāk EMI", "Lētāku kabeli"], x: "Tāpēc MMF (lielāka dispersija) nevar sasniegt tik lielus attālumus kā SMF." },
      { q: "Savieno optisko savienotāju.", p: [["ST", "Viens no pirmajiem lietotajiem savienotājiem (Straight-Tip)"], ["SC", "Subscriber Connector, izplatīts LAN un WAN"], ["LC Simplex", "Mazāka SC versija"], ["Duplex Multimode LC", "LC, kas izmanto dupleksa savienojumu"]] },
      { q: "Savieno optikas lietojumu.", p: [["Zemūdens", "Uzticami savienojumi zem okeāna"], ["Maģistrālie", "ISP savienojumi starp pilsētām un valstīm"], ["Uzņēmumu", "Mugurkauls, kas savieno uzņēmuma infrastruktūru"], ["FTTH", "Platjosla mājām un maziem uzņēmumiem"]] },
      { q: "Kāpēc optiku lieto retāk nekā varu?", o: ["Tā ir dārgāka", "Tā ir lēnāka", "Tai ir šķērsruna", "Tā darbojas tikai bezvadu"] },
      { q: "Cik bieza ir stikla šķiedra?", o: ["Nedaudz biezāka par cilvēka matu", "Apmēram 1 cm", "Kā zīmulis", "Plānāka par atomu"] },
      { q: "Saīsinājums vienmodas šķiedrai?", ph: "3 burti", x: "SMF = Single-Mode Fiber (vienmodas), MMF = Multimode Fiber (daudzmodu)." },
      { q: "Kurš šķiedras veids ir īpaši populārs LAN un kāpēc?", o: ["MMF, jo LED ir ļoti lēti", "SMF, jo lāzeri ir lēti", "SMF, jo tai ir liela dispersija", "MMF, jo tā sasniedz 500 km"] },
      { q: "SMF lieto pārraidei vairāku simtu kilometru attālumā." },
      { q: "Kā gaisma ieiet MMF kabelī?", o: ["Daudzos dažādos leņķos", "Kā viens taisns stars", "Kā elektriski impulsi", "Kā radioviļņi"] },
      { q: "Kuram OSI slānim pieder optiskie kabeļi?", o: ["Fiziskais (1)", "Kanāla (2)", "Tīkla (3)", "Prezentācijas (6)"] }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  wireless: {
    title: "Bezvadu lokālie tīkli",
    tcpip: "Tīkla piekļuves",
    pdu: "Biti (radio) / kadri (802.11)",
    summary: "Dati elektromagnētiskajos viļņos (radio/mikroviļņi): mobilākais datu nesējs.",
    anatomy: {
      what: "Tīkli, kas pārnes datus ar elektromagnētiskajiem viļņiem radio vai mikroviļņu frekvencēs. WLAN ir izplatītākais bezvadu tīkla veids.",
      why: "Maksimāla mobilitāte: tagad tas ir galvenais veids, kā lietotāji pieslēdzas mājas un darba tīkliem.",
      how: "Standarti nosaka datu kodēšanu radiosignālos, signālu uztveršanu un dekodēšanu, frekvenci un raidīšanas jaudu, kā arī antenu konstrukciju. Wi-Fi izmanto CSMA/CA (sadursmju novēršanu) un darbojas pusdupleksā: vienlaikus raida viena ierīce.",
      where: "Mājas, biroji, publiskie tīklāji, personīgās ierīces (Bluetooth), IoT/sensori (Zigbee), pilsētas mēroga piekļuve (WiMAX)."
    },
    parts: [
      [, "WLAN tehnoloģija, izmanto CSMA/CA, tikai sertificētas ierīces."],
      [, "Personīgais tīkls, ierīču sapārošana, līdz 100 m."],
      [, "Mazs datu ātrums, maza jauda, ilgs akumulatora darbs, mazs darbības rādiuss."],
      [, "Worldwide Interoperability for Microwave Access (pasaules mēroga mikroviļņu piekļuve)."],
      ["Bezvadu piekļuves punkts (AP)", "Apvieno bezvadu signālus un savieno ar vadu (vara/optikas) tīklu."],
      ["Bezvadu tīkla karte (NIC)", "Adapteris, kas ļauj galiekārtai sazināties ar bezvadu tīklu."]
    ],
    numbers: [
      [, "ierobežojumi: pārklājums, traucējumi, drošība, koplietots datu nesējs"],
      [, "kanāli pārklājas: jākonfigurē, lai nepārklātos"],
      [, "kanāli nepārklājas"],
      [, "Bluetooth darbības attālums (līdz)"]
    ],
    traps: [
      "Wi-Fi izmanto CSMA/CA (Avoidance, novēršana). Klasiskais Ethernet izmanto CSMA/CD (Detection, noteikšana).",
      "WLAN ir pusdupleksa: koplietots datu nesējs, vienlaikus sūta/saņem viena ierīce.",
      "Bezvadu standarti aptver GAN 1. slāni (fizisko), GAN 2. slāni (kanāla).",
      "Varš un optika joprojām ir populārākā izvēle iekārtu savstarpējiem (infrastruktūras) savienojumiem.",
      "Mājas “maršrutētājs” patiesībā ir maršrutētājs + komutators + bezvadu piekļuves punkts vienā kastē.",
      "Galvenās bezvadu drošības metodes: autentifikācija un šifrēšana."
    ],
    tree: {
      n: "Bezvadu LAN",
      c: [
        { n: "Datu nesējs: radio / mikroviļņi" },
        { n: "Ierobežojumi", c: [{ n: "Pārklājuma zona" }, { n: "Traucējumi" }, { n: "Drošība" }, { n: "Koplietots datu nesējs (pusduplekss)" }] },
        { n: "Standarti (L1 + L2)" },
        { n: "Kanāli", c: [{ n: "2.4 GHz pārklājas" }, { n: "5 GHz nepārklājas" }] },
        { n: "Iekārtas", c: [{ n: "Bezvadu AP" }, { n: "Bezvadu NIC" }, { n: "Mājas maršrutētājs = maršrutētājs + komutators + AP" }] },
        { n: "Drošība", c: [{ n: "Autentifikācija" }, { n: "Šifrēšana" }] }
      ]
    },
    terms: [
      [, , "Pievieno bezvadu klientus vadu tīklam."],
      [, , "Vienlaikus var sūtīt tikai viena ierīce."],
      [, , "Wi-Fi metode, kas novērš sadursmes."],
      [, , "Numurēta frekvenču joslas daļa."],
      [, , "Pierādīt, kas tu esi, pirms pievienošanās."],
      [, , "Datu sajaukšana, lai noklausītāji tos nevarētu izlasīt."]
    ],
    questions: [
      { q: "Savieno bezvadu standartu ar tā IEEE numuru." },
      { q: "Kuru piekļuves metodi izmanto Wi-Fi?", o: [, , "Marķiera nodošana (token passing)", "Pilnā dupleksa komutācija"], x: "CA = Collision Avoidance (sadursmju novēršana)." },
      { q: "Kādā dupleksa režīmā darbojas WLAN?", o: ["Pusduplekss", "Pilnais duplekss", "Simplekss", "Trīskāršais duplekss"], x: "Datu nesējs ir koplietots: vienlaikus sūta vai saņem viena ierīce." },
      { q: "Kas NAV viens no 4 galvenajiem bezvadu datu nesēju ierobežojumiem?", o: ["Nepieciešami RJ-45 savienotāji", "Pārklājuma zona", "Traucējumi", "Koplietots datu nesējs"], x: "4 ierobežojumi: pārklājums, traucējumi, drošība, koplietots datu nesējs." },
      { q: "Kurā joslā kanāli NEPĀRKLĀJAS?", o: [, , "Abās pārklājas", "Nevienā nav kanālu"] },
      { q: "Zigbee vislabāk der...", o: ["Mazjaudas ierīcēm, kurām vajag ilgu akumulatora darbu", "ISP maģistrālajiem savienojumiem", "Gigabitu LAN mugurkauliem", "Zemūdens kabeļiem"] },
      { q: "Līdz kādam attālumam Bluetooth var sūtīt datus?" },
      { q: "Kādas ir divas galvenās bezvadu drošības metodes?", o: ["Autentifikācija un šifrēšana", "Ekranēšana un zemēšana", "Savīšana un dzēšana", "NAT un DHCP"] },
      { q: "Bezvadu standarti attiecas gan uz fizisko, gan uz kanāla slāni." },
      { q: "Kādas funkcijas apvieno tipisks mājas “maršrutētājs”?", o: ["Maršrutētājs, komutators un bezvadu piekļuves punkts", "Tikai maršrutētājs", "Modems un optikas sadalītājs", "DNS un tīmekļa serveris"] },
      { q: "Bezvadu tehnoloģija ir aizstājusi varu un optiku kā populārāko veidu tīkla iekārtu savstarpējai savienošanai.", x: "Varš un optika joprojām ir populārākā izvēle šiem savienojumiem." },
      { q: "Savieno iekārtu.", p: [["Bezvadu AP", "Apvieno bezvadu signālus un savieno ar kabeļu tīklu"], ["Bezvadu NIC", "Ļauj galiekārtai sazināties bezvadu tīklā"], ["Mājas maršrutētājs", "Maršrutētājs + komutators + bezvadu AP vienā"]] },
      { q: "Ko no šī bezvadu standarti NENOSAKA?", o: ["Kuru tīmekļa pārlūku lietot", "Datu kodēšanu radiosignālos", "Frekvenci un raidīšanas jaudu", "Antenu konstrukciju"] },
      { q: "Wi-Fi IEEE standarta numurs?", x: "Wi-Fi = IEEE 802.11." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  numbers: {
    title: "Skaitīšanas sistēmas",
    tcpip: "Izmanto interneta un tīkla piekļuves slāņu adresācijā",
    summary: "Decimālā sistēma cilvēkiem, binārā iekārtām, heksadecimālā IPv6 un MAC adresēm.",
    anatomy: {
      what: "Decimālā (bāze 10, cipari 0-9), binārā (bāze 2, cipari 0 un 1) un heksadecimālā (bāze 16, cipari 0-9 un A-F) sistēma.",
      why: "Iekārtas nevar tieši attēlot decimālskaitļus: tās strādā ar stāvokļiem ieslēgts/izslēgts (strāva, gaisma). Galiekārtas, serveri un tīkla iekārtas izmanto bināro adresāciju, tāpēc adreses jāprot lasīt binārā formā.",
      how: "Pozicionālās vērtības: katra binārā pozīcija ir 2 pakāpe (oktetā 128 64 32 16 8 4 2 1). Katrs heksadecimālais cipars ir tieši 4 biti.",
      where: "IPv4 = 32 biti 4 oktetos (binārā/decimālā sistēmā). IPv6 (128 biti) un Ethernet MAC adreses pieraksta heksadecimāli."
    },
    parts: [
      ["Decimālā", "Bāze 10, lieto cilvēki."],
      ["Binārā", "Bāze 2, lieto iekārtas un IPv4 adreses."],
      ["Heksadecimālā", "Bāze 16, lieto IPv6 un MAC adresēm."],
      ["Oktets", "8 biti, vērtības 0-255. IPv4 ir 4 okteti."],
      ["Hekstets", "Neoficiāls nosaukums 16 bitiem = 4 heksa cipariem; IPv6 ir 8."]
    ],
    numbers: [
      [, "biti oktetā"],
      [, "viena okteta diapazons"],
      [, "biti IPv4 adresē (4 okteti)"],
      [, "biti IPv6 adresē = 32 heksa cipari"],
      [, "biti vienā heksa ciparā; 16 biti hekstetā"]
    ],
    traps: [
      "Binārie cipari ir 0 un 1 (nevis 1 un 2).",
      "Okteta svari no kreisās uz labo: 128, 64, 32, 16, 8, 4, 2, 1.",
      "Hekstets ir 16 biti (4 heksa cipari), nevis 8.",
      "Heksa A=10, B=11, C=12, D=13, E=14, F=15."
    ],
    tree: {
      n: "Skaitīšanas sistēmas",
      c: [
        { n: "Decimālā (bāze 10)", d: "cilvēki" },
        { n: "Binārā (bāze 2)", c: [{ n: "Oktets = 8 biti (0-255)" }, { n: "IPv4 = 32 biti = 4 okteti" }] },
        { n: "Heksadecimālā (bāze 16)", c: [{ n: "1 heksa cipars = 4 biti" }, { n: "Hekstets = 16 biti" }, { n: "IPv6 = 128 biti = 32 heksa cipari" }, { n: "MAC adreses" }] }
      ]
    },
    terms: [
      [, , "8 bitu grupa."],
      [, , "16 bitu grupa = 4 heksa cipari."],
      [, , "Bāze 2."],
      [, , "Bāze 16."],
      [, , "Viens 0 vai 1."]
    ],
    questions: [
      { q: "Pieraksti 192 kā 8 bitu bināru skaitli.", ph: "8 biti" },
      { q: "Pārvērt 10101010 decimālajā sistēmā.", ph: "decimāls" },
      { q: "Cik bitu ir oktetā?" },
      { q: "Kāda ir viena okteta lielākā vērtība?" },
      { q: "Cik bitus attēlo viens heksadecimālais cipars?" },
      { q: "No cik heksadecimālajiem cipariem sastāv pilna IPv6 adrese?", x: "128 biti / 4 biti uz ciparu = 32." },
      { q: "Cik bitu ir hekstetā?" },
      { q: "Savieno terminu.", p: [["Decimālā", "Bāze 10"], ["Binārā", "Bāze 2"], ["Heksadecimālā", "Bāze 16"], ["Oktets", "8 biti"], ["Hekstets", "16 biti"]] },
      { q: "Heksa F decimālajā sistēmā?", ph: "decimāls" },
      { q: "Pieraksti 255 binārajā sistēmā.", ph: "8 biti" },
      { q: "Heksadecimālo sistēmu tīklos lieto, lai pierakstītu...", o: ["IPv6 un MAC adreses", "IPv4 adreses", "Portu numurus", "Kabeļu kategorijas"] },
      { q: "Sakārto okteta bitu svarus no kreisās uz labo." },
      { q: "Pārvērt 11110000 decimālajā sistēmā.", ph: "decimāls" },
      { q: "Cik bitu ir IPv4 adresē?" },
      { q: "Decimālais 10 heksadecimālajā sistēmā?", ph: "heksa" }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  ethernet: {
    title: "Ethernet protokols",
    tcpip: "Tīkla piekļuves",
    pdu: "Kadrs",
    summary: "Galvenā vadu LAN tehnoloģija: kadri, MAC adreses un LLC/MAC apakšslāņi.",
    anatomy: {
      what: "Viena no divām mūsdienās lietotajām LAN tehnoloģijām (otra ir WLAN). Darbojas pa vīto pāri, koaksiālo un optisko kabeli ar ātrumu no 10 Mb/s līdz 100 Gb/s.",
      why: "Tas dod katrai LAN ierīcei kadra formātu un aparatūras (MAC) adresi, lai kadri sasniegtu pareizo ierīci.",
      how: "Kanāla slānis ir sadalīts LLC (IEEE 802.2), kas identificē 3. slāņa protokolu, lai IPv4 un IPv6 varētu koplietot vienu interfeisu, un MAC (IEEE 802.3), kas nodrošina iekapsulēšanu, adresāciju, kļūdu noteikšanu un piekļuvi datu nesējam.",
      where: "Katrs vadu LAN: datori pie komutatoriem, komutatori pie maršrutētājiem, datu centri."
    },
    parts: [
      ["LLC apakšslānis (802.2)", "Sazinās ar augstāko slāņu programmatūru; atzīmē, kurš L3 protokols ir kadrā."],
      ["MAC apakšslānis (802.3)", "Iekapsulēšana, kadru adresācija, kļūdu noteikšana, piekļuve datu nesējam."],
      ["Kadra lauki", "Preambula, mērķa MAC, avota MAC, tips, dati, FCS (kontrolsumma)."],
      ["MAC adrese", "48 biti = divas 3 baitu daļas: OUI (ražotājs) + ražotāja piešķirtā daļa."],
      [, "Sadursmju noteikšana pusdupleksa koplietotā datu nesējā."],
      ["Laiki", "Slota laiks, starpkadru atstarpe, atkāpes laiks."]
    ],
    numbers: [
      ["64 baiti", "minimālais kadra izmērs"],
      ["1518 baiti", "maksimālais kadra izmērs"],
      [, "Ethernet ātrumi (10, 100, 1000, 10G, 40G, 100G)"],
      ["48 biti / 6 baiti", "MAC adrese (3 + 3 baiti)"]
    ],
    traps: [
      "Kadri, kas mazāki par 64 baitiem vai lielāki par 1518 baitiem, tiek automātiski atmesti.",
      "Mūsdienu komutētais Ethernet darbojas pilnā dupleksā, tāpēc CSMA/CD NAV vajadzīgs.",
      "Vēsture: viens koplietots kabelis (kopne) → centrmezgli (hub) → komutatori (mūsdienās).",
      "LLC = 802.2, MAC = 802.3. Nesajauc!",
      "OUI (pirmie 3 baiti) satur apraides/multiraides bitu un lokāli administrētās adreses bitu."
    ],
    tree: {
      n: "Ethernet",
      c: [
        { n: "OSI 1. + 2. slānis" },
        { n: "Datu nesēji: vītais pāris, koaksiālais kabelis, optika" },
        { n: "Apakšslāņi", c: [{ d: "identificē L3 protokolu" }, { d: "adresācija, kļūdu noteikšana, piekļuve" }] },
        { n: "Kadrs (64-1518 B)", c: [{ n: "Preambula" }, { n: "Mērķa MAC" }, { n: "Avota MAC" }, { n: "Tips" }, { n: "Dati" }, { n: "FCS" }] },
        { n: "MAC adrese", c: [{ n: "OUI (3 B)" }, { n: "Ražotāja piešķirtā (3 B)" }] },
        { n: "Piekļuve", c: [{ n: "CSMA/CD (pusduplekss)" }, { n: "Slota laiks, starpkadru atstarpe, atkāpe" }] },
        { n: "Datplūsmas veidi", c: [{ n: "Uniraide 1→1" }, { n: "Apraide 1→visi" }, { n: "Multiraide 1→grupa" }] }
      ]
    },
    terms: [
      [, , "Augšējais kanāla apakšslānis, IEEE 802.2."],
      [, , "Apakšējais kanāla apakšslānis, IEEE 802.3."],
      [, , "2. slāņa PDU."],
      [, , "Viens sūtītājs, viens saņēmējs."],
      [, , "Viens sūtītājs, visi saņēmēji."],
      [, , "Viens sūtītājs, noteikta grupa."],
      [, , "Gaidīšana pirms atkārtotas sūtīšanas pēc sadursmes."],
      [, , "Laiks starp kadriem."],
      [, , "Minimālais pārraides laiks."]
    ],
    questions: [
      { q: "Sakārto Ethernet kadra laukus no sākuma līdz beigām.", o: ["Preambula", "Mērķa MAC", "Avota MAC", "Tips", "Dati", "FCS (kontrolsumma)"] },
      { q: "Kāds ir minimālais Ethernet kadra izmērs?", o: ["64 baiti", "46 baiti", "128 baiti", "1500 baiti"] },
      { q: "Kāds ir maksimālais (standarta) Ethernet kadra izmērs?", o: ["1518 baiti", "1500 baiti", "9000 baiti", "64 KB"] },
      { q: "Savieno Ethernet laika terminu.", p: [["Slota laiks", "Minimālais pārraides laiks"], ["Starpkadru atstarpe", "Laiks starp kadru pārraidēm"], ["Atkāpes laiks", "Gaidīšanas laiks pirms atkārtotas sūtīšanas pēc sadursmes"]] },
      { q: "Savieno saziņas veidu.", p: [["Uniraide", "Viens sūtītājs → viens saņēmējs"], ["Apraide", "Viens sūtītājs → visi"], ["Multiraide", "Viens sūtītājs → noteikta grupa"]] },
      { q: "Kuros OSI slāņos darbojas Ethernet?", o: ["Fiziskajā un kanāla", "Tikai kanāla", "Tīkla un transporta", "Kanāla un tīkla"] },
      { q: "Mūsdienu komutētajam pilnā dupleksa Ethernet joprojām vajag CSMA/CD.", x: "Komutatori atbalsta pilno dupleksu, tāpēc sadursmes nenotiek." },
      { q: "Cik liela ir MAC adrese?", o: ["48 biti (6 baiti)", "32 biti (4 baiti)", "128 biti", "64 biti"] },
      { q: "Kā sauc MAC adreses pirmos 3 baitus?", o: ["OUI (organizācijas unikālais identifikators)", "FCS", "Preambula", "Saimniekdatora ID"] },
      { q: "Kas notiek ar 1600 baitu standarta Ethernet kadru?", o: ["Tas tiek atmests kā nederīgs", "Tas tiek sadalīts divos kadros", "Tas tiek nosūtīts kā parasti", "Tas tiek pārvērsts IPv6"] },
      { q: "Sakārto Ethernet LAN attīstības posmus.", o: ["Viens koplietots kabelis (kopne)", "Centrmezgli (hub)", "Komutatori"] },
      { q: "LLC vai MAC apakšslānis?", i: [["Definē IEEE 802.2"], ["Ļauj IPv4 un IPv6 koplietot vienu interfeisu"], ["Sazinās ar augstāko slāņu tīkla programmatūru"], ["Definē IEEE 802.3"], ["Kadru adresācija"], ["Kļūdu noteikšana"], ["Piekļuve datu nesējam"]] },
      { q: "Ko nozīmē CSMA/CD (angliski)?" },
      { q: "Kuru datu nesēju Ethernet NEIZMANTO?", o: ["Radioviļņus", "Vīto pāri", "Koaksiālo kabeli", "Optisko šķiedru"], x: "Radio ir WLAN (802.11) pasaule." }
    ]
  }
});
