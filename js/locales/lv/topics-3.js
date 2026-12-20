window.NET = window.NET || { topics: [] };

/* Latvian overlays for topics 13-18 (same shape rules as topics-1.js). */
Object.assign(NET.locale("lv").topics, {
  /* ------------------------------------------------------------------ 13 */
  "app-protocols": {
    title: "Populārākie lietojumu slāņa protokoli",
    tcpip: "Lietojumu",
    pdu: "Dati",
    summary: "DNS, Telnet, SSH, FTP, DHCP, HTTP un SMTP: ko katrs dara un kuru portu izmanto.",
    anatomy: {
      what: "TCP/IP lietojumu slānis ir lietotājam vistuvākais. Tas nodrošina saskarni starp lietotnēm un zemākajiem tīkla slāņiem.",
      why: "Programmām vajag vienotus noteikumus datu apmaiņai tīklā: vārdiem, datnēm, pastam, tīmekļa lapām, attālajai piekļuvei un automātiskai adresācijai.",
      how: "Katrs protokols nosaka savus ziņojumus un darbojas zināmā portā virs TCP vai UDP. Klienti pieslēdzas servera labi zināmajam portam.",
      where: "Pārlūki (HTTP/HTTPS), pasta serveri (SMTP), tīkla administrēšana (SSH), datņu pārsūtīšana (FTP), katra ierīce, kas pievienojas tīklam (DHCP, DNS)."
    },
    parts: [
      [, "Domēna vārds → IP adrese. Ieraksti: A, AAAA, NS, MX."],
      [, "Teksta attālā piekļuve. NAV droša: bez šifrēšanas."],
      [, "Droša attālā piekļuve ar šifrēšanu; bieži ar publiskās/privātās atslēgas autentifikāciju."],
      [, "Datņu pārsūtīšana, klients-serveris, divi savienojumi: vadības (21) + datu (20)."],
      [, "Automātiski piešķir IP, apakštīkla masku, DNS serveri, noklusējuma vārteju."],
      [, "Tīmeklis. Metodes: GET, POST, PUT."],
      [, "Pasta sūtīšana starp pasta serveriem."]
    ],
    numbers: [[, "FTP (dati/vadība)"], , , , , [, "DHCP (serveris/klients)"]],
    traps: [
      "Telnet (23) sūta paroles atklātā tekstā; SSH (22) šifrē.",
      "FTP vajag DIVUS savienojumus vienlaikus.",
      "DHCP sākas ar apraides ziņojumu “Discover”.",
      "GET pieprasa datus, POST sūta datus, PUT augšupielādē resursu.",
      "MX = pasta servera ieraksts, NS = autoritatīvais vārdu serveris."
    ],
    tree: {
      n: "Lietojumu slānis",
      c: [
        { n: "Vārdi" },
        { n: "Attālā piekļuve", c: [{ d: "nedrošs" }, { d: "šifrēts, atslēgas" }] },
        { n: "Datnes", c: [{ d: "vadība + dati" }] },
        { n: "Adresācija", c: [{ d: "Discover → IP, maska, DNS, vārteja" }] },
        { n: "Tīmeklis" },
        { n: "Pasts" }
      ]
    },
    terms: [
      [, , "Piesaista vārdus IP adresēm."],
      [, , "Pārvieto datnes starp klientu un serveri."],
      [, , "Automātiski izsniedz IP iestatījumus."],
      [, , "Tīmekļa dati starp serveriem un pārlūkiem."],
      [, , "Pasts starp serveriem."],
      [, , "Šifrēta attālā piekļuve."]
    ],
    questions: [
      { q: "Savieno protokolu ar tā portu." },
      { q: "Savieno protokolu ar tā portiem.", p: [[, "20 un 21"], [, "67 un 68"], [, "25 un 465"]] },
      { q: "Kāpēc lietot SSH, nevis Telnet?", o: ["SSH šifrē sesiju; Telnet visu sūta atklātā tekstā", "SSH ir ātrāks pa optiku", "Telnet neatbalsta paroles", "SSH izmanto UDP"] },
      { q: "Savieno HTTP metodi.", p: [[, "Pieprasa datus no servera"], [, "Sūta datus uz serveri"], [, "Augšupielādē resursu serverī"]] },
      { q: "Kādu pirmo ziņojumu jauna ierīce sūta, lai atrastu DHCP serveri?", o: ["Discover (apraide)", "Request (uniraide)"] },
      { q: "Ko no šī DHCP NENODROŠINA?", o: ["Ierīces MAC adresi", "IPv4 adresi", "Apakštīkla masku", "Noklusējuma vārteju"], x: "DHCP dod IP, masku, DNS serveri un noklusējuma vārteju. MAC adrese ir ierakstīta tīkla kartē." },
      { q: "Cik savienojumus FTP izmanto vienlaikus?", o: ["Divus: vadības un datu", "Vienu", "Trīs", "Nevienu, tas ir bez savienojuma"] },
      { q: "SMTP izmanto...", o: ["Saziņai starp e-pasta serveriem", "Tīmekļa lapu lejupielādei", "Attālai piekļuvei ierīcēm", "IP adrešu piešķiršanai"] },
      { q: "Savieno DNS ieraksta tipu.", p: [[, "Saimniekdators ar IPv4 adresi"], [, "Saimniekdators ar IPv6 adresi"], [, "Autoritatīvais vārdu serveris"], [, "Pasta serveris"]] },
      { q: "Telnet šifrē paroles." },
      { q: "SSH autentifikāciju parasti veic ar...", o: ["Publiskās/privātās atslēgas pāri", "MAC adresi", "DHCP nomu", "DNS MX ierakstu"] },
      { q: "Kuru portu izmanto DNS?", ph: "ports" },
      { q: "Kuru portu izmanto HTTPS?", ph: "ports" },
      { q: "Kurš protokols automātiski piešķir IP adreses?" }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  encapsulation: {
    title: "Enkapsulācija / dekapsulācija",
    tcpip: "Visi 4 slāņi",
    pdu: "Dati → segments → pakete → kadrs → biti",
    summary: "Katrs slānis ietin augstākā slāņa datus savā galvenē (un noslēgumā); saņēmējs tos izpako.",
    anatomy: {
      what: "Iekapsulēšana ievieto augstāka slāņa datus kopā ar metadatiem zemāka slāņa datu vienībās. Dekapsulācija ir pretējais process saņēmēja pusē.",
      why: "Katram slānim vajag savu vadības informāciju: portus, lai sasniegtu pareizo lietotni, IP adreses, lai sasniegtu pareizo tīklu, MAC adreses, lai sasniegtu pareizo ierīci kanālā.",
      how: "L7 nosaka datus (piem., HTTPS pieprasījumu) → L6 formatē un šifrē → L4 sadala segmentos un pievieno portus, secības numuru un kontrolsummu → L3 pievieno IP adreses, protokolu, DSCP → L2 pievieno kadra galveni (MAC, tips) un noslēgumu (FCS) → L1 sūta bitus kā signālus.",
      where: "Katrs ziņojums, kas šķērso tīklu, piem., atverot tīmekļa lapu."
    },
    parts: [
      ["L7 Lietojumu", "Nosaka datus (HTTPS pieprasījums)."],
      ["L6 Prezentācijas", "Formatē pieprasījumu, piemēro šifrēšanu."],
      ["L4 Transporta: segments", "Avota ports, mērķa ports, secības numurs, kontrolsumma."],
      ["L3 Tīkla: pakete", "Avota IP, mērķa IP, protokols, DSCP."],
      ["L2 Kanāla: kadrs", "Avota MAC, mērķa MAC, tips + FCS noslēgums."],
      ["L1 Fiziskais: biti", "Tīkla karte sūta elektriskus / gaismas / radio signālus."]
    ],
    numbers: [
      [, "PDU: dati, segments, pakete, kadrs, biti"],
      [, "mērķa ports, ko atrod, dekapsulējot HTTPS"]
    ],
    traps: [
      "Tikai kanāla slānis pievieno NOSLĒGUMU (FCS).",
      "Segmentēšanas dēļ atkārtoti jāsūta tikai bojātais segments, un katra pakete var iet savu ceļu.",
      "Dekapsulācijas pārbaudes: kadra FCS → IP galvenes kontrolsumma → transporta kontrolsumma + salikšana pēc secības numura → mērķa ports.",
      "HTTPS piemērā šifrēšana notiek prezentācijas slānī (L6)."
    ],
    tree: {
      n: "Iekapsulēšana (sūtīšana = no augšas uz leju)",
      c: [
        { n: "L7 dati", d: "HTTPS pieprasījums" },
        { n: "L6 formatē + šifrē" },
        { n: "L4 segments", c: [{ n: "Avota/mērķa ports" }, { n: "Secības numurs" }, { n: "Kontrolsumma" }] },
        { n: "L3 pakete", c: [{ n: "Avota/mērķa IP" }, { n: "Protokols" }, { n: "DSCP" }] },
        { n: "L2 kadrs", c: [{ n: "Avota/mērķa MAC" }, { n: "Tips" }, { n: "FCS noslēgums" }] },
        { n: "L1 biti → signāli" },
        { n: "Dekapsulācija (saņemšana = no apakšas uz augšu)", c: [{ n: "Pārbauda FCS, nolasa tipu" }, { n: "Pārbauda IP galvenes kontrolsummu" }, { n: "Transporta kontrolsumma + salikšana" }, { n: "Nodod portam 443" }] }
      ]
    },
    terms: [
      [, , "Datu ietīšana zemāko slāņu galvenēs."],
      [, , "Galveņu noņemšana ceļā augšup."],
      [, , "Datu sadalīšana mazākās daļās."],
      [, , "3. slāņa PDU."],
      [, , "2. slāņa PDU."],
      [, , "Dati, kas pievienoti kadra beigās (FCS)."]
    ],
    questions: [
      { q: "Sakārto PDU iekapsulēšanas secībā (no augšas uz leju).", o: ["Dati", "Segments", "Pakete", "Kadrs", "Biti"] },
      { q: "Savieno PDU ar tā slāni.", p: [["Segments", "Transporta (L4)"], ["Pakete", "Tīkla (L3)"], ["Kadrs", "Kanāla (L2)"], ["Biti", "Fiziskais (L1)"]] },
      { q: "Kurš slānis pievieno šo lauku?", b: ["L4 Transporta", "L3 Tīkla", "L2 Kanāla"], i: [["Avota ports"], ["Secības numurs"], ["Avota IPv4 adrese"], ["DSCP"], ["Protokols"], ["Avota MAC adrese"], ["Tips"], ["Kadra kontrolsumma (FCS)"]] },
      { q: "Kur HTTPS piemērā tiek piemērota šifrēšana?", o: ["Prezentācijas slānī (L6)", "Transporta slānī (L4)", "Tīkla slānī (L3)", "Fiziskajā slānī (L1)"] },
      { q: "Kurš slānis pievieno gan galveni, GAN noslēgumu?", o: ["Kanāla (L2)", "Tīkla (L3)", "Transporta (L4)", "Lietojumu (L7)"] },
      { q: "Sakārto dekapsulācijas soļus saņēmējā.", o: ["Pārbauda kadra FCS un nolasa tipu", "Noņem kadru, lai iegūtu IP paketi", "Pārbauda IP galvenes kontrolsummu", "Pārbauda transporta kontrolsummu un saliek pēc secības numura", "Nodod mērķa portam (443)"] },
      { q: "Kāda ir segmentēšanas priekšrocība?", o: ["Kļūdas gadījumā atkārtoti jāsūta tikai tas segments", "Tā šifrē datus", "Tā novērš vajadzību pēc IP adresēm", "Tā padara kadrus lielākus par 1518 baitiem"] },
      { q: "Dekapsulācija notiek no zemākajiem slāņiem uz augstākajiem." },
      { q: "Kas pārvērš kadrus fiziskos signālos?", o: ["Tīkla interfeisa karte (NIC)", "DNS serveris", "TCP logs", "Maršrutētāja maršrutēšanas tabula"] },
      { q: "Kā sauc transporta slāņa PDU, izmantojot TCP?", ph: "viens vārds" },
      { q: "Kuru mērķa portu atrod, dekapsulējot HTTPS pieprasījumu?" },
      { q: "IP galvenes lauks “Protokols” saņēmējam pasaka...", o: ["Kurš protokols ir iekapsulēts iekšā (piem., TCP)", "Kura IP versija tiek lietota", "MAC adresi", "Lietotnes portu"] }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  dns: {
    title: "DNS sistēma",
    tcpip: "Lietojumu",
    pdu: "Dati (UDP/TCP 53)",
    summary: "Interneta tālruņu grāmata: pārvērš vārdus, piem., lu.lv, IP adresēs ar saknes, TLD un autoritatīvo serveru palīdzību.",
    anatomy: {
      what: "Domēnu vārdu sistēma (Domain Name System): automatizēts pakalpojums, kas atrod domēna vārdam (FQDN) atbilstošo IP adresi.",
      why: "IP adreses atcerēties ir nepraktiski. Vārdus atcerēties ir vieglāk, un īpašnieki var mainīt domēna IP, nemainot vārdu.",
      how: "Galiekārta vaicā savam konfigurētajam DNS serverim. Serveris pārbauda savus ierakstus/kešatmiņu; ja atbildes nav, rekursīvais serveris vaicā saknes → TLD → autoritatīvajam serverim, saglabā atbildi kešatmiņā un atbild. Tad klients pieslēdzas šai IP adresei.",
      where: "Katrs tīmekļa apmeklējums, e-pasta piegāde (MX) un pakalpojumu atklāšana."
    },
    parts: [
      ["Rekursīvais DNS", "Neglabā neko, izņemot kešatmiņu, bet zina, kur meklēt atbildes."],
      ["Autoritatīvais DNS", "Glabā savas zonas ierakstus un atbild rekursīvajiem serveriem."],
      ["Saknes serveris", "Norāda uz TLD serveriem."],
      ["TLD serveris", "Norāda uz domēna autoritatīvo serveri."],
      ["Ziņojuma sadaļas", "Question, Answer, Authority, Additional (jautājums, atbilde, autoritāte, papildu)."],
      ["Ierakstu tipi", "A (IPv4), AAAA (IPv6), NS (vārdu serveris), MX (pasts)."],
      [, "Valsts kods (2 simboli: .lv, .au) / vispārīgais (> 2 simboli: .com, .org)."]
    ],
    numbers: [
      [, "DNS ports"],
      [, "simboli katrā ccTLD"],
      [, "ziņojuma sadaļas"],
      [, "galvenie ierakstu tipi A, AAAA, NS, MX"]
    ],
    traps: [
      "DNS parasti izmanto UDP (zema aizture), bet TCP – lielām atbildēm, starp DNS serveriem un DNS-over-HTTPS.",
      "Rekursīvie serveri NEGLABĀ zonu datnes, tikai pagaidu kešatmiņu.",
      "Atrisināšanas secība: sakne → TLD → autoritatīvais.",
      ".com = bizness, .org = bezpeļņas organizācijas, .lv = Latvija, .au = Austrālija."
    ],
    tree: {
      c: [
        { n: "Vārds → IP (FQDN)" },
        { n: "Transports", c: [{ n: "UDP 53 (parasti)" }, { n: "TCP: lielas atbildes, serveris-serveris, DoH" }] },
        { n: "Ieraksti" },
        { n: "Ziņojums" },
        { n: "Hierarhija", c: [{ n: "Sakne" }, , { n: "Autoritatīvais (zona)" }] },
        { n: "Serveri", c: [{ n: "Rekursīvais", d: "kešatmiņa, atrod atbildes" }, { n: "Autoritatīvais", d: "glabā zonas ierakstus" }] }
      ]
    },
    terms: [
      [, , "Pilns vārds, piem., www.lu.lv."],
      [, , "Vārdu telpas daļa, par kuru atbild serveris."],
      [, , ".com, .org, .lv ..."],
      [, , "Atrod atbildes klientu vārdā."],
      [, , "Glabā oficiālos ierakstus."],
      [, , "Nesen saņemto atbilžu pagaidu krātuve."]
    ],
    questions: [
      { q: "Rekursīvais DNS serveris atrisina vārdu, ko tas nezina. Sakārto soļus.", o: ["Rekursīvais serveris vaicā saknes vārdu serverim", "Sakne atgriež TLD serveri", "Rekursīvais serveris vaicā TLD serverim", "TLD atgriež autoritatīvā servera adresi", "Rekursīvais serveris vaicā autoritatīvajam serverim un saņem IP"] },
      { q: "Savieno DNS ziņojuma sadaļu.", p: [[, "Jautājums vārdu serverim"], [, "Ieraksti, kas atbild uz jautājumu"], [, "Ieraksti, kas norāda uz autoritāti"], [, "Ieraksti ar papildu informāciju"]] },
      { q: "ccTLD vai gTLD?" },
      { q: "Kurš serveris glabā savas zonas ierakstus?", o: ["Autoritatīvais DNS", "Rekursīvais DNS", "DHCP serveris", "Saknes komutators"] },
      { q: "Kāpēc DNS parasti izmanto UDP?", o: ["Zema aizture īsiem vaicājumiem", "Tam vajag garantētu piegādi", "TCP nevar pārnest vārdus", "UDP šifrē datus"] },
      { q: "Vai DNS šeit izmanto UDP vai TCP?", i: [["Tipisks klienta vaicājums"], ["Ļoti liela atbilde"], ["Saziņa starp DNS serveriem"]] },
      { q: "Sakārto vienkāršu DNS uzmeklēšanu no klienta skatpunkta.", o: ["Galiekārtai vajag lu.lv IP adresi", "Vaicājums tiek nosūtīts konfigurētajam DNS serverim", "DNS serveris atrod atbilstošo ierakstu", "DNS serveris atbild ar IP", "Klients pieslēdzas šai IP adresei"] },
      { q: "DNS serveris uz laiku saglabā (kešo) iegūtos ierakstus." },
      { q: "TLD .org ir paredzēts...", o: ["Bezpeļņas organizācijām", "Uzņēmumiem", "Austrālijai", "Tikai valdībām"] },
      { q: "Ko nozīmē FQDN (angliski)?" },
      { q: "Cik garš ir ccTLD?", o: ["Vienmēr 2 simboli", "Vienmēr 3 simboli", "Vairāk nekā 2 simboli", "Jebkura garuma"] },
      { q: "Kurš ieraksta tips norāda uz pasta serveri?" },
      { q: "Rekursīvie DNS serveri glabā pilnas zonu datnes.", x: "Tie glabā tikai pagaidu kešatmiņu. Zonas ierakstus glabā autoritatīvie serveri." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  "web-flow": {
    title: "Datortīkla plūsmas, atverot tīmekļa vietni",
    tcpip: "Visi slāņi darbībā",
    pdu: "Visas",
    summary: "No URL ierakstīšanas līdz attēlotai lapai: HTTP(S) izvēle → DNS → TCP rokasspiediens → TLS → GET.",
    anatomy: {
      what: "Protokolu secība, kas darbojas, kad pārlūkā ievadi URL.",
      why: "Tā sasaista gandrīz visas tēmas: lietojumu protokolus, DNS, TCP, šifrēšanu, IP maršrutēšanu un zemākos slāņus.",
      how: "1) Izvēlas HTTP (ports 80) vai HTTPS (ports 443). 2) Atrod IP ar DNS: vispirms kešatmiņa, tad vaicājums (DoH vai UDP 53). 3) TCP trīsvirzienu rokasspiediens. 4) TLS sesija (ar SNI un ALPN). 5) Pirmais GET pieprasījums, tad saņem HTML, CSS un citas datnes, kas pārlūkam vajadzīgas lapas attēlošanai.",
      where: "Katru reizi, kad atver tīmekļa vietni."
    },
    parts: [
      [, "80 nešifrēts / 443 šifrēts. Mūsdienās gandrīz visas vietnes izmanto HTTPS."],
      [, "Vispirms kešatmiņa; citādi DoH (šifrēts) vai UDP 53 (nešifrēts)."],
      ["TCP rokasspiediens"],
      [, "Transport Layer Security: šifrē saziņu ar šo serveri."],
      [, "Server Name Indication: pasaka serverim, kuru resursdatora vārdu vēlamies."],
      [, "Application-Layer Protocol Negotiation: vienojas, piem., par HTTP/2."],
      [, "Pirmais pieprasījums; serveris atgriež HTML, CSS, JS, attēlus."]
    ],
    numbers: [, , [, "DNS pa UDP"], [, "rokasspiediena ziņojumi"]],
    traps: [
      "DNS kešatmiņu pārbauda PIRMS vaicāšanas citiem serveriem.",
      "TLS tiek izveidots uzreiz PĒC TCP savienojuma, pirms pirmā GET.",
      "Parastais DNS pa UDP 53 nav šifrēts; DNS-over-HTTPS ir."
    ],
    tree: {
      n: "Atveram https://lu.lv",
      c: [
        { n: "1. HTTP 80 vai HTTPS 443?" },
        { n: "2. DNS", c: [{ n: "Pārbauda kešatmiņu" }, { n: "DoH vai UDP 53" }] },
        ,
        ,
        { n: "5. HTTP GET → HTML, CSS, datnes" }
      ]
    },
    terms: [
      [, , "Šifrē savienojumu."],
      [, , "Resursdatora vārds, ko sūta TLS rokasspiediena laikā."],
      [, , "Izvēlas HTTP versiju."],
      [, , "Šifrēti DNS vaicājumi."],
      [, , "Adrese, ko ieraksta pārlūkā."]
    ],
    questions: [
      { q: "Sakārto, kas notiek, atverot HTTPS vietni.", o: ["Pārlūks izvēlas HTTPS un portu 443", "DNS atrod IP adresi", "TCP trīsvirzienu rokasspiediens", "Tiek izveidota TLS sesija", "Pārlūks sūta pirmo GET", "Pārlūks saņem HTML, CSS un datnes"] },
      { q: "Kuru portu izmanto HTTPS?" },
      { q: "Kāpēc mūsdienās gandrīz visas vietnes izmanto HTTPS?", o: ["HTTP nešifrē datus", "HTTPS nevajag DNS", "HTTP ir lēnāks pa optiku", "HTTPS izmanto UDP"] },
      { q: "Kas notiek uzreiz pēc TCP savienojuma izveides?", o: ["Tiek izveidota TLS sesija", "DNS vaicājums", "DHCP Discover", "Pirmais GET"] },
      { q: "Ko pārbauda, pirms DNS vaicājums tiek sūtīts citiem serveriem?", o: ["Vai atbilde jau ir kešatmiņā", "MAC tabulu", "TCP loga izmēru", "FCS"] },
      { q: "Savieno terminu.", p: [[, "Šifrē saziņu ar serveri"], [, "Pasaka serverim, kurš resursdatora vārds vajadzīgs"], [, "Vienojas par lietojumu protokolu (piem., HTTP/2)"], [, "DNS vaicājumi, kas sūtīti šifrēti pa HTTPS"]] },
      { q: "Kādu pirmo HTTP pieprasījumu sūta pārlūks?" },
      { q: "Kurā TCP/IP slānī ir katrs protokols?", b: ["Lietojumu", "Transporta", "Interneta"] },
      { q: "Nešifrēts DNS izmanto UDP portu 53." },
      { q: "Ko pārlūks saņem pēc GET?", o: ["HTML, CSS un citas datnes lapas attēlošanai", "Jaunu IP adresi", "MAC tabulu", "SYN-ACK"] },
      { q: "Sakārto TCP ziņojumus pirms TLS sākuma." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  "cisco-ios": {
    title: "Cisco IOS lietošana un konfigurēšana",
    tcpip: "Iekārtu pārvaldība",
    summary: "Komandu režīmi, pārvietošanās starp tiem un Cisco iekārtas pamata aizsardzība un saglabāšana.",
    anatomy: {
      what: "Cisco IOS ir operētājsistēma Cisco maršrutētājos un komutatoros, ko konfigurē ar komandrindu.",
      why: "Tīkla iekārtām vajag nosaukumus, paroles, interfeisu iestatījumus un saglabātas konfigurācijas, un to visu iestata IOS.",
      how: "Lietotāja EXEC (>) ļauj tikai novērot. 'enable' aizved uz priviliģēto EXEC (#). 'configure terminal' atver globālo konfigurāciju, no kuras var ieiet apakšrežīmos, piem., līnijas (konsoles/SSH/Telnet piekļuve) un interfeisa (porti). Izmaiņas nonāk running-config (RAM), un tās jānokopē uz startup-config (NVRAM), lai tās saglabātos pēc pārstartēšanas.",
      where: "Katrs Cisco komutators un maršrutētājs, ko konfigurē laboratorijā vai darbā."
    },
    parts: [
      ["Lietotāja EXEC  Switch>", "Tikai novērošanas komandas."],
      ["Priviliģētais EXEC  Switch#", "Pilna piekļuve, no šejienes var ieiet konfigurācijā."],
      ["Globālā konfigurācija  Switch(config)#", "Visas iekārtas iestatījumi (hostname, service password-encryption)."],
      ["Līnijas konfigurācija  Switch(config-line)#", "Konsoles, SSH un Telnet piekļuve."],
      ["Interfeisa konfigurācija  Switch(config-if)#", "Komutatora porti un maršrutētāja interfeisi."],
      [, "RAM atmiņā: izmaiņas darbojas uzreiz, izslēdzot tiek zaudētas."],
      [, "NVRAM atmiņā: saglabājas pēc izslēgšanas."]
    ],
    numbers: [
      [, "galvenie komandu režīmi: lietotāja un priviliģētais"],
      [, "kur glabājas startup-config"],
      [, "kur glabājas running-config"]
    ],
    traps: [
      "enable: lietotāja → priviliģētais; disable: priviliģētais → lietotāja.",
      "exit no globālās konfigurācijas → priviliģētais EXEC; exit no apakšrežīma → vienu soli atpakaļ.",
      "Resursdatora nosaukumam jāsākas ar burtu, tajā nedrīkst būt atstarpju, drīkst būt tikai burti, cipari un domuzīmes.",
      "Paroles iestata atsevišķi konsolei, vty (virtuālajam terminālim) un priviliģētajai piekļuvei.",
      "Aizmirsi 'copy running-config startup-config'? Pēc pārstartēšanas tavas izmaiņas būs zudušas."
    ],
    tree: {
      c: [
        { n: "Lietotāja EXEC >" },
        { n: "Priviliģētais EXEC #" },
        { n: "Globālā konfigurācija", c: [, , { n: "line console 0 → līnijas režīms" }, { n: "line vty 0 15 → līnijas režīms" }, { n: "interface ... → interfeisa režīms" }] },
        { n: "Konfigurācijas" }
      ]
    },
    terms: [
      [, , "Tikai novērošana."],
      [, , "Pilna kontrole, ieeja konfigurācijā."],
      [, , "Visas iekārtas konfigurācija."],
      [, , "Konsoles/SSH/Telnet piekļuve."],
      [, , "Porti un interfeisi."],
      [, , "Atmiņa, kas saglabājas pēc izslēgšanas."]
    ],
    questions: [
      { q: "Savieno komandrindas uzvedni ar režīmu.", p: [[, "Lietotāja EXEC"], [, "Priviliģētais EXEC"], [, "Globālā konfigurācija"], [, "Līnijas konfigurācija"], [, "Interfeisa konfigurācija"]] },
      { q: "Kura komanda aizved no lietotāja EXEC uz priviliģēto EXEC režīmu?", ph: "komanda" },
      { q: "Kura komanda aizved no priviliģētā EXEC uz globālās konfigurācijas režīmu?", ph: "komanda" },
      { q: "Sakārto komandas konsoles paroles iestatīšanai, sākot no Switch>." },
      { q: "Kur glabājas startup-config?", o: [, , "Pārlūka zibatmiņas kešā", "DHCP serverī"] },
      { q: "Kur glabājas running-config?", o: [, , , "Konsoles kabelī"] },
      { q: "Kura komanda saglabā pašreizējo konfigurāciju, lai tā saglabātos pēc pārstartēšanas?", ph: "komanda" },
      { q: "Kura globālās konfigurācijas komanda šifrē visas atklātā teksta paroles?" },
      { q: "Kurš resursdatora nosaukums ir derīgs pēc noteikumiem?", x: "Sākas ar burtu, bez atstarpēm, tikai burti, cipari un domuzīmes." },
      { q: "Lietotāja EXEC režīmā var mainīt iekārtas konfigurāciju." },
      { q: "Globālās konfigurācijas režīmā ieraksti 'exit'. Kur tu esi tagad?", o: ["Priviliģētajā EXEC", "Lietotāja EXEC", "Līnijas konfigurācijā", "Iekārta pārstartējas"] },
      { q: "Kuru režīmu lieto konsoles, SSH un Telnet piekļuves konfigurēšanai?", o: ["Līnijas konfigurācija", "Interfeisa konfigurācija", "Lietotāja EXEC"] },
      { q: "Kurā režīmā konfigurē komutatora portus?", o: ["Interfeisa konfigurācija", "Līnijas konfigurācija", "Lietotāja EXEC", "Priviliģētais EXEC"] },
      { q: "Pēc pārstartēšanas visas tavas izmaiņas ir zudušas. Kāpēc?", o: ["running-config netika nokopēts uz startup-config", "NVRAM ir par mazu", "Resursdatora nosaukums bija nederīgs", "Bija ieslēgts Telnet"] }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  security: {
    title: "Datoru tīklu drošība",
    tcpip: "Visi slāņi",
    summary: "Draudi, ievainojamības, ļaunatūra un aizsardzība, kas mazina risku.",
    anatomy: {
      what: "Tīkla un tā datu aizsardzība pret uzbrukumiem, fiziskiem draudiem un ļaunatūru.",
      why: "Uzbrucējiem ir 4 mērķi: informācijas zādzība, datu zudums/manipulācija, identitātes zādzība un pakalpojuma traucēšana.",
      how: "Atrodi ievainojamības (tehnoloģiskās, konfigurācijas, politikas), aizsargājies pret fiziskiem draudiem un mazini riskus ar rezerves kopijām, atjauninājumiem, AAA un ugunsmūriem.",
      where: "Katrs slānis: no slēgtām serveru telpām (L1) līdz ugunsmūriem, kas filtrē IP un portus (L3/L4), un URL filtrēšanai (L7)."
    },
    parts: [
      ["Tehnoloģiskās vājības", "Nedroši TCP/IP protokoli (HTTP, FTP), OS nepilnības, tīkla iekārtu nepilnības."],
      ["Konfigurācijas vājības", "Noklusējuma iestatījumi, uzminamas paroles, neaizsargāti konti, nepareizi konfigurēti pakalpojumi/iekārtas."],
      ["Politikas vājības", "Nav avārijas atjaunošanas plāna, vāja autentifikācijas politika."],
      ["Fiziskie draudi", "Aparatūras, vides, elektriskie, uzturēšanas."],
      ["Ļaunatūra", "Vīruss, tārps, Trojas zirgs."],
      [, "Autentifikācija, autorizācija, uzskaite (accounting)."],
      ["Ugunsmūri", "Pakešu filtrēšana (IP/MAC), lietotņu filtrēšana (porti), URL filtrēšana."]
    ],
    numbers: [
      [, "uzbrukumu mērķi"],
      [, "ievainojamību veidi"],
      [, "fizisko draudu veidi"],
      [, "ļaunatūras veidi"],
      [, "ugunsmūru filtrēšanas veidi"]
    ],
    traps: [
      "Vīruss: vajag, lai datne tiktu palaista. Tārps: izplatās pats, bez cilvēka darbības. Trojas zirgs: izskatās likumīgs, neinficē citas datnes.",
      "Autentifikācija = KAS var piekļūt, autorizācija = KO drīkst darīt, uzskaite = darbību IERAKSTS.",
      "Lietotņu filtrēšana lemj pēc PORTA; pakešu filtrēšana – pēc IP/MAC.",
      "Rezerves kopijas ir viena no svarīgākajām aizsardzībām pret datu iznīcināšanu un aparatūras bojājumiem."
    ],
    tree: {
      n: "Tīkla drošība",
      c: [
        { n: "Uzbrukumu mērķi", c: [{ n: "Informācijas zādzība" }, { n: "Datu zudums / manipulācija" }, { n: "Identitātes zādzība" }, { n: "Pakalpojuma traucēšana" }] },
        { n: "Ievainojamības", c: [{ n: "Tehnoloģiskās" }, { n: "Konfigurācijas" }, { n: "Politikas" }] },
        { n: "Fiziskie draudi", c: [{ n: "Aparatūras" }, { n: "Vides" }, { n: "Elektriskie" }, { n: "Uzturēšanas" }] },
        { n: "Ļaunatūra", c: [{ n: "Vīruss" }, { n: "Tārps" }, { n: "Trojas zirgs" }] },
        { n: "Riska mazināšana", c: [{ n: "Rezerves kopijas" }, { n: "Atjauninājumi / ielāpi" }, , { n: "Ugunsmūri", c: [{ n: "Pakešu filtrēšana" }, { n: "Lietotņu filtrēšana" }, { n: "URL filtrēšana" }] }] }
      ]
    },
    terms: [
      [, , "Kontrolē datplūsmu starp tīkliem."],
      [, , "Ļaunatūra, kas izplatās pati."],
      [, , "Piesaistās programmām, vajag palaišanu."],
      [, , "Maskējas kā likumīga programmatūra."],
      [, , "Kas var piekļūt tīklam."],
      [, , "Ko lietotājs drīkst darīt."],
      [, , "Lietotāja darbību ierakstīšana."],
      [, , "Datu/konfigurācijas datņu kopija."]
    ],
    questions: [
      { q: "Vīruss, tārps vai Trojas zirgs?", b: ["Vīruss", "Tārps", "Trojas zirgs"], i: [["Pievieno savu kodu citām programmām"], ["Neko nedara, kamēr datne netiek palaista"], ["Izplatās bez cilvēka darbības"], ["Pats izplatās pa daudzām ierīcēm"], ["Izskatās pēc likumīgas programmatūras"], ["Neinficē citas datnes"]] },
      { q: "Savieno AAA komponenti.", p: [["Autentifikācija", "Kas var piekļūt tīklam"], ["Autorizācija", "Ko lietotājs drīkst darīt"], ["Uzskaite (accounting)", "Ieraksta lietotāja darbības"]] },
      { q: "Savieno ugunsmūra veidu.", p: [["Pakešu filtrēšana", "Atļauj/bloķē pēc IP un MAC adreses"], ["Lietotņu filtrēšana", "Atļauj/bloķē pēc porta"], ["URL filtrēšana", "Atļauj/bloķē pēc URL vai atslēgvārdiem"]] },
      { q: "Kurš fiziskais drauds?", b: ["Aparatūras", "Vides", "Elektriskais", "Uzturēšanas"], i: [["Bojāta servera aparatūra"], ["Serveru telpā par karstu"], ["Sprieguma kritums / strāvas zudums"], ["Nav rezerves daļu, slikts kabeļu izvietojums"]] },
      { q: "Kurš ievainojamības veids?", b: ["Tehnoloģiskā", "Konfigurācijas", "Politikas"], i: [["Nešifrēti protokoli, piem., HTTP un FTP"], ["Operētājsistēmas drošības caurumi"], ["Nemainīti noklusējuma iestatījumi"], ["Viegli uzminamas paroles"], ["Nav avārijas atjaunošanas plāna"], ["Vāja paroļu politika"]] },
      { q: "Viena no svarīgākajām aizsardzībām pret datu iznīcināšanu un aparatūras bojājumiem?", o: ["Datu un konfigurācijas datņu rezerves kopijas", "Telnet lietošana", "Ugunsmūra izslēgšana", "Centrmezglu (hub) lietošana"] },
      { q: "Tārpam vajag, lai cilvēks to palaistu, pirms tas var izplatīties.", x: "Tas ir vīruss. Tārpi izplatās paši." },
      { q: "Kas NAV viens no 4 galvenajiem uzbrukumu mērķiem?", o: ["Tīkla paātrināšana", "Informācijas zādzība", "Identitātes zādzība", "Pakalpojuma traucēšana"] },
      { q: "Kāpēc jāuztur programmatūra (arī pretļaunatūras) atjaunināta?", o: ["Lai salāpītu zināmas ievainojamības", "Lai iegūtu ātrākus kabeļus", "Lai mainītu MAC adreses", "Lai ieslēgtu Telnet"] },
      { q: "DDoS uzbrukuma galvenais mērķis ir...", o: ["Pakalpojuma traucēšana", "Identitātes zādzība", "Datu manipulācija", "Kļūdu labošana"] },
      { q: "HTTP un FTP ir piemērs kurai vājībai?", o: ["Nedroši (nešifrēti) TCP/IP protokoli", "Politikas vājība", "Vides drauds", "Elektrisks drauds"] },
      { q: "Kur atrodas ugunsmūris?", o: ["Starp tīkliem, kontrolējot datplūsmu starp tiem", "CPU iekšienē", "Tikai DNS serverī", "Kabeļa iekšienē"] }
    ]
  }
});
