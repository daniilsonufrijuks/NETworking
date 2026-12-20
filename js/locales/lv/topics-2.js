window.NET = window.NET || { topics: [] };

/* Latvian overlays for topics 7-12 (same shape rules as topics-1.js). */
Object.assign(NET.locale("lv").topics, {
  /* ------------------------------------------------------------------ 7 */
  switching: {
    title: "Ethernet komutēšana",
    tcpip: "Tīkla piekļuves",
    pdu: "Kadrs",
    summary: "Kā komutatori iemācās MAC adreses un pārsūta kadrus, un kāpēc sadalām sadursmju domēnus.",
    anatomy: {
      what: "Ethernet kadru pārsūtīšana pēc MAC adresēm, izmantojot tiltus un komutatorus. Komutators ir tilts ar daudziem portiem (pat desmitiem).",
      why: "Lielāks Ethernet segments nozīmē lielāku sadursmju domēnu: vairāk sadursmju un mazāku efektivitāti. Tilti un komutatori sadala tīklu mazākos sadursmju domēnos. Komutatorā katrs ports ir atsevišķs sadursmju domēns.",
      how: "Komutators IEMĀCĀS avota MAC + ienākošo portu savā MAC (CAM) tabulā. Tad tas meklē mērķa MAC: ja tā ir zināma, pārsūta uz to portu; ja nezināma (nezināma uniraide), izsūta uz visiem portiem, izņemot to, pa kuru kadrs ienāca.",
      where: "Katrs LAN: piekļuves komutatori datoriem, sadales/kodola komutatori uzņēmumos."
    },
    parts: [
      ["Tilts", "Sadala vienu sadursmju domēnu divos; pārbauda savu MAC tabulu."],
      ["Komutators", "Daudzportu tilts; katrs ports ir atsevišķs sadursmju domēns."],
      ["MAC / CAM tabula", "MAC adrese ↔ ports. Ieraksti pēc noklusējuma glabājas 5 minūtes."],
      ["Uzkrājnosūte (store-and-forward)", "Saņem visu kadru un pārbauda CRC. Nepieciešama QoS."],
      ["Caurteka: fast-forward", "Pārsūta, tiklīdz nolasīta mērķa MAC. Mazākā aizture."],
      ["Caurteka: fragment-free", "Pārbauda pirmos 64 baitus, kompromiss."],
      ["Portu atmiņa", "Kadri gaida katra porta rindā."],
      ["Dalītā atmiņa", "Visi kadri nonāk vienā kopīgā buferī."]
    ],
    numbers: [
      [, "MAC tabulas ieraksta noklusējuma dzīvildze"],
      ["64 baiti", "pārbauda fragment-free komutēšana"],
      [, "Cisco pārsūtīšanas metodes: store-and-forward, cut-through"]
    ],
    traps: [
      "Komutators mācās no AVOTA MAC, bet pārsūta pēc MĒRĶA MAC.",
      "Nezināma uniraide → izsūta uz visiem portiem, IZŅEMOT ienākošo.",
      "Caurteka (cut-through) neveic pilnu kļūdu pārbaudi; uzkrājnosūte (store-and-forward) veic (CRC).",
      "Fragment-free skatās pirmos 64 baitus, jo tur notiek lielākā daļa kļūdu un sadursmju.",
      "MAC tabula = CAM tabula."
    ],
    tree: {
      n: "Ethernet komutēšana",
      c: [
        { n: "Kāpēc: mazāki sadursmju domēni" },
        { n: "Iekārtas", c: [{ n: "Tilts", d: "1 domēns → 2" }, { n: "Komutators", d: "1 domēns katram portam" }] },
        { n: "MAC (CAM) tabula", c: [{ n: "Mācās: avota MAC + ports" }, { n: "Zināms adresāts → pārsūta" }, { n: "Nezināma uniraide → izsūta visiem" }, { n: "Novecošana: 5 min" }] },
        { n: "Pārsūtīšanas metodes", c: [{ n: "Uzkrājnosūte (store-and-forward)", d: "viss kadrs + CRC" }, { n: "Caurteka (cut-through)", c: [{ d: "mazākā aizture" }, { d: "pirmie 64 baiti" }] }] },
        { n: "Buferēšana", c: [{ n: "Portu atmiņa" }, { n: "Dalītā atmiņa" }] }
      ]
    },
    terms: [
      [, , "Zona, kurā kadri var sadurties."],
      [, , "Sadala sadursmju domēnu divos."],
      [, , "Daudzportu tilts."],
      [, , "Gaida visu kadru, pārbauda CRC, tad pārsūta."],
      [, , "Pārsūta, pirms pienācis viss kadrs."],
      [, , "Pārbauda tikai pirmos 64 baitus."],
      [, , "Kadra kļūdu noteikšanas pārbaude."],
      [, , "Kopīgs buferis visiem kadriem."]
    ],
    questions: [
      { q: "Sakārto, ko komutators dara, kad pienāk kadrs.", o: ["Saņem kadru portā", "Iemācās avota MAC + ienākošo portu", "Meklē mērķa MAC tabulā", "Pārsūta uz vienu portu vai izsūta visiem"] },
      { q: "Mērķa MAC nav zināma (nezināma uniraide). Ko dara komutators?", o: ["Izsūta uz visiem portiem, izņemot ienākošo", "Atmet kadru", "Sūta to tikai atpakaļ sūtītājam", "Jautā maršrutētājam"] },
      { q: "Cik ilgi pēc noklusējuma glabājas MAC tabulas ieraksti?", o: ["5 minūtes", "30 sekundes", "24 stundas", "Mūžīgi"] },
      { q: "Cits MAC adrešu tabulas nosaukums ir...", o: ["CAM tabula", "ARP tabula", "Maršrutēšanas tabula", "DNS kešatmiņa"] },
      { q: "Kura pārsūtīšanas metode?", b: ["Uzkrājnosūte", "Fast-forward", "Fragment-free"], i: [["Vispirms saņem visu kadru"], ["Veic CRC pārbaudi"], ["Vajadzīga QoS / datplūsmas prioritizēšanai"], ["Mazākā aizture"], ["Pārsūta, tiklīdz nolasīta mērķa MAC"], ["Pārbauda pirmos 64 baitus"], ["Kompromiss starp ātrumu un uzticamību"]] },
      { q: "Katrs komutatora ports ir atsevišķs sadursmju domēns." },
      { q: "Ko dara tilts?", o: ["Sadala vienu sadursmju domēnu divos", "Maršrutē paketes starp IP tīkliem", "Pārvērš gaismu elektrībā", "Piešķir IP adreses"] },
      { q: "Kāpēc lieli Ethernet segmenti jāsadala?", o: ["Lielāks sadursmju domēns → vairāk sadursmju → mazāka efektivitāte", "Lai iegūtu vairāk IP adrešu", "Lai ieslēgtu NAT", "Jo kabeļi nevar būt garāki par 1 m"] },
      { q: "Savieno buferēšanas metodi.", p: [["Portu atmiņa", "Kadri gaida rindās konkrētam izejošajam portam"], ["Dalītā atmiņa", "Visi kadri nonāk vienā kopīgā buferī"]] },
      { q: "Kāpēc fragment-free komutēšana pārbauda pirmos 64 baitus?", o: ["Tur notiek lielākā daļa kļūdu un sadursmju", "Tur atrodas IP adrese", "FCS ir sākumā", "Kadri ir tikai 64 baitus gari"] },
      { q: "Caurtekas (cut-through) komutēšana pirms pārsūtīšanas pārbauda visu kadru.", x: "Tā ir uzkrājnosūte. Caurteka gaida tikai mērķa MAC (vai 64 baitus)." },
      { q: "Ko komutators pievieno savai MAC tabulai?", o: ["Avota MAC un ienākošo portu", "Mērķa MAC un izejošo portu", "Avota IP", "Noklusējuma vārteju"] },
      { q: "Ko nozīmē CRC (angliski)?" },
      { q: "Komutators būtībā ir daudzportu ___.", a: ["tilts"], ph: "viens vārds" }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  ipv4: {
    title: "IPv4 protokols",
    tcpip: "Interneta",
    pdu: "Pakete",
    summary: "32 bitu loģiskās adreses, kas ļauj jebkurai interneta ierīcei sasniegt jebkuru citu publisku ierīci.",
    anatomy: {
      what: "Interneta protokola 4. versija: viens no galvenajiem tīkla slāņa protokoliem. Adreses ir 32 biti, pierakstīti kā četri ar punktiem atdalīti skaitļi 0-255.",
      why: "Lai internetam pieslēgtās ierīces varētu sazināties ar jebkuru citu publiski sasniedzamu ierīci cauri daudziem tīkliem.",
      how: "Katra pakete saņem IPv4 galveni, kas to nogādā līdz nākamajam lēcienam virzienā uz adresātu. Adresei ir tīkla daļa un saimniekdatora daļa. Datplūsma, kas iziet no LAN, iet uz noklusējuma vārteju (maršrutētāju). NAT pārvērš privātās adreses publiskā.",
      where: "Praktiski katrs tīkls mūsdienās, līdzās IPv6."
    },
    parts: [
      ["Versija", "Kura IP versija."],
      ["Galvenes garums (IHL)", "IP galvenes kopējais garums."],
      [, "Paketes prioritāte."],
      [, "Ierobežo paketes dzīves laiku."],
      ["Protokols", "Identificē nākamā līmeņa protokolu (piem., TCP/UDP)."],
      ["Galvenes kontrolsumma", "Atklāj kļūdas IPv4 galvenē."],
      ["Avota adrese", "Vienmēr uniraide."],
      ["Mērķa adrese", "Uniraide, multiraide vai apraide."]
    ],
    numbers: [
      ["32 biti", "IPv4 adreses garums (4 okteti)"],
      ["~4,3 miljardi", "iespējamās adreses"],
      [, "pašreizējais (“šis”) tīkls"],
      [, "privātā, lokālai saziņai"],
      [, "atgriezeniskā (loopback)"],
      [, "multiraide"],
      [, "apraide"]
    ],
    traps: [
      "AVOTA adrese vienmēr ir uniraide.",
      "Uniraides diapazons: 0.0.0.0-223.255.255.255; multiraide: 224.0.0.0-239.255.255.255.",
      "Nav noklusējuma vārtejas = nav ceļa ārpus lokālā tīkla.",
      "NAT ļauj visai ierīču grupai izskatīties kā viena publiska IP adrese.",
      "Diskusijas par adrešu trūkumu sākās 1990. gadu beigās."
    ],
    tree: {
      c: [
        { n: "OSI L3 / TCP/IP interneta" },
        { n: "Adrese: 32 biti, 4 okteti", c: [{ n: "Tīkla daļa" }, { n: "Saimniekdatora daļa" }] },
        { n: "Galvene", c: [{ n: "Versija, IHL, DSCP" }, { n: "TTL, protokols, kontrolsumma" }, { n: "Avota IP (uniraide)" }, { n: "Mērķa IP" }] },
        { n: "Piegādes veidi", c: [{ n: "Uniraide" }, { n: "Apraide 255.255.255.255" }, { n: "Multiraide 224-239" }] },
        { n: "Rezervētās", c: [{ n: "0.x pašreizējais tīkls" }, { n: "10.x privātās" }, { n: "127.x atgriezeniskā" }] },
        { n: "Noklusējuma vārteja", d: "maršrutētājs uz citiem tīkliem" },
        { d: "privātā ↔ publiskā, taupa adreses" }
      ]
    },
    terms: [
      [, , "Maršrutētājs, kas pārsūta paketes uz citiem tīkliem."],
      [, , "Pārvērš privātās adreses publiskās."],
      [, , "Ierobežo, cik ilgi pakete var dzīvot."],
      [, , "127.x.x.x, pati ierīce."],
      [, , "Galiekārta ar IP adresi."],
      [, , "Vadības informācija pirms datiem."]
    ],
    questions: [
      { q: "Savieno IPv4 galvenes lauku.", p: [[, "Ierobežo paketes dzīves laiku"], ["Protokols", "Identificē nākamā līmeņa protokolu"], [, "Nosaka paketes prioritāti"], ["Versija", "Kura IP versija tiek lietota"], ["Galvenes kontrolsumma", "Atklāj kļūdas IPv4 galvenē"]] },
      { q: "Avota IPv4 adrese var būt multiraides adrese.", x: "Avots vienmēr ir uniraides adrese." },
      { q: "Kāda veida adrese ir 230.1.2.3?", o: ["Multiraide", "Uniraide", "Apraide", "Atgriezeniskā"], x: "224.0.0.0-239.255.255.255 ir multiraide." },
      { q: "127.0.0.1 ir...", o: ["Atgriezeniskā adrese", "Apraides adrese", "Noklusējuma vārteja", "Multiraides adrese"] },
      { q: "Diapazons 10.0.0.0-10.255.255.255 ir rezervēts...", o: ["Lokālai (privātai) saziņai", "Multiraidei", "Atgriezeniskajai adresei", "Pašreizējam tīklam"] },
      { q: "Kāds ir IPv4 multiraides diapazons?" },
      { q: "Kura adrese ir (ierobežotās) apraides adrese?" },
      { q: "Saimniekdatoram nav konfigurēta noklusējuma vārteja. Kas notiek?", o: ["Tas nevar sūtīt paketes ārpus lokālā tīkla", "Tas nevar sazināties ne ar ko", "Tas izmanto DNS", "Automātiski darbojas NAT"] },
      { q: "Kam galvenokārt vajadzīgs NAT?", o: ["Lai privāti tīkli varētu piekļūt internetam ar publiskām adresēm, taupot IP adreses", "Datplūsmas šifrēšanai", "MAC adrešu piešķiršanai", "Komutatoru paātrināšanai"] },
      { q: "Aptuveni cik IPv4 adrešu pastāv?", o: ["Apmēram 4,3 miljardi", "Apmēram 65 tūkstoši", "3,4 × 10^38", "Apmēram 16 miljoni"] },
      { q: "Divas IPv4 adreses daļas ir...", o: ["Tīkla daļa un saimniekdatora daļa", "OUI un ražotāja daļa", "Prefikss un ports", "Galvene un noslēgums"] },
      { q: "Klasificē katru IPv4 adresi.", b: ["Uniraide", "Multiraide", "Apraide"] },
      { q: "256 ir derīga IPv4 okteta vērtība.", x: "Katrs oktets ir 0-255." },
      { q: "Kuram OSI slānim pieder IPv4?", o: ["Tīkla (3)", "Transporta (4)", "Kanāla (2)", "Lietojumu (7)"] }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  ipv6: {
    title: "IPv6 protokols",
    tcpip: "Interneta",
    pdu: "Pakete",
    summary: "128 bitu adresācija, kas atrisina IPv4 adrešu izsīkumu un novērš NAT nepieciešamību.",
    anatomy: {
      what: "Jaunākā interneta protokola versija, kas izstrādāta, lai pilnībā aizstātu IPv4. Adreses ir 128 biti, pierakstīti kā 8 heksteti pa 4 heksa cipariem.",
      why: "IPv4 ir 3 lielas problēmas: adrešu izsīkums (IoT izaugsme), pilnīgas savienojamības trūkums (NAT slēpj iekšējās adreses) un pieaugoša tīkla sarežģītība (NAT bija domāts tikai kā pagaidu risinājums).",
      how: "128 bitu adreses (3,4 × 10^38), vienkāršāka galvene ar mazāk laukiem un nav vajadzīgs NAT. Pārejas laikā IPv4 un IPv6 pastāv līdzās, izmantojot duālo steku, tunelēšanu un translēšanu (NAT64).",
      where: "ISP, mobilie tīkli, mūsdienu operētājsistēmas (ieslēgts pēc noklusējuma), līdzās IPv4."
    },
    parts: [
      ["Duālais steks", "Ierīce vienlaikus darbina IPv4 un IPv6 stekus."],
      ["Tunelēšana", "IPv6 paketes iekapsulētas IPv4 paketēs."],
      ["Translēšana (NAT64)", "Tikai-IPv6 ierīces sazinās ar tikai-IPv4 ierīcēm."],
      ["Uniraide", "Identificē vienu interfeisu."],
      ["Multiraide", "Viena pakete daudziem adresātiem."],
      ["Kādamraide (anycast)", "Daudzām ierīcēm viena adrese; piegādā tuvākajai/pieejamākajai."],
      [, "Globālā uniraide, kā publiska IPv4 adrese."],
      [, "Lokālā kanāla adrese: obligāta katrai IPv6 ierīcei, maršrutētāji to nepārsūta."]
    ],
    numbers: [
      ["128 biti", "adreses garums (IPv4: 32)"],
      ["3,4 × 10^38", "iespējamās adreses"],
      [, "heksteti × 4 heksa cipari"],
      [, "uniraides kategorijas: GUA, LLA, atgriezeniskā, nenoteiktā, unikālā lokālā, iegultā IPv4"],
      ["1990. gadu sākums", "sākās darbs pie nākamās paaudzes IP"]
    ],
    traps: [
      "Sākuma nulles hekstetā drīkst atmest; beigu nulles NEDRĪKST.",
      ":: aizstāj VIENU nuļļu hekstetu virkni, un to drīkst lietot tikai vienreiz.",
      "IPv6 nav apraides. Veidi: uniraide, multiraide, kādamraide.",
      "IPv6 galvenei ir MAZĀK lauku nekā IPv4.",
      "Maršrutētāji nekad nepārsūta LLA."
    ],
    tree: {
      c: [
        { n: "Risina IPv4 problēmas", c: [{ n: "Adrešu izsīkums" }, { n: "Nav pilnīgas savienojamības (NAT)" }, { n: "Tīkla sarežģītība" }] },
        { n: "Uzlabojumi", c: [{ n: "128 bitu adreses" }, { n: "Vienkāršāka galvene" }, { n: "Nav vajadzīgs NAT" }] },
        { n: "Līdzāspastāvēšana", c: [{ n: "Duālais steks" }, { n: "Tunelēšana" }, { n: "Translēšana NAT64" }] },
        { n: "Pieraksts", c: [{ n: "8 heksteti" }, { n: "Atmet sākuma nulles" }, { n: ":: vienreiz nuļļu virknei" }] },
        { n: "Adrešu veidi", c: [{ n: "Uniraide", c: [, , { n: "Atgriezeniskā ::1" }, { n: "Nenoteiktā ::" }, { n: "Unikālā lokālā" }, { n: "Iegultā IPv4" }] }, { n: "Multiraide" }, { n: "Kādamraide" }] }
      ]
    },
    terms: [
      [, , "IPv4 un IPv6 darbināšana kopā."],
      [, , "IPv6 iekš IPv4."],
      [, , "NAT64 pārvērš starp v6 un v4."],
      [, , "Viena adrese daudzām ierīcēm, atbild tuvākā."],
      [, , "Maršrutējama internetā, kā publiska IPv4."],
      [, , "Tikai lokālajam kanālam."]
    ],
    questions: [
      { q: "Savieno IPv4/IPv6 līdzāspastāvēšanas metodi.", p: [["Duālais steks", "Ierīce vienlaikus darbina IPv4 un IPv6"], ["Tunelēšana", "IPv6 paketes tiek pārnestas IPv4 paketēs"], ["Translēšana (NAT64)", "Ļauj tikai-IPv6 ierīcēm sazināties ar tikai-IPv4 ierīcēm"]] },
      { q: "Cik gara ir IPv6 adrese?", o: ["128 biti", "32 biti", "64 biti", "48 biti"] },
      { q: "Īsākais pareizais adreses 2001:0db8:0000:0000:0000:0000:0000:0001 pieraksts?" },
      { q: "Dubultkols (::) vienā IPv6 adresē drīkst parādīties divreiz.", x: "Tikai vienreiz, citādi adrese būtu neviennozīmīga." },
      { q: "Kas ir kādamraides (anycast) adrese?", o: ["Viena adrese vairākām ierīcēm; paketes nonāk tuvākajā/pieejamākajā", "Adrese visām ierīcēm", "Atgriezeniskā adrese", "Adrese, kas mainās katru minūti"] },
      { q: "Kura adrese vajadzīga katrai IPv6 ierīcei, un maršrutētāji to nekad nepārsūta?", o: ["Lokālā kanāla (LLA)", "Globālā uniraide (GUA)", "Kādamraide", "Multiraide"] },
      { q: "Globālā uniraides adrese (GUA) IPv6 pasaulē atbilst...", o: ["Publiskai IPv4 adresei", "MAC adresei", "Atgriezeniskajai adresei", "Privātai 10.x adresei"] },
      { q: "Kas NAV viena no trim galvenajām IPv4 problēmām?", o: ["IPv4 nevar pārnest TCP", "Adrešu izsīkums", "Pilnīgas savienojamības trūkums NAT dēļ", "Pieaugoša tīkla sarežģītība"] },
      { q: "Cik hekstetu ir IPv6 adresē?" },
      { q: "Galvenais IPv6 adreses veids vai uniraides apakškategorija?", b: ["Galvenais veids", "Uniraides apakškategorija"], i: [["Uniraide"], ["Multiraide"], ["Kādamraide"], , ["Lokālā kanāla"], ["Atgriezeniskā"], ["Unikālā lokālā"]] },
      { q: "IPv6 galvenei ir vairāk lauku nekā IPv4 galvenei.", x: "IPv6 vienkāršoja galveni: mazāk lauku." },
      { q: "Pieraksti IPv6 atgriezenisko adresi īsākajā formā." },
      { q: "Kad sākās darbs pie nākamās IP paaudzes?", o: ["1990. gadu sākumā", "1980. gadu sākumā", "2010. gados", "1970. gados"] },
      { q: "Kurš ir derīgs adreses 2001:0db8:0000:0000:0001:0000:0000:0001 saīsinājums?", x: "Atļauts tikai viens ::; otru nuļļu virkni raksta kā 0:0." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  routing: {
    title: "IP maršrutēšana",
    tcpip: "Interneta",
    pdu: "Pakete",
    summary: "Maršrutētāji izmanto maršrutēšanas tabulas, lai sūtītu paketes pa labāko ceļu starp tīkliem.",
    anatomy: {
      what: "Ceļa noteikšana, pa kuru dati iet caur tīklu, parasti ar maršrutēšanas tabulām. To dara maršrutētājs, 3. slāņa iekārta.",
      why: "Galiekārtas tieši var sasniegt tikai savu tīklu. Lai sasniegtu citus tīklus, paketes jānodod no maršrutētāja uz maršrutētāju pa labāko maršrutu.",
      how: "Galiekārta sūta paketes attāliem tīkliem uz savu noklusējuma vārteju. Maršrutētājs meklē mērķa IP savā maršrutēšanas tabulā un pārsūta paketi pa labāko maršrutu. Maršrutus iestata manuāli (statiski) vai iemācās automātiski (dinamiskās maršrutēšanas protokoli).",
      where: "Mājas maršrutētāji, ISP tīkli, uzņēmumu WAN/LAN kodoli, viss internets."
    },
    parts: [
      ["Tieši pievienotie", "Tīkli, kas pievienoti paša maršrutētāja interfeisiem."],
      ["Attālie tīkli", "Tīkli, kas sasniedzami caur citiem maršrutētājiem."],
      ["Noklusētais maršruts", "Lieto, ja tabulā nav labāka maršruta."],
      ["Statiskā maršrutēšana", "Konfigurē manuāli: attālais tīkls + nākamais lēciens. Automātiski neatjaunojas."],
      ["Dinamiskā maršrutēšana", "Maršrutētāji apmainās ar maršrutiem un pielāgojas automātiski."],
      [, "Izmanto lēcienu skaitu, maks. 15 lēcieni, periodiski atjauninājumi."],
      [, "Open Shortest Path First, plaši lietots uzņēmumos; v2 IPv4, v3 arī IPv6."]
    ],
    numbers: [
      [, "maršrutēšanas tabulas ierakstu veidi"],
      [, "maksimālais lēcienu skaits RIP"],
      [, "veidi, kā iegūt maršrutus: statiski, dinamiski"]
    ],
    traps: [
      "Maršrutētāji lemj pēc MĒRĶA IP adreses.",
      "Statiskie maršruti NEREAĢĒ uz topoloģijas izmaiņām: der maziem tīkliem bez rezerves savienojumiem.",
      "RIP 15 lēcienu ierobežojuma dēļ tas neder lieliem tīkliem.",
      "OSPF mūsdienās lieto plašāk nekā RIP.",
      "Dinamiskie protokoli: atklāj attālos tīklus, uztur informāciju aktuālu, izvēlas labāko ceļu, atrod jaunu ceļu, ja kāds sabojājas."
    ],
    tree: {
      n: "IP maršrutēšana",
      c: [
        { n: "Iekārta: maršrutētājs (L3)" },
        { n: "Lēmums: mērķa IP" },
        { n: "Maršrutēšanas tabula", c: [{ n: "Tieši pievienotie" }, { n: "Attālie tīkli" }, { n: "Noklusētais maršruts" }] },
        { n: "Statiskā", c: [{ n: "Manuāli" }, { n: "Tīkls + nākamais lēciens" }, { n: "Mazi tīkli bez rezervēšanas" }] },
        { n: "Dinamiskā", c: [{ d: "lēcienu skaits, maks. 15" }, { d: "uzņēmumi, v3 atbalsta IPv6" }] }
      ]
    },
    terms: [
      [, , "Zināmo tīklu saraksts un kur tiem sūtīt paketes."],
      [, , "Nākamais maršrutētājs ceļā."],
      [, , "Manuāli konfigurēts maršruts."],
      [, , "Maršruti, kas iegūti ar maršrutēšanas protokoliem."],
      [, , "Maršrutētāju skaits ceļā (RIP metrika)."],
      [, , "Maršruts, ko lieto, ja nekas labāks neatbilst."]
    ],
    questions: [
      { q: "Savieno maršrutēšanas tabulas ierakstu.", p: [["Tieši pievienotais", "Tīkli, kas pievienoti paša maršrutētāja interfeisiem"], ["Attālais tīkls", "Tīkli, kas sasniedzami caur citiem maršrutētājiem"], ["Noklusētais maršruts", "Lieto, ja tabulā nav labāka maršruta"]] },
      { q: "Statiskā vai dinamiskā maršrutēšana?", b: ["Statiskā", "Dinamiskā"], i: [["Konfigurē manuāli"], ["Ietver nākamā lēciena adresi"], ["Neatjaunojas, mainoties topoloģijai"], ["Vislabāk maziem tīkliem bez rezervēšanas"], ["Atrod jaunu ceļu, ja kāds sabojājas"], ["Automātiski apmainās ar informāciju ar citiem maršrutētājiem"], ["RIP un OSPF"]] },
      { q: "Kādu metriku izmanto RIP?", o: ["Lēcienu skaitu", "Joslas platumu", "Aizturi", "Izmaksas pēc kabeļa kategorijas"] },
      { q: "Kāds ir RIP maksimālais lēcienu skaits?" },
      { q: "Kurš maršrutēšanas protokols mūsdienās plaši lietots uzņēmumu tīklos?" },
      { q: "OSPF sākotnējā versija atbalstīja tikai IPv4.", x: "Vēlākā versija (OSPFv3) pievienoja IPv6 atbalstu." },
      { q: "Galiekārta sūta paketi uz citu tīklu. Sakārto soļus.", o: ["Galiekārta redz, ka adresāts ir citā tīklā", "Galiekārta sūta paketi savai noklusējuma vārtejai", "Maršrutētājs meklē mērķa IP savā maršrutēšanas tabulā", "Maršrutētājs pārsūta paketi pa labāko maršrutu"] },
      { q: "Uz ko maršrutētājs skatās, lemjot, kur sūtīt paketi?", o: ["Mērķa IP adresi", "Avota MAC adresi", "Mērķa portu", "TTL"] },
      { q: "Ko nozīmē OSPF (angliski)?" },
      { q: "Kāpēc RIP neder lieliem tīkliem?", o: ["Tas atļauj ne vairāk kā 15 lēcienus", "Tas neatbalsta IPv4", "Tam vajag optiku", "Tas darbojas tikai komutatoros"] },
      { q: "Kurā OSI slānī notiek maršrutēšana?", o: ["3. slānī", "2. slānī", "4. slānī", "1. slānī"] },
      { q: "Statiskais maršruts ietver...", o: ["Attālā tīkla adresi un nākamā lēciena adresi", "Tikai MAC adresi", "DNS vārdu", "Porta numuru"] },
      { q: "Dinamiskās maršrutēšanas protokoli atklāj attālos tīklus automātiski." }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  tcp: {
    title: "TCP protokols",
    tcpip: "Transporta",
    pdu: "Segments",
    summary: "Uzticama, uz savienojumu orientēta piegāde ar secības numuriem, apstiprinājumiem un plūsmas vadību.",
    anatomy: {
      what: "Transmission Control Protocol: 4. (transporta) slāņa protokols, kas ir orientēts uz savienojumu. Tas pārnes apmēram 80% interneta datplūsmas.",
      why: "Dažiem datiem jāpienāk tieši tādiem, kādi tie nosūtīti (tīmekļa lapas, e-pasts). TCP nodrošina uzticamu piegādi, plūsmas vadību un pareizu secību.",
      how: "Tas sadala augstāko slāņu datus segmentos, atver sesiju ar trīsvirzienu rokasspiedienu (SYN, SYN-ACK, ACK), apstiprina saņemtos datus, atkārtoti sūta neapstiprinātos datus un sūta ar ātrumu, ko saņēmējs pieņem (loga izmērs). Savienojumu slēdz ar FIN + ACK.",
      where: "Tīmeklis (HTTP/HTTPS), e-pasts (SMTP), datņu pārsūtīšana (FTP), attālā piekļuve (SSH)."
    },
    parts: [
      ["Uzticama piegāde", "Apstrādā pazaudētus vai bojātus datus."],
      ["Plūsmas vadība", "Efektīvs datu ātrums: loga izmērs + MSS."],
      ["Secība", "Numurē segmentus, lai tos varētu salikt kopā."],
      ["Galvene (160 biti)", "Avota ports, mērķa ports, secības numurs, apstiprinājuma numurs, galvenes garums, rezervēts, vadības biti, loga izmērs, kontrolsumma, steidzamības rādītājs."],
      ["Trīsvirzienu rokasspiediens", "SYN → SYN-ACK → ACK."],
      ["Savienojuma slēgšana", "FIN, apstiprināts ar ACK."]
    ],
    numbers: [
      ["160 biti (20 B)", "TCP galvene"],
      [, "daļa no interneta datplūsmas"],
      ["1460 baiti", "tipiskais maksimālais segmenta izmērs (MSS)"],
      [, "rokasspiediena ziņojumi"]
    ],
    traps: [
      "TCP ir stingri viens sūtītājs, viens saņēmējs: NAV multiraides/apraides. Tāpēc DHCP izmanto UDP.",
      "Loga izmērs = cik baitu var nosūtīt, pirms jāgaida apstiprinājums; tas mainās dinamiski.",
      "MSS = lielākais segments, ko saņēmējs var pieņemt uzreiz (parasti 1460 B).",
      "Orientēts uz savienojumu = izveido sesiju un seko sarunai."
    ],
    tree: {
      c: [
        { n: "OSI L4, orientēts uz savienojumu" },
        { n: "Nodrošina", c: [{ n: "Uzticamu piegādi" }, { n: "Plūsmas vadību" }, { n: "Pareizu secību" }] },
        { n: "Kā", c: [{ n: "Apstiprina saņemtos datus" }, { n: "Atkārtoti sūta neapstiprinātos datus" }, { n: "Sūta saņēmēja ātrumā" }] },
        { n: "Sesija" },
        { n: "Plūsmas vadība", c: [{ n: "Loga izmērs" }] },
        { n: "Lieto: HTTP(S), SMTP, FTP, SSH" }
      ]
    },
    terms: [
      [, , "Transporta slāņa PDU."],
      [, , "SYN, SYN-ACK, ACK."],
      [, , "Sūtīšanas ātruma pielāgošana saņēmējam."],
      [, , "Segmentu numurēšana, lai tos saliktu pareizā secībā."],
      [, , "Saņēmējs apstiprina, ka dati pienākuši."],
      [, , "Baiti, ko drīkst nosūtīt, pirms vajadzīgs ACK."]
    ],
    questions: [
      { q: "Sakārto TCP trīsvirzienu rokasspiedienu." },
      { q: "Kuri ziņojumi slēdz TCP savienojumu?", o: ["FIN, uz ko atbild ar ACK", "SYN, uz ko atbild ar SYN-ACK", "Tikai RST", "GET, pēc tam POST"] },
      { q: "Savieno TCP funkciju.", p: [["Uzticama piegāde", "Apstrādā pazaudētus vai bojātus datus"], ["Plūsmas vadība", "Uztur efektīvu datu ātrumu starp ierīcēm"], ["Secība", "Numurē segmentus, lai atjaunotu sākotnējo secību"]] },
      { q: "Cik liela ir TCP galvene (bez opcijām)?", o: ["160 biti (20 baiti)", "8 baiti", "64 biti", "1500 baiti"] },
      { q: "Tipiskais maksimālais segmenta izmērs (MSS)?", o: ["1460 baiti", "64 baiti", "1518 baiti", "65535 baiti"] },
      { q: "Ko nosaka loga izmērs?", o: ["Cik baitu var nosūtīt, pirms jāgaida apstiprinājums", "Pārlūka loga izmēru", "Maksimālo lēcienu skaitu", "TCP galvenes garumu"] },
      { q: "TCP var sūtīt multiraides ziņojumus.", x: "TCP ir stingri viens pret vienu. Protokoli, kuriem vajag daudz saņēmēju (piem., DHCP), izmanto UDP." },
      { q: "Aptuveni cik lielu interneta datplūsmas daļu pārnes TCP?", o: ["Apmēram 80%", "Apmēram 20%", "Apmēram 50%", "100%"] },
      { q: "Kāpēc TCP sauc par orientētu uz savienojumu?", o: ["Tas izveido sesiju un seko sarunai", "Tam vajag kabeli", "Tas darbojas tikai LAN", "Tas izmanto MAC adreses"] },
      { q: "Vai šis lauks ir TCP galvenē?", b: ["Ir TCP galvenē", "Nav TCP galvenē"], i: [["Avota ports"], ["Secības numurs"], ["Apstiprinājuma numurs"], ["Loga izmērs"], ["Avota IP adrese"], ["TTL"], ["Mērķa MAC"]] },
      { q: "Kura lietotņu datplūsma parasti izmanto TCP?", o: ["E-pasts un tīmekļa lapas", "Tiešraides video zvani", "DHCP atklāšana", "RIP atjauninājumi"] },
      { q: "Ko nozīmē TCP (angliski)?" },
      { q: "Kas notiek ar neapstiprinātiem TCP datiem?", o: ["Tie tiek nosūtīti atkārtoti", "Tie tiek atmesti", "Tos nosūta ar UDP", "Tie tiek pārvērsti multiraidē"] },
      { q: "Kurā OSI slānī darbojas TCP?", o: ["4, transporta", "3, tīkla", "7, lietojumu", "2, kanāla"] }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  udp: {
    title: "UDP protokols",
    tcpip: "Transporta",
    pdu: "Datagramma",
    summary: "Ātra, bezsavienojuma, labākā mēģinājuma piegāde ar mazu 8 baitu galveni.",
    anatomy: {
      what: "User Datagram Protocol: labākā mēģinājuma (best-effort), bezsavienojuma transporta slāņa protokols. Tas ir vienkāršāks par TCP.",
      why: "Zema aizture. Tiešraides audio/video var paciest nelielus zudumus, bet ne aizkavi, un vienkāršiem pieprasījuma-atbildes protokoliem nav vajadzīga sesija.",
      how: "Nav sesijas izveides, nav rokasspiediena, netiek glabāts sarunas stāvoklis, nav secības (dati tiek izmantoti pienākšanas secībā) un nav atkārtotas sūtīšanas. Galvenē ir tikai 4 lauki pa 2 baitiem.",
      where: "Tiešraides video/multivide, vienkāršas pieprasījuma-atbildes lietotnes (DNS), lietotnes, kas pašas nodrošina uzticamību, DHCP, RIP."
    },
    parts: [
      ["Avota ports", "2 baiti, klients to izvēlas dinamiski."],
      ["Mērķa ports", "2 baiti, parasti labi zināms vai reģistrēts."],
      ["Garums", "2 baiti."],
      ["Kontrolsumma", "2 baiti."],
      ["Labi zināmie porti", "0-1023, izplatīti pakalpojumi."],
      ["Reģistrētie porti", "1024-49151, piešķir IANA."],
      ["Dinamiskie/privātie porti", "49152-65535, pagaidu/privātai lietošanai."]
    ],
    numbers: [
      ["8 baiti", "UDP galvene (4 lauki × 2 B)"],
      [, "labi zināmie porti"],
      [, "reģistrētie porti"],
      [, "dinamiskie / privātie porti"]
    ],
    traps: [
      "UDP nekad neveic atkārtotu sūtīšanu, nenumurē secību, neizveido sesiju.",
      "Ja secība ir svarīga, par to jāparūpējas pašai LIETOTNEI.",
      "DNS vaicājumiem izmanto UDP, bet starp DNS serveriem – TCP.",
      "RIP izmanto UDP, jo tas sūta apraidi, bet TCP atļauj tikai uniraidi.",
      "UDP plūdus ar nejaušiem portiem izmanto DDoS uzbrukumos."
    ],
    tree: {
      c: [
        { n: "OSI L4, bez savienojuma, labākā mēģinājuma" },
        { n: "Nav", c: [{ n: "Secības" }, { n: "Atkārtotas sūtīšanas" }, { n: "Sesijas / rokasspiediena" }] },
        { n: "Galvene 8 B", c: [{ n: "Avota ports" }, { n: "Mērķa ports" }, { n: "Garums" }, { n: "Kontrolsumma" }] },
        { n: "Der", c: [{ n: "Tiešraides video un audio" }, { n: "Pieprasījums-atbilde (DNS)" }, { n: "Lietotnes ar savu uzticamību" }] },
        { n: "Porti", c: [{ n: "Labi zināmie 0-1023" }, { n: "Reģistrētie 1024-49151" }, { n: "Dinamiskie 49152-65535" }] },
        { n: "Risks: UDP plūdu DDoS" }
      ]
    },
    terms: [
      [, , "Nav piegādes garantijas."],
      [, , "Sesija netiek izveidota."],
      [, , "UDP PDU."],
      [, , "0-1023."],
      [, , "1024-49151, piešķir IANA."],
      [, , "49152-65535, pagaidu."]
    ],
    questions: [
      { q: "TCP vai UDP?", i: [["Orientēts uz savienojumu"], ["Trīsvirzienu rokasspiediens"], ["Atkārtoti sūta pazaudētos segmentus"], ["Secības numurēšana"], ["Bez savienojuma"], ["Labākā mēģinājuma"], ["8 baitu galvene"], ["Ideāls tiešraides video"]] },
      { q: "Cik liela ir UDP galvene?", o: ["8 baiti", "20 baiti", "160 baiti", "64 baiti"], x: "4 lauki × 2 baiti." },
      { q: "Savieno portu diapazonu.", p: [["Labi zināmie"], ["Reģistrētie"], ["Dinamiskie / privātie"]] },
      { q: "Kurai kategorijai pieder ports 50000?", o: ["Dinamiskie / privātie", "Labi zināmie", "Reģistrētie", "Rezervēts DNS"] },
      { q: "UDP atkārtoti sūta segmentus, kas netika piegādāti." },
      { q: "Kāpēc tiešraides video labi der UDP?", o: ["Tam vajag zemu aizturi, un tas pacieš nelielus pakešu zudumus", "Tam vajag garantētu piegādi", "Tas izmanto multiraides MAC adreses", "Video nevar sadalīt segmentos"] },
      { q: "Kas piešķir reģistrētos portus konkrētiem pakalpojumiem?", o: [, , , "Interneta pakalpojumu sniedzējs (ISP)"] },
      { q: "Kā UDP var izmantot uzbrukumos?", o: ["DDoS: servera pārpludināšana ar UDP segmentiem uz nejaušiem portiem", "MAC tabulu zagšana", "Optisko kabeļu pārraušana", "DNS ierakstu tipu mainīšana"] },
      { q: "UDP lietotnei dati vajadzīgi pareizā secībā. Kas par to parūpējas?", o: ["Pati lietotne", "UDP", "IP", "Komutators"] },
      { q: "DNS parasti izmanto UDP. Kad tas izmanto TCP?", o: ["Starp DNS serveriem (un lielām atbildēm)", "Nekad", "Katram vaicājumam", "Tikai IPv6"] },
      { q: "Kāpēc RIP izmanto UDP?", o: ["Tas balstās uz apraidi, bet TCP atļauj tikai uniraidi", "Tam vajag uzticamu piegādi", "UDP ir lielākas galvenes", "Maršrutētāji neatbalsta TCP"] },
      { q: "Vai šis lauks ir UDP galvenē?", b: ["Ir UDP galvenē", "Nav UDP galvenē"], i: [["Avota ports"], ["Mērķa ports"], ["Garums"], ["Kontrolsumma"], ["Secības numurs"], ["Loga izmērs"], ["Apstiprinājuma numurs"]] },
      { q: "Kad sākas UDP saruna, avota ports tiek...", o: ["Izvēlēts dinamiski", "Vienmēr 53", "Vienmēr 80", "Tāds pats kā mērķa ports"] }
    ]
  }
});
