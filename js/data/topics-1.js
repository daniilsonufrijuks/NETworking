window.NET = window.NET || { topics: [] };

NET.topics.push(
  /* ------------------------------------------------------------------ 1 */
  {
    id: "osi",
    num: 1,
    title: "OSI & TCP/IP models",
    lv: "OSI, TCP/IP modeļi",
    abbr: "OSI",
    layers: [1, 2, 3, 4, 5, 6, 7],
    tcpip: "All 4 layers",
    pdu: "Data, Segment, Packet, Frame, Bits",
    video: "OSI model",
    summary: "Layered models that split network communication into smaller, well-defined jobs.",
    anatomy: {
      what: "OSI (Open Systems Interconnection) is a 7-layer reference model that categorises every part of network communication. TCP/IP (the 'Internet model') has 4 layers and is both a reference model and a real protocol suite.",
      why: "Networking is too complex to understand in one piece. Layers give each protocol well-defined input/output and interfaces to the layers above and below, so vendors can build compatible products.",
      how: "Each layer serves the layer above it and uses the services of the layer below. When sending, data travels down the layers (encapsulation); when receiving, it travels up (decapsulation).",
      where: "Network design, documentation, and especially troubleshooting ('is it a layer 1 cable problem or a layer 3 addressing problem?')."
    },
    parts: [
      ["7 Application (Lietojumu)", "Represents data to the user, e.g. HTTP, DNS."],
      ["6 Presentation (Prezentācijas)", "Formatting, encryption, compression."],
      ["5 Session (Sesijas)", "Opens, manages and closes sessions."],
      ["4 Transport (Transporta)", "Segments data, TCP/UDP, ports."],
      ["3 Network (Tīkla)", "IP addressing and routing."],
      ["2 Data Link (Kanāla)", "Frames, MAC addresses, switches."],
      ["1 Physical (Fiziskais)", "Bits as signals on cables/radio."]
    ],
    numbers: [
      ["7", "layers in OSI"],
      ["4", "layers in TCP/IP: Network Access, Internet, Transport, Application"],
      ["1980s", "TCP/IP model standardised (early 1980s)"]
    ],
    traps: [
      "OSI layers 5, 6, 7 are merged into ONE TCP/IP Application layer.",
      "OSI layers 1 and 2 are merged into the TCP/IP Network Access layer.",
      "IP (Internet layer) does NOT check that a packet arrived, it only forwards it in the right direction.",
      "OSI is only a reference model; TCP/IP is a reference model AND a protocol suite.",
      "IPv6 did not exist when TCP/IP was created: the suite keeps changing."
    ],
    mnemonic: "Bottom-up: Please Do Not Throw Sausage Pizza Away (Physical, Data Link, Network, Transport, Session, Presentation, Application).",
    tree: {
      n: "Network models",
      c: [
        {
          n: "OSI: 7 layers, reference model",
          c: [
            { n: "Upper layers (5-7)", c: [{ n: "Application" }, { n: "Presentation" }, { n: "Session" }] },
            { n: "Transport (4)" },
            { n: "Network (3)" },
            { n: "Lower layers (1-2)", c: [{ n: "Data Link" }, { n: "Physical" }] }
          ]
        },
        {
          n: "TCP/IP: 4 layers, protocol + reference model",
          c: [
            { n: "Application = OSI 5-7", d: "Represents data to the user" },
            { n: "Transport = OSI 4", d: "Communication between devices across networks" },
            { n: "Internet = OSI 3", d: "Best path (routing), IP" },
            { n: "Network Access = OSI 1-2", d: "Controls the physical hardware" }
          ]
        },
        {
          n: "Why layer?",
          c: [
            { n: "Easier to build new protocols" },
            { n: "Changes in one layer don't break others" },
            { n: "Multi-vendor interoperability / competition" },
            { n: "Common language for network functions" }
          ]
        }
      ]
    },
    terms: [
      ["Reference model", "References modelis", "Describes what each layer does, without being a concrete protocol."],
      ["Protocol model", "Protokolu modelis", "Contains a real protocol suite (like TCP/IP)."],
      ["Network Access layer", "Tīkla pieejas slānis", "TCP/IP layer controlling hardware; = OSI 1+2."],
      ["Internet layer", "Interneta slānis", "TCP/IP layer that chooses the best path; main protocol is IP."],
      ["Routing", "Maršrutēšana", "Choosing the best path for a packet."]
    ],
    related: ["encapsulation", "web-flow"],
    questions: [
      { t: "order", q: "Put the OSI layers in order from layer 1 (bottom) to layer 7 (top).", o: ["Physical", "Data Link", "Network", "Transport", "Session", "Presentation", "Application"], x: "Mnemonic: Please Do Not Throw Sausage Pizza Away." },
      { t: "match", q: "Match the OSI layer to its Latvian name.", p: [["Physical", "Fiziskais"], ["Data Link", "Kanāla"], ["Network", "Tīkla"], ["Session", "Sesijas"], ["Application", "Lietojumu"]] },
      { t: "mc", q: "How many layers does the TCP/IP model have?", o: ["4", "7", "5", "3"], a: 0, x: "Network Access, Internet, Transport, Application." },
      { t: "sort", q: "Which TCP/IP layer does each OSI layer belong to?", b: ["Application", "Transport", "Internet", "Network Access"], i: [["Session", 0], ["Presentation", 0], ["Application", 0], ["Transport", 1], ["Network", 2], ["Data Link", 3], ["Physical", 3]], x: "OSI 5-7 merge into Application; OSI 1-2 merge into Network Access." },
      { t: "mc", q: "Which TCP/IP layer's main job is choosing the best path (routing)?", o: ["Internet", "Transport", "Network Access", "Application"], a: 0, x: "The Internet layer routes packets; its main protocol is IP." },
      { t: "tf", q: "IP checks whether each packet actually reached its destination.", a: false, x: "IP only forwards packets in the right direction. Reliability is TCP's job." },
      { t: "tf", q: "TCP/IP is both a protocol model and a reference model.", a: true, x: "It contains a real protocol suite and can also describe layers, like OSI." },
      { t: "mc", q: "Which of these is NOT a benefit of a layered model?", o: ["It guarantees that data is never lost", "Products from different vendors can work together", "Changes in one layer don't unexpectedly affect other layers", "It gives a common language to describe network functions"], a: 0, x: "Layering is about structure and interoperability, not about guaranteeing delivery." },
      { t: "match", q: "Match each TCP/IP layer with its role.", p: [["Network Access", "Controls the physical devices that make up the network"], ["Internet", "Determines the best route through the network"], ["Transport", "Supports communication between devices and networks"], ["Application", "Represents data to the user"]] },
      { t: "type", q: "What does OSI stand for?", a: ["Open Systems Interconnection", "Open System Interconnection"], ph: "Open ...", x: "OSI = Open Systems Interconnection." },
      { t: "mc", q: "Which OSI layer number is the Transport layer?", o: ["4", "3", "5", "2"], a: 0 },
      { t: "mc", q: "Which protocol did NOT exist when the TCP/IP suite was first created?", o: ["IPv6", "IP", "TCP", "UDP"], a: 0, x: "The suite keeps evolving: IPv6 was added later." },
      { t: "mc", q: "Which two OSI layers form the TCP/IP Network Access layer?", o: ["Physical + Data Link", "Data Link + Network", "Network + Transport", "Session + Presentation"], a: 0 },
      { t: "mc", q: "When was the current TCP/IP model standardised?", o: ["Early 1980s", "Early 1990s", "Late 1960s", "2000s"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: "twisted-pair",
    num: 2,
    title: "Twisted-pair cables",
    lv: "Vītā pāra kabeļi",
    abbr: "UTP",
    layers: [1],
    tcpip: "Network Access",
    pdu: "Bits (electrical pulses)",
    video: "twisted pair cable",
    summary: "Copper cables with wire pairs twisted together: the most common network cable today.",
    anatomy: {
      what: "A type of copper cable where pairs of wires are twisted together. Two subtypes: UTP (Unshielded Twisted Pair, the most popular) and STP (Shielded Twisted Pair).",
      why: "Copper is cheap, easy to install and has low resistance to electric current.",
      how: "Data is sent as electrical pulses; a detector at the other end converts them back to data. The signal weakens (attenuates) with distance, so cables must not be longer than rated. Twisting a signal wire with the opposite-circuit wire cancels crosstalk.",
      where: "Connecting end devices (PCs, printers, APs) to switches and routers in a LAN, terminated with RJ-45 connectors."
    },
    parts: [
      ["UTP", "No shield. Relies only on the cancellation effect. Cheap, most common."],
      ["STP", "Metal shielding: better against noise, but more expensive and harder to install. Uses a special shielded connector."],
      ["RJ-45", "The connector at the end of UTP cables."],
      ["Categories (Cat 1-8)", "Higher category = faster data transfer."],
      ["EMI", "Electromagnetic interference from outside sources."],
      ["Crosstalk (Šķērsruna)", "Noise caused by signals in adjacent wires."]
    ],
    numbers: [
      ["1-8", "twisted-pair categories (higher = faster)"],
      ["2", "subtypes: UTP and STP"],
      ["2", "main interference sources: EMI and crosstalk"]
    ],
    traps: [
      "An improperly grounded STP shield acts like an ANTENNA and picks up unwanted signals.",
      "UTP has no shield at all; it fights noise only with twisting (cancellation).",
      "Against EMI: shielding + proper grounding. Against crosstalk: twisting the pairs.",
      "Copper signals get weaker with distance, so never exceed the rated length."
    ],
    tree: {
      n: "Twisted pair (copper)",
      c: [
        { n: "Types", c: [{ n: "UTP", d: "unshielded, RJ-45, most popular" }, { n: "STP", d: "shielded, pricier, must be grounded" }] },
        { n: "Signal", c: [{ n: "Electrical pulses" }, { n: "Weakens with distance (attenuation)" }] },
        { n: "Interference", c: [{ n: "EMI", d: "fix: shielding + grounding" }, { n: "Crosstalk", d: "fix: twisting pairs (cancellation)" }] },
        { n: "Reduce noise", c: [{ n: "Avoid EMI sources when routing cables" }, { n: "Choose the right cable type for the environment" }] },
        { n: "Categories 1-8", d: "higher category = higher speed" },
        { n: "OSI layer 1 (Physical)" }
      ]
    },
    terms: [
      ["Unshielded Twisted Pair", "Neekranēts vītā pāra kabelis", "Most common network media; uses cancellation only."],
      ["Shielded Twisted Pair", "Ekranēts vītā pāra kabelis", "Has metal shielding against noise."],
      ["Electromagnetic interference", "Elektromagnētiskā interference", "External signals disturbing data signals in copper."],
      ["Crosstalk", "Šķērsruna", "Noise from the magnetic fields of signals in neighbouring wires."],
      ["Cancellation effect", "Dzēšanas efekts", "Paired wires create opposite magnetic fields that cancel out."],
      ["Grounding", "Zemēšana", "Connecting the shield to earth so it can drain interference."]
    ],
    related: ["fiber", "wireless", "ethernet"],
    questions: [
      { t: "mc", q: "What is the most common networking media today?", o: ["UTP cable", "STP cable", "Single-mode fiber", "Coaxial cable"], a: 0 },
      { t: "match", q: "Match the term to its meaning.", p: [["EMI", "Outside signals that disturb data signals in copper"], ["Crosstalk", "Noise caused by signals in adjacent wires"], ["Cancellation", "Paired wires create opposite magnetic fields"], ["Shielding", "Metal wrapping that protects against EMI"]] },
      { t: "tf", q: "UTP cables are protected by a metal shield.", a: false, x: "The U means Unshielded: it relies only on the cancellation effect." },
      { t: "mc", q: "Which connector terminates a UTP cable?", o: ["RJ-45", "LC", "SC", "ST"], a: 0, x: "LC, SC and ST are fiber connectors." },
      { t: "mc", q: "What can happen if an STP cable is improperly grounded?", o: ["The shield acts like an antenna and picks up unwanted signals", "The cable becomes faster", "It turns into UTP", "Nothing, grounding is optional"], a: 0 },
      { t: "sort", q: "UTP or STP?", b: ["UTP", "STP"], i: [["Cheaper", 0], ["Most popular", 0], ["Relies only on cancellation", 0], ["Better protection against noise", 1], ["Harder to install", 1], ["Special shielded connector", 1]] },
      { t: "mc", q: "Why is copper used for network cables?", o: ["Cheap, easy to install, low resistance", "Immune to EMI", "Carries light with no loss", "Works over hundreds of km"], a: 0, x: "Immunity to EMI and long distance are fiber's strengths." },
      { t: "tf", q: "A higher twisted-pair category allows faster data transfer.", a: true, x: "Categories run from 1 to 8." },
      { t: "mc", q: "Twisted-pair categories are numbered from 1 to...", o: ["8", "5", "6", "10"], a: 0 },
      { t: "mc", q: "Which OSI layer do cables belong to?", o: ["Layer 1, Physical", "Layer 2, Data Link", "Layer 3, Network", "Layer 4, Transport"], a: 0 },
      { t: "mc", q: "In copper cables, data travels as...", o: ["Electrical pulses", "Light pulses", "Radio waves", "Sound waves"], a: 0 },
      { t: "mc", q: "Why must copper cables not exceed their rated length?", o: ["The signal gets weaker the further it travels", "Copper melts on long runs", "Switches block long cables", "It causes IP conflicts"], a: 0 },
      { t: "type", q: "What does UTP stand for?", a: ["Unshielded Twisted Pair"], ph: "U... T... P...", x: "UTP = Unshielded Twisted Pair." },
      { t: "mc", q: "How do twisted-pair cables fight crosstalk?", o: ["By twisting the signal wire with the wire of the opposite circuit", "By adding a fiber core", "By using RJ-45 connectors", "By increasing voltage"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: "fiber",
    num: 3,
    title: "Fiber-optic cables",
    lv: "Optiskie kabeļi",
    abbr: "FO",
    layers: [1],
    tcpip: "Network Access",
    pdu: "Bits (light pulses)",
    video: "fiber optic cable",
    summary: "Thin glass fibers that carry data as light: long distance, high bandwidth, immune to EMI.",
    anatomy: {
      what: "Cables made of flexible, very thin, transparent glass fibers (slightly thicker than a human hair) that act as waveguides for light.",
      why: "Longer distances and higher bandwidth than any other media, less signal loss, and complete immunity to EMI. Downside: more expensive than copper.",
      how: "Light pulses travel through the glass core. Single-mode (SMF) uses a tiny core and a laser for one focused beam; multimode (MMF) uses a larger core and LEDs, so light enters at many angles and spreads out (dispersion).",
      where: "Submarine cables, long-haul ISP links, enterprise backbones, and Fiber To The Home (FTTH)."
    },
    parts: [
      ["SMF (single-mode)", "Very small core, expensive laser, one beam, hundreds of km."],
      ["MMF (multimode)", "Larger core, cheap LEDs, up to 10 Gb/s over up to 550 m, used in LANs."],
      ["ST (Straight-Tip)", "One of the first fiber connectors."],
      ["SC (Subscriber Connector)", "Widely used in LANs and WANs."],
      ["LC Simplex", "Smaller version of SC."],
      ["Duplex Multimode LC", "Like LC simplex but duplex (two fibers)."]
    ],
    numbers: [
      ["550 m", "max MMF distance"],
      ["10 Gb/s", "MMF bandwidth"],
      ["100s of km", "SMF distance"],
      ["4", "uses: submarine, long-haul, enterprise, FTTH"]
    ],
    traps: [
      "MMF has MORE dispersion than SMF, so MMF can't be used as far. More dispersion = more signal loss.",
      "SMF = laser (expensive), MMF = LED (cheap).",
      "Fiber is fully immune to EMI; copper is not.",
      "Fiber is still layer 1 (Physical), exactly like copper."
    ],
    tree: {
      n: "Fiber optics",
      c: [
        { n: "Pros", c: [{ n: "Long distance" }, { n: "High bandwidth" }, { n: "Low attenuation" }, { n: "Immune to EMI" }] },
        { n: "Con: expensive" },
        { n: "Types", c: [{ n: "SMF", d: "small core, laser, long distance" }, { n: "MMF", d: "large core, LED, 550 m, 10 Gb/s, more dispersion" }] },
        { n: "Connectors", c: [{ n: "ST" }, { n: "SC" }, { n: "LC Simplex" }, { n: "Duplex Multimode LC" }] },
        { n: "Used in", c: [{ n: "Submarine" }, { n: "Long-haul" }, { n: "Enterprise backbone" }, { n: "FTTH" }] }
      ]
    },
    terms: [
      ["Single-mode fiber", "Vienmoda optiskā šķiedra", "Small core + laser; long distances."],
      ["Multimode fiber", "Daudzmodu optiskā šķiedra", "Larger core + LED; LAN distances."],
      ["Dispersion", "Dispersija", "Spreading of the light pulse; more dispersion = more signal loss."],
      ["Waveguide", "Viļņvads", "Structure that guides light with minimal loss."],
      ["Fiber to the home", "Optika līdz mājām", "Broadband connection for homes and small businesses."]
    ],
    related: ["twisted-pair", "wireless"],
    questions: [
      { t: "sort", q: "SMF or MMF?", b: ["SMF", "MMF"], i: [["Laser light source", 0], ["Very small core", 0], ["Hundreds of kilometres", 0], ["LED light source", 1], ["Larger core", 1], ["Up to 550 m", 1], ["More dispersion", 1]] },
      { t: "tf", q: "Fiber-optic cables are completely immune to EMI.", a: true },
      { t: "mc", q: "What bandwidth can MMF reach?", o: ["Up to 10 Gb/s", "Up to 10 Mb/s", "Up to 1 Tb/s", "Up to 100 Mb/s"], a: 0 },
      { t: "mc", q: "What does a larger amount of dispersion mean?", o: ["Greater signal loss", "Higher speed", "Less EMI", "Cheaper cable"], a: 0, x: "That's why MMF (more dispersion) can't go as far as SMF." },
      { t: "match", q: "Match the fiber connector.", p: [["ST", "One of the first connectors used (Straight-Tip)"], ["SC", "Subscriber Connector, common in LAN and WAN"], ["LC Simplex", "A smaller version of SC"], ["Duplex Multimode LC", "LC that uses a duplex connection"]] },
      { t: "match", q: "Match the fiber use case.", p: [["Submarine", "Reliable links under the ocean"], ["Long-haul", "ISP links between cities and countries"], ["Enterprise", "Backbone connecting company infrastructure"], ["FTTH", "Broadband to homes and small businesses"]] },
      { t: "mc", q: "Why is fiber used less often than copper?", o: ["It is more expensive", "It is slower", "It suffers from crosstalk", "It only works wirelessly"], a: 0 },
      { t: "mc", q: "How thick is a glass fiber?", o: ["Slightly thicker than a human hair", "About 1 cm", "Same as a pencil", "Thinner than an atom"], a: 0 },
      { t: "type", q: "Abbreviation for single-mode fiber?", a: ["SMF"], ph: "3 letters", x: "SMF = Single-Mode Fiber, MMF = Multimode Fiber." },
      { t: "mc", q: "Which fiber type is especially popular in LANs and why?", o: ["MMF, because LEDs are very cheap", "SMF, because lasers are cheap", "SMF, because of high dispersion", "MMF, because it reaches 500 km"], a: 0 },
      { t: "tf", q: "SMF is used for transmission over several hundred kilometres.", a: true },
      { t: "mc", q: "How does light enter an MMF cable?", o: ["At many different angles", "As a single straight beam", "As electrical pulses", "As radio waves"], a: 0 },
      { t: "mc", q: "Which OSI layer is fiber cabling?", o: ["Physical (1)", "Data Link (2)", "Network (3)", "Presentation (6)"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: "wireless",
    num: 4,
    title: "Wireless LANs",
    lv: "Bezvadu lokālie tīkli",
    abbr: "WiFi",
    layers: [1, 2],
    tcpip: "Network Access",
    pdu: "Bits (radio) / Frames (802.11)",
    video: "wifi wireless",
    summary: "Data over electromagnetic waves (radio/microwave): the most mobile media.",
    anatomy: {
      what: "Networks that carry data with electromagnetic waves on radio or microwave frequencies. WLAN is the most common wireless network type.",
      why: "Maximum mobility: it is now the main way users connect to home and work networks.",
      how: "Standards define data encoding into radio signals, how signals are received and decoded, frequency and transmit power, and antenna design. Wi-Fi uses CSMA/CA (collision avoidance) and works half-duplex: one device transmits at a time.",
      where: "Homes, offices, public hotspots, personal devices (Bluetooth), IoT/sensors (Zigbee), metropolitan access (WiMAX)."
    },
    parts: [
      ["Wi-Fi (IEEE 802.11)", "WLAN technology, uses CSMA/CA, only certified devices."],
      ["Bluetooth (IEEE 802.15)", "Personal area network, device pairing, up to 100 m."],
      ["Zigbee (IEEE 802.15.4)", "Low data rate, low power, long battery life, short range."],
      ["WiMAX (IEEE 802.16)", "Worldwide Interoperability for Microwave Access."],
      ["Wireless access point (AP)", "Concentrates wireless signals and connects to the wired (copper/fiber) network."],
      ["Wireless NIC", "Adapter that lets a host talk to the wireless network."]
    ],
    numbers: [
      ["4", "limitations: coverage, interference, security, shared medium"],
      ["2.4 GHz", "channels overlap: must be configured not to"],
      ["5 GHz", "channels do not overlap"],
      ["100 m", "Bluetooth range (up to)"]
    ],
    traps: [
      "Wi-Fi uses CSMA/CA (Avoidance). Classic Ethernet uses CSMA/CD (Detection).",
      "WLAN is half-duplex: a shared medium, one device sends/receives at a time.",
      "Wireless standards cover BOTH layer 1 (physical) and layer 2 (data link).",
      "Copper and fiber are still the most popular choice for device-to-device (infrastructure) connections.",
      "A home 'router' is really a router + switch + wireless AP in one box.",
      "Main wireless security techniques: authentication and encryption."
    ],
    tree: {
      n: "Wireless LAN",
      c: [
        { n: "Medium: radio / microwave" },
        { n: "Limitations", c: [{ n: "Coverage area" }, { n: "Interference" }, { n: "Security" }, { n: "Shared medium (half-duplex)" }] },
        { n: "Standards (L1 + L2)", c: [{ n: "Wi-Fi 802.11", d: "CSMA/CA" }, { n: "Bluetooth 802.15" }, { n: "Zigbee 802.15.4" }, { n: "WiMAX 802.16" }] },
        { n: "Channels", c: [{ n: "2.4 GHz overlap" }, { n: "5 GHz no overlap" }] },
        { n: "Devices", c: [{ n: "Wireless AP" }, { n: "Wireless NIC" }, { n: "Home router = router + switch + AP" }] },
        { n: "Security", c: [{ n: "Authentication" }, { n: "Encryption" }] }
      ]
    },
    terms: [
      ["Access point", "Bezvadu piekļuves punkts", "Joins wireless clients to the wired network."],
      ["Half-duplex", "Pus-duplekss", "Only one device can send at a time."],
      ["CSMA/CA", "Nesējkontroles daudzpiekļuve ar sadursmju novēršanu", "Wi-Fi method that avoids collisions."],
      ["Channel", "Kanāls", "Numbered slice of a frequency band."],
      ["Authentication", "Autentifikācija", "Proving who you are before joining."],
      ["Encryption", "Šifrēšana", "Scrambling data so eavesdroppers can't read it."]
    ],
    related: ["twisted-pair", "fiber", "ethernet", "security"],
    questions: [
      { t: "match", q: "Match the wireless standard with its IEEE number.", p: [["Wi-Fi", "802.11"], ["Bluetooth", "802.15"], ["Zigbee", "802.15.4"], ["WiMAX", "802.16"]] },
      { t: "mc", q: "Which access method does Wi-Fi use?", o: ["CSMA/CA", "CSMA/CD", "Token passing", "Full-duplex switching"], a: 0, x: "CA = Collision Avoidance." },
      { t: "mc", q: "In which duplex mode do WLANs operate?", o: ["Half-duplex", "Full-duplex", "Simplex", "Triple-duplex"], a: 0, x: "The medium is shared: one device sends or receives at a time." },
      { t: "mc", q: "Which is NOT one of the 4 main limitations of wireless media?", o: ["Requires RJ-45 connectors", "Coverage area", "Interference", "Shared medium"], a: 0, x: "The 4 limits: coverage, interference, security, shared medium." },
      { t: "mc", q: "In which band do channels NOT overlap?", o: ["5 GHz", "2.4 GHz", "Both overlap", "Neither has channels"], a: 0 },
      { t: "mc", q: "Zigbee is best suited for...", o: ["Low-power devices that need a long battery life", "Long-haul ISP links", "Gigabit LAN backbones", "Undersea cables"], a: 0 },
      { t: "mc", q: "Up to what distance can Bluetooth send data?", o: ["100 m", "10 km", "1 m", "550 m"], a: 0 },
      { t: "mc", q: "What are the two main wireless security techniques?", o: ["Authentication and encryption", "Shielding and grounding", "Twisting and cancellation", "NAT and DHCP"], a: 0 },
      { t: "tf", q: "Wireless standards apply to both the physical and the data link layer.", a: true },
      { t: "mc", q: "A typical home 'router' combines which functions?", o: ["Router, switch and wireless access point", "Only a router", "Modem and fiber splitter", "DNS and web server"], a: 0 },
      { t: "tf", q: "Wireless has replaced copper and fiber as the most popular way to connect network devices to each other.", a: false, x: "Copper and fiber are still the most popular choice for those connections." },
      { t: "match", q: "Match the device.", p: [["Wireless AP", "Concentrates wireless signals and connects to the cabled network"], ["Wireless NIC", "Lets a host communicate over the wireless network"], ["Home router", "Router + switch + wireless AP in one"]] },
      { t: "mc", q: "Which of these is NOT something wireless standards define?", o: ["Which web browser to use", "Encoding data into radio signals", "Frequency and transmit power", "Antenna design"], a: 0 },
      { t: "type", q: "IEEE standard number for Wi-Fi?", a: ["802.11", "ieee 802.11"], ph: "802.xx", x: "Wi-Fi = IEEE 802.11." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: "numbers",
    num: 5,
    title: "Number systems",
    lv: "Skaitīšanas sistēmas",
    abbr: "01",
    layers: [2, 3],
    tcpip: "Used by Internet + Network Access addressing",
    pdu: "-",
    video: "binary hexadecimal",
    summary: "Decimal for humans, binary for devices, hexadecimal for IPv6 and MAC addresses.",
    anatomy: {
      what: "Decimal (base 10, digits 0-9), binary (base 2, digits 0 and 1) and hexadecimal (base 16, digits 0-9 and A-F).",
      why: "Devices can't represent decimal directly: they work with on/off states (current, light). Hosts, servers and network devices use binary addressing, so you must read addresses in binary.",
      how: "Positional values: each binary place is a power of 2 (128 64 32 16 8 4 2 1 in an octet). Each hex digit is exactly 4 bits.",
      where: "IPv4 = 32 bits in 4 octets (binary/decimal). IPv6 (128 bits) and Ethernet MAC addresses are written in hexadecimal."
    },
    parts: [
      ["Decimal", "Base 10, used by humans."],
      ["Binary", "Base 2, used by devices and IPv4 addresses."],
      ["Hexadecimal", "Base 16, used for IPv6 and MAC addresses."],
      ["Octet", "8 bits, values 0-255. IPv4 has 4 octets."],
      ["Hextet", "Unofficial name for 16 bits = 4 hex digits; IPv6 has 8."]
    ],
    numbers: [
      ["8", "bits in an octet"],
      ["0-255", "range of one octet"],
      ["32", "bits in IPv4 (4 octets)"],
      ["128", "bits in IPv6 = 32 hex digits"],
      ["4", "bits per hex digit; 16 bits per hextet"]
    ],
    traps: [
      "Binary digits are 0 and 1 (not 1 and 2).",
      "Octet weights left to right: 128, 64, 32, 16, 8, 4, 2, 1.",
      "A hextet is 16 bits (4 hex digits), not 8.",
      "Hex A=10, B=11, C=12, D=13, E=14, F=15."
    ],
    tree: {
      n: "Number systems",
      c: [
        { n: "Decimal (base 10)", d: "humans" },
        { n: "Binary (base 2)", c: [{ n: "Octet = 8 bits (0-255)" }, { n: "IPv4 = 32 bits = 4 octets" }] },
        { n: "Hexadecimal (base 16)", c: [{ n: "1 hex digit = 4 bits" }, { n: "Hextet = 16 bits" }, { n: "IPv6 = 128 bits = 32 hex digits" }, { n: "MAC addresses" }] }
      ]
    },
    terms: [
      ["Octet", "Oktets", "Group of 8 bits."],
      ["Hextet", "Heksadets / hekstets", "Group of 16 bits = 4 hex digits."],
      ["Binary", "Binārā sistēma", "Base 2."],
      ["Hexadecimal", "Heksadecimālā sistēma", "Base 16."],
      ["Bit", "Bits", "A single 0 or 1."]
    ],
    related: ["ipv4", "ipv6", "ethernet"],
    questions: [
      { t: "type", q: "Write 192 in 8-bit binary.", a: ["11000000"], ph: "8 bits", x: "128 + 64 = 192 → 11000000." },
      { t: "type", q: "Convert 10101010 to decimal.", a: ["170"], ph: "decimal", x: "128 + 32 + 8 + 2 = 170." },
      { t: "mc", q: "How many bits are in an octet?", o: ["8", "4", "16", "32"], a: 0 },
      { t: "mc", q: "What is the largest value of one octet?", o: ["255", "256", "128", "999"], a: 0 },
      { t: "mc", q: "How many bits does one hexadecimal digit represent?", o: ["4", "8", "2", "16"], a: 0 },
      { t: "mc", q: "How many hexadecimal digits make up a full IPv6 address?", o: ["32", "8", "16", "128"], a: 0, x: "128 bits / 4 bits per digit = 32." },
      { t: "mc", q: "A hextet is how many bits?", o: ["16", "8", "4", "6"], a: 0 },
      { t: "match", q: "Match the term.", p: [["Decimal", "Base 10"], ["Binary", "Base 2"], ["Hexadecimal", "Base 16"], ["Octet", "8 bits"], ["Hextet", "16 bits"]] },
      { t: "type", q: "Hex F in decimal?", a: ["15"], ph: "decimal" },
      { t: "type", q: "Write 255 in binary.", a: ["11111111"], ph: "8 bits" },
      { t: "mc", q: "Hexadecimal is used in networking to write...", o: ["IPv6 and MAC addresses", "IPv4 addresses", "Port numbers", "Cable categories"], a: 0 },
      { t: "order", q: "Order the bit weights of an octet from left to right.", o: ["128", "64", "32", "16", "8", "4", "2", "1"] },
      { t: "type", q: "Convert 11110000 to decimal.", a: ["240"], ph: "decimal", x: "128 + 64 + 32 + 16 = 240." },
      { t: "mc", q: "How many bits are in an IPv4 address?", o: ["32", "64", "128", "48"], a: 0 },
      { t: "type", q: "Decimal 10 in hexadecimal?", a: ["A", "0A", "0xA"], ph: "hex" }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: "ethernet",
    num: 6,
    title: "Ethernet protocol",
    lv: "Ethernet protokols",
    abbr: "ETH",
    layers: [1, 2],
    tcpip: "Network Access",
    pdu: "Frame",
    video: "ethernet",
    summary: "The main wired LAN technology: frames, MAC addresses and the LLC/MAC sublayers.",
    anatomy: {
      what: "One of the two LAN technologies used today (the other is WLAN). Runs over twisted pair, coaxial and fiber cables at 10 Mb/s up to 100 Gb/s.",
      why: "It gives every device on a LAN a frame format and a hardware (MAC) address so frames reach the correct device.",
      how: "The data link layer is split into LLC (IEEE 802.2), which identifies the layer 3 protocol so IPv4 and IPv6 can share one interface, and MAC (IEEE 802.3), which handles encapsulation, addressing, error detection and media access.",
      where: "Every wired LAN: PCs to switches, switches to routers, data centres."
    },
    parts: [
      ["LLC sublayer (802.2)", "Talks to upper-layer software; marks which L3 protocol is in the frame."],
      ["MAC sublayer (802.3)", "Encapsulation, frame addressing, error detection, media access."],
      ["Frame fields", "Preamble, Destination MAC, Source MAC, Type, Data, FCS (checksum)."],
      ["MAC address", "48 bits = two 3-byte halves: OUI (vendor) + vendor-assigned part."],
      ["CSMA/CD", "Collision detection for half-duplex shared media."],
      ["Timing", "Slot time, interframe gap, backoff time."]
    ],
    numbers: [
      ["64 bytes", "minimum frame size"],
      ["1518 bytes", "maximum frame size"],
      ["10 Mb/s … 100 Gb/s", "Ethernet speeds (10, 100, 1000, 10G, 40G, 100G)"],
      ["48 bits / 6 bytes", "MAC address (3 + 3 bytes)"]
    ],
    traps: [
      "Frames smaller than 64 bytes or larger than 1518 bytes are dropped automatically.",
      "Modern switched Ethernet is full-duplex, so CSMA/CD is NOT needed.",
      "History: one shared cable (bus) → hubs → switches (today).",
      "LLC = 802.2, MAC = 802.3. Don't swap them.",
      "The OUI (first 3 bytes) contains the broadcast/multicast bit and the locally-administered bit."
    ],
    tree: {
      n: "Ethernet",
      c: [
        { n: "OSI layers 1 + 2" },
        { n: "Media: twisted pair, coax, fiber" },
        { n: "Sublayers", c: [{ n: "LLC (802.2)", d: "identifies L3 protocol" }, { n: "MAC (802.3)", d: "addressing, error detection, access" }] },
        { n: "Frame (64-1518 B)", c: [{ n: "Preamble" }, { n: "Dest MAC" }, { n: "Source MAC" }, { n: "Type" }, { n: "Data" }, { n: "FCS" }] },
        { n: "MAC address", c: [{ n: "OUI (3 B)" }, { n: "Vendor-assigned (3 B)" }] },
        { n: "Access", c: [{ n: "CSMA/CD (half-duplex)" }, { n: "Slot time, interframe gap, backoff" }] },
        { n: "Traffic types", c: [{ n: "Unicast 1→1" }, { n: "Broadcast 1→all" }, { n: "Multicast 1→group" }] }
      ]
    },
    terms: [
      ["Logical Link Control", "Loģiskā posma vadība", "Upper data link sublayer, IEEE 802.2."],
      ["Media Access Control", "Mēdijpiekļuves vadība", "Lower data link sublayer, IEEE 802.3."],
      ["Frame", "Kadrs", "Layer 2 PDU."],
      ["Unicast", "Uniraide", "One sender, one receiver."],
      ["Broadcast", "Apraide", "One sender, all receivers."],
      ["Multicast", "Multiraide", "One sender, a specific group."],
      ["Backoff time", "Atkāpes laiks", "Wait before retransmitting after a collision."],
      ["Interframe gap", "Starpkadru atstarpe", "Time between frames."],
      ["Slot time", "Slota laiks", "Minimum transmission time."]
    ],
    related: ["switching", "twisted-pair", "encapsulation"],
    questions: [
      { t: "order", q: "Order the fields of an Ethernet frame from start to end.", o: ["Preamble", "Destination MAC", "Source MAC", "Type", "Data", "FCS (checksum)"] },
      { t: "mc", q: "What is the minimum Ethernet frame size?", o: ["64 bytes", "46 bytes", "128 bytes", "1500 bytes"], a: 0 },
      { t: "mc", q: "What is the maximum (standard) Ethernet frame size?", o: ["1518 bytes", "1500 bytes", "9000 bytes", "64 KB"], a: 0 },
      { t: "match", q: "Match the Ethernet timing term.", p: [["Slot time", "Minimum transmission time"], ["Interframe gap", "Time between frame transmissions"], ["Backoff time", "Wait time before retransmitting after a collision"]] },
      { t: "match", q: "Match the communication type.", p: [["Unicast", "One sender → one receiver"], ["Broadcast", "One sender → everyone"], ["Multicast", "One sender → a specific group"]] },
      { t: "mc", q: "On which OSI layers does Ethernet work?", o: ["Physical and Data Link", "Only Data Link", "Network and Transport", "Data Link and Network"], a: 0 },
      { t: "tf", q: "Modern switched, full-duplex Ethernet still needs CSMA/CD.", a: false, x: "Switches support full-duplex, so collisions don't happen." },
      { t: "mc", q: "How big is a MAC address?", o: ["48 bits (6 bytes)", "32 bits (4 bytes)", "128 bits", "64 bits"], a: 0 },
      { t: "mc", q: "What are the first 3 bytes of a MAC address called?", o: ["OUI (Organizationally Unique Identifier)", "FCS", "Preamble", "Host ID"], a: 0 },
      { t: "mc", q: "What happens to a 1600-byte standard Ethernet frame?", o: ["It is dropped as invalid", "It is split into two frames", "It is sent normally", "It is converted to IPv6"], a: 0 },
      { t: "order", q: "Order the evolution of Ethernet LANs.", o: ["One shared cable (bus)", "Hubs", "Switches"] },
      { t: "sort", q: "LLC or MAC sublayer?", b: ["LLC", "MAC"], i: [["Defined by IEEE 802.2", 0], ["Lets IPv4 and IPv6 share one interface", 0], ["Talks to upper-layer network software", 0], ["Defined by IEEE 802.3", 1], ["Frame addressing", 1], ["Error detection", 1], ["Access to the medium", 1]] },
      { t: "mc", q: "What does CSMA/CD stand for?", o: ["Carrier Sense Multiple Access with Collision Detection", "Carrier Signal Media Access / Collision Delay", "Cable Switch Multiple Access / Cable Data", "Collision Sense Multi Address / Carrier Detect"], a: 0 },
      { t: "mc", q: "Which medium is NOT used by Ethernet?", o: ["Radio waves", "Twisted pair", "Coaxial cable", "Fiber optic"], a: 0, x: "Radio is the WLAN (802.11) world." }
    ]
  }
);
