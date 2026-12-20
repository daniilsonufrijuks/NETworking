window.NET = window.NET || { topics: [] };

(() => {
  const LV = NET.locale("lv");

  Object.assign(LV.units, {
    foundations: {
      title: "Pamati",
      desc: "Modeļi, uz kuriem balstās visas pārējās tēmas, un skaitīšanas sistēmas, kurās pieraksta adreses."
    },
    physical: {
      title: "Fiziskais slānis: datu nesēji",
      desc: "Kā biti fiziski ceļo: pa varu, gaismā un radioviļņos."
    },
    datalink: {
      title: "Kanāla slānis: Ethernet",
      desc: "Kadri, MAC adreses un kā komutatori pārvieto kadrus LAN iekšienē."
    },
    network: {
      title: "Tīkla slānis: IP un maršrutēšana",
      desc: "Loģiskā adresācija un ceļa izvēle starp tīkliem."
    },
    transport: {
      title: "Transporta slānis",
      desc: "Uzticama pret ātru piegādi starp lietotnēm: TCP un UDP."
    },
    application: {
      title: "Lietojumu slānis",
      desc: "Protokoli, ar kuriem tieši sazinās lietotāji un programmas."
    },
    together: {
      title: "Viss kopā",
      desc: "Seko datiem lejup un augšup pa slāņiem un cauri īstai tīmekļa lapas ielādei."
    },
    ops: {
      title: "Iekārtas un drošība",
      desc: "Cisco iekārtu konfigurēšana un tīkla aizsardzība."
    }
  });

  Object.assign(LV.layers, {
    7: {
      name: "Lietojumu",
      tcpip: "Lietojumu",
      pdu: "Dati",
      role: "Saskarne starp lietotāja programmām un tīklu.",
      devices: ["Galiekārtas", "Serveri"],
      address: "Domēnu vārdi, URL"
    },
    6: {
      name: "Prezentācijas",
      tcpip: "Lietojumu",
      pdu: "Dati",
      role: "Formatē, šifrē un saspiež datus (piem., TLS šifrēšana).",
      protocols: ["TLS (šifrēšana)"],
      devices: ["Galiekārtas"]
    },
    5: {
      name: "Sesijas",
      tcpip: "Lietojumu",
      pdu: "Dati",
      role: "Atver, pārvalda un slēdz sarunas starp lietotnēm.",
      protocols: ["Sesiju izveide / slēgšana"],
      devices: ["Galiekārtas"]
    },
    4: {
      name: "Transporta",
      tcpip: "Transporta",
      pdu: "Segments (TCP) / Datagramma (UDP)",
      role: "Sadala datus segmentos un piegādā tos starp lietotnēm, izmantojot portus.",
      devices: ["Galiekārtas", "Ugunsmūri (portu filtrēšana)"],
      address: "Portu numuri"
    },
    3: {
      name: "Tīkla",
      tcpip: "Interneta",
      pdu: "Pakete",
      role: "Loģiskā adresācija un maršrutēšana: labākā ceļa izvēle.",
      devices: ["Maršrutētājs"],
      address: "IP adreses"
    },
    2: {
      name: "Kanāla",
      tcpip: "Tīkla piekļuves",
      pdu: "Kadrs",
      role: "Kadri, MAC adresācija un piekļuve datu nesējam viena LAN ietvaros.",
      devices: ["Komutators", "Tilts", "Tīkla karte (NIC)", "Bezvadu piekļuves punkts"],
      address: "MAC adreses"
    },
    1: {
      name: "Fiziskais",
      tcpip: "Tīkla piekļuves",
      pdu: "Biti",
      role: "Pārvērš bitus elektriskos impulsos, gaismā vai radioviļņos.",
      protocols: ["UTP/STP", "Optika SMF/MMF", "Radio"],
      devices: ["Kabeļi", "Centrmezgls (hub)", "Savienotāji", "Tīkla karte (NIC)"]
    }
  });
})();
