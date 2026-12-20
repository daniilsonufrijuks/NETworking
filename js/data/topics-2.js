window.NET = window.NET || { topics: [] };

NET.topics.push(
  /* ------------------------------------------------------------------ 7 */
  {
    id: "switching",
    num: 7,
    title: "Ethernet switching",
    lv: "Ethernet komutēšana",
    abbr: "SW",
    layers: [2],
    tcpip: "Network Access",
    pdu: "Frame",
    video: "network switch",
    summary: "How switches learn MAC addresses and forward frames, and why we split collision domains.",
    anatomy: {
      what: "Forwarding Ethernet frames based on MAC addresses, using bridges and switches. A switch is a bridge with many ports (even dozens).",
      why: "A bigger Ethernet segment means a bigger collision domain: more collisions and less efficiency. Bridges and switches split the network into smaller collision domains. On a switch, every port is its own collision domain.",
      how: "The switch LEARNS the source MAC + incoming port into its MAC (CAM) table. It then looks up the destination MAC: if known, it forwards out that port; if unknown (unknown unicast), it floods out all ports except the one the frame came in on.",
      where: "Every LAN: access switches for PCs, distribution/core switches in enterprises."
    },
    parts: [
      ["Bridge", "Splits one collision domain into two; checks its MAC table."],
      ["Switch", "Multi-port bridge; each port is a separate collision domain."],
      ["MAC / CAM table", "MAC address ↔ port. Entries kept 5 minutes by default."],
      ["Store-and-forward", "Receives the whole frame and checks the CRC. Needed for QoS."],
      ["Cut-through: fast-forward", "Forwards as soon as the destination MAC is read. Lowest latency."],
      ["Cut-through: fragment-free", "Checks the first 64 bytes, a compromise."],
      ["Port-based memory", "Frames wait in per-port queues."],
      ["Shared memory", "All frames go into one common buffer."]
    ],
    numbers: [
      ["5 min", "default MAC table entry lifetime"],
      ["64 bytes", "checked by fragment-free switching"],
      ["2", "Cisco forwarding methods: store-and-forward, cut-through"]
    ],
    traps: [
      "The switch learns from the SOURCE MAC, and forwards based on the DESTINATION MAC.",
      "Unknown unicast → flood out all ports EXCEPT the incoming port.",
      "Cut-through does no full error checking; store-and-forward does (CRC).",
      "Fragment-free looks at the first 64 bytes because most errors/collisions happen there.",
      "MAC table = CAM table."
    ],
    tree: {
      n: "Ethernet switching",
      c: [
        { n: "Why: smaller collision domains" },
        { n: "Devices", c: [{ n: "Bridge", d: "1 domain → 2" }, { n: "Switch", d: "1 domain per port" }] },
        { n: "MAC (CAM) table", c: [{ n: "Learn: source MAC + port" }, { n: "Known destination → forward" }, { n: "Unknown unicast → flood" }, { n: "Aging: 5 min" }] },
        { n: "Forwarding methods", c: [{ n: "Store-and-forward", d: "whole frame + CRC" }, { n: "Cut-through", c: [{ n: "Fast-forward", d: "lowest latency" }, { n: "Fragment-free", d: "first 64 bytes" }] }] },
        { n: "Buffering", c: [{ n: "Port-based memory" }, { n: "Shared memory" }] }
      ]
    },
    terms: [
      ["Collision domain", "Sadursmju domēns", "Area where frames can collide."],
      ["Bridge", "Tilts", "Splits a collision domain in two."],
      ["Switch", "Komutators", "Multi-port bridge."],
      ["Store-and-forward", "Uzkrājnosūtes komutēšana", "Wait for the full frame, check CRC, then forward."],
      ["Cut-through", "Caurtekas komutēšana", "Forward before the full frame arrives."],
      ["Fragment-free", "Bezfragmentu komutēšana", "Check only the first 64 bytes."],
      ["Cyclic redundancy check", "Cikliskā redundances pārbaude", "Error-detection test on the frame."],
      ["Shared memory", "Dalītā atmiņa", "Common buffer for all frames."]
    ],
    related: ["ethernet", "cisco-ios"],
    questions: [
      { t: "order", q: "Order what a switch does when a frame arrives.", o: ["Receive the frame on a port", "Learn the source MAC + incoming port", "Look up the destination MAC in the table", "Forward out one port or flood"] },
      { t: "mc", q: "The destination MAC is unknown (unknown unicast). What does the switch do?", o: ["Floods out all ports except the incoming port", "Drops the frame", "Sends it only back to the sender", "Asks the router"], a: 0 },
      { t: "mc", q: "How long are MAC table entries kept by default?", o: ["5 minutes", "30 seconds", "24 hours", "Forever"], a: 0 },
      { t: "mc", q: "Another name for the MAC address table is...", o: ["CAM table", "ARP table", "Routing table", "DNS cache"], a: 0 },
      { t: "sort", q: "Which forwarding method?", b: ["Store-and-forward", "Fast-forward", "Fragment-free"], i: [["Receives the whole frame first", 0], ["Runs a CRC check", 0], ["Needed for QoS / traffic prioritisation", 0], ["Lowest latency", 1], ["Forwards as soon as the destination MAC is read", 1], ["Checks the first 64 bytes", 2], ["Compromise between speed and reliability", 2]] },
      { t: "tf", q: "Each port on a switch is its own collision domain.", a: true },
      { t: "mc", q: "What does a bridge do?", o: ["Splits one collision domain into two", "Routes packets between IP networks", "Converts light to electricity", "Assigns IP addresses"], a: 0 },
      { t: "mc", q: "Why should large Ethernet segments be split?", o: ["Bigger collision domain → more collisions → less efficiency", "To get more IP addresses", "To enable NAT", "Because cables can't be longer than 1 m"], a: 0 },
      { t: "match", q: "Match the buffering method.", p: [["Port-based memory", "Frames wait in queues for a specific outgoing port"], ["Shared memory", "All frames go into one common buffer"]] },
      { t: "mc", q: "Why does fragment-free switching check the first 64 bytes?", o: ["Most errors and collisions happen there", "That's where the IP address is", "The FCS is at the start", "Frames are only 64 bytes"], a: 0 },
      { t: "tf", q: "Cut-through switching checks the whole frame for errors before forwarding.", a: false, x: "That's store-and-forward. Cut-through only waits for the destination MAC (or 64 bytes)." },
      { t: "mc", q: "What does a switch add to its MAC table?", o: ["The source MAC and the incoming port", "The destination MAC and outgoing port", "The source IP", "The default gateway"], a: 0 },
      { t: "mc", q: "What does CRC stand for?", o: ["Cyclic Redundancy Check", "Collision Rate Control", "Carrier Return Code", "Cable Resistance Check"], a: 0 },
      { t: "type", q: "A switch is essentially a multi-port ___.", a: ["bridge"], ph: "one word" }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: "ipv4",
    num: 8,
    title: "IPv4 protocol",
    lv: "IPv4 protokols",
    abbr: "v4",
    layers: [3],
    tcpip: "Internet",
    pdu: "Packet",
    video: "IP address",
    summary: "32-bit logical addresses that let any device on the internet reach any other public device.",
    anatomy: {
      what: "The Internet Protocol version 4: one of the main network-layer protocols. Addresses are 32 bits written as four dotted-decimal numbers 0-255.",
      why: "So that devices connected to the internet can communicate with any other publicly reachable device, across many networks.",
      how: "Each packet gets an IPv4 header that carries it to the next hop toward its destination. The address has a network part and a host part. Traffic leaving the LAN goes to the default gateway (router). NAT translates private addresses to a public one.",
      where: "Practically every network today, side by side with IPv6."
    },
    parts: [
      ["Version", "Which IP version."],
      ["Internet Header Length", "Total length of the IP header."],
      ["DSCP", "Packet priority."],
      ["TTL", "Limits the packet's lifetime."],
      ["Protocol", "Identifies the next-level protocol (e.g. TCP/UDP)."],
      ["Header checksum", "Detects errors in the IPv4 header."],
      ["Source address", "Always unicast."],
      ["Destination address", "Unicast, multicast or broadcast."]
    ],
    numbers: [
      ["32 bits", "IPv4 address length (4 octets)"],
      ["~4.3 billion", "possible addresses"],
      ["0.0.0.0/8", "current ('this') network"],
      ["10.0.0.0/8", "private, local communications"],
      ["127.0.0.0/8", "loopback"],
      ["224-239.x.x.x", "multicast"],
      ["255.255.255.255", "broadcast"]
    ],
    traps: [
      "The SOURCE address is always unicast.",
      "Unicast range: 0.0.0.0-223.255.255.255; multicast: 224.0.0.0-239.255.255.255.",
      "No default gateway = no way out of the local network.",
      "NAT lets a whole group of devices appear as one public IP.",
      "Address shortage discussions started in the late 1990s."
    ],
    tree: {
      n: "IPv4",
      c: [
        { n: "OSI L3 / TCP/IP Internet" },
        { n: "Address: 32 bits, 4 octets", c: [{ n: "Network part" }, { n: "Host part" }] },
        { n: "Header", c: [{ n: "Version, IHL, DSCP" }, { n: "TTL, Protocol, Checksum" }, { n: "Source IP (unicast)" }, { n: "Destination IP" }] },
        { n: "Delivery types", c: [{ n: "Unicast" }, { n: "Broadcast 255.255.255.255" }, { n: "Multicast 224-239" }] },
        { n: "Reserved", c: [{ n: "0.x current network" }, { n: "10.x private" }, { n: "127.x loopback" }] },
        { n: "Default gateway", d: "router to other networks" },
        { n: "NAT", d: "private ↔ public, saves addresses" }
      ]
    },
    terms: [
      ["Default gateway", "Noklusējuma vārteja", "Router that forwards packets to other networks."],
      ["Network Address Translation", "Tīkla adrešu translēšana", "Translates private addresses to public ones."],
      ["Time To Live", "Dzīvlaiks", "Limits how long a packet can live."],
      ["Loopback", "Atgriezeniskā adrese", "127.x.x.x, the device itself."],
      ["Host", "Saimniekdators", "End device with an IP address."],
      ["Header", "Galvene", "Control information in front of the data."]
    ],
    related: ["ipv6", "routing", "numbers"],
    questions: [
      { t: "match", q: "Match the IPv4 header field.", p: [["TTL", "Limits the packet's lifetime"], ["Protocol", "Identifies the next-level protocol"], ["DSCP", "Sets the packet's priority"], ["Version", "Which IP version is used"], ["Header checksum", "Detects errors in the IPv4 header"]] },
      { t: "tf", q: "The source IPv4 address can be a multicast address.", a: false, x: "The source is always a unicast address." },
      { t: "mc", q: "What type of address is 230.1.2.3?", o: ["Multicast", "Unicast", "Broadcast", "Loopback"], a: 0, x: "224.0.0.0-239.255.255.255 is multicast." },
      { t: "mc", q: "127.0.0.1 is a...", o: ["Loopback address", "Broadcast address", "Default gateway", "Multicast address"], a: 0 },
      { t: "mc", q: "The range 10.0.0.0-10.255.255.255 is reserved for...", o: ["Local (private) communications", "Multicast", "Loopback", "The current network"], a: 0 },
      { t: "mc", q: "What is the IPv4 multicast range?", o: ["224.0.0.0-239.255.255.255", "0.0.0.0-223.255.255.255", "127.0.0.0-127.255.255.255", "240.0.0.0-255.255.255.255"], a: 0 },
      { t: "mc", q: "Which address is the (limited) broadcast address?", o: ["255.255.255.255", "0.0.0.0", "127.0.0.1", "224.0.0.1"], a: 0 },
      { t: "mc", q: "A host has no default gateway configured. What happens?", o: ["It can't send packets outside the local network", "It can't talk to anything at all", "It uses DNS instead", "NAT takes over automatically"], a: 0 },
      { t: "mc", q: "What is NAT mainly for?", o: ["Letting private networks reach the internet with public addresses, saving IPs", "Encrypting traffic", "Assigning MAC addresses", "Speeding up switches"], a: 0 },
      { t: "mc", q: "Roughly how many IPv4 addresses exist?", o: ["About 4.3 billion", "About 65 thousand", "3.4 × 10^38", "About 16 million"], a: 0 },
      { t: "mc", q: "The two parts of an IPv4 address are...", o: ["Network part and host part", "OUI and vendor part", "Prefix and port", "Header and trailer"], a: 0 },
      { t: "sort", q: "Classify each IPv4 address.", b: ["Unicast", "Multicast", "Broadcast"], i: [["192.168.1.10", 0], ["8.8.8.8", 0], ["224.0.0.5", 1], ["239.255.255.250", 1], ["255.255.255.255", 2]] },
      { t: "tf", q: "256 is a valid value for an IPv4 octet.", a: false, x: "Each octet is 0-255." },
      { t: "mc", q: "Which OSI layer is IPv4?", o: ["Network (3)", "Transport (4)", "Data Link (2)", "Application (7)"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    id: "ipv6",
    num: 9,
    title: "IPv6 protocol",
    lv: "IPv6 protokols",
    abbr: "v6",
    layers: [3],
    tcpip: "Internet",
    pdu: "Packet",
    video: "IPv6",
    summary: "128-bit addressing that fixes IPv4 exhaustion and removes the need for NAT.",
    anatomy: {
      what: "The newest version of the Internet Protocol, designed to fully replace IPv4. Addresses are 128 bits written as 8 hextets of 4 hex digits.",
      why: "IPv4 has 3 big problems: address depletion (IoT growth), lack of end-to-end connectivity (NAT hides internal addresses), and increased network complexity (NAT was only meant as a temporary fix).",
      how: "128-bit addresses (3.4 × 10^38), a simpler header with fewer fields, and no need for NAT. During the transition, IPv4 and IPv6 coexist via dual stack, tunneling and translation (NAT64).",
      where: "ISPs, mobile networks, modern OSes (enabled by default), running alongside IPv4."
    },
    parts: [
      ["Dual stack", "Device runs IPv4 and IPv6 stacks at the same time."],
      ["Tunneling", "IPv6 packets encapsulated inside IPv4 packets."],
      ["Translation (NAT64)", "IPv6-only devices talk to IPv4-only devices."],
      ["Unicast", "Identifies one interface."],
      ["Multicast", "One packet to many destinations."],
      ["Anycast", "Many devices share one address; delivered to the nearest/most available."],
      ["GUA", "Global unicast, like a public IPv4 address."],
      ["LLA", "Link-local: required on every IPv6 device, not forwarded by routers."]
    ],
    numbers: [
      ["128 bits", "address length (IPv4: 32)"],
      ["3.4 × 10^38", "possible addresses"],
      ["8", "hextets × 4 hex digits"],
      ["6", "unicast categories: GUA, LLA, loopback, unspecified, unique local, embedded IPv4"],
      ["Early 1990s", "work on next-generation IP began"]
    ],
    traps: [
      "Leading zeros in a hextet may be dropped; trailing zeros may NOT.",
      ":: replaces ONE run of all-zero hextets and may be used only once.",
      "IPv6 has no broadcast. Types: unicast, multicast, anycast.",
      "IPv6 headers have FEWER fields than IPv4.",
      "LLAs are never forwarded by routers."
    ],
    tree: {
      n: "IPv6",
      c: [
        { n: "Fixes IPv4 problems", c: [{ n: "Address depletion" }, { n: "No end-to-end (NAT)" }, { n: "Network complexity" }] },
        { n: "Improvements", c: [{ n: "128-bit addresses" }, { n: "Simpler header" }, { n: "No NAT needed" }] },
        { n: "Coexistence", c: [{ n: "Dual stack" }, { n: "Tunneling" }, { n: "Translation NAT64" }] },
        { n: "Format", c: [{ n: "8 hextets" }, { n: "Drop leading zeros" }, { n: ":: once for zero run" }] },
        { n: "Address types", c: [{ n: "Unicast", c: [{ n: "GUA" }, { n: "LLA" }, { n: "Loopback ::1" }, { n: "Unspecified ::" }, { n: "Unique local" }, { n: "Embedded IPv4" }] }, { n: "Multicast" }, { n: "Anycast" }] }
      ]
    },
    terms: [
      ["Dual stack", "Duālais steks", "Running IPv4 and IPv6 together."],
      ["Tunneling", "Tunelēšana", "IPv6 inside IPv4."],
      ["Translation", "Translēšana", "NAT64 converts between v6 and v4."],
      ["Anycast", "Kādamraide", "Same address on many devices, nearest one answers."],
      ["Global unicast address", "Globālā uniraides adrese", "Internet-routable, like public IPv4."],
      ["Link-local address", "Lokālā kanāla adrese", "Only for the local link."]
    ],
    related: ["ipv4", "numbers", "routing"],
    questions: [
      { t: "match", q: "Match the IPv4/IPv6 coexistence method.", p: [["Dual stack", "Device runs IPv4 and IPv6 at the same time"], ["Tunneling", "IPv6 packets carried inside IPv4 packets"], ["Translation (NAT64)", "Lets IPv6-only devices talk to IPv4-only devices"]] },
      { t: "mc", q: "How long is an IPv6 address?", o: ["128 bits", "32 bits", "64 bits", "48 bits"], a: 0 },
      { t: "mc", q: "Shortest correct form of 2001:0db8:0000:0000:0000:0000:0000:0001?", o: ["2001:db8::1", "2001:db8:::1", "2001:0db8::0001", "21:db8::1"], a: 0 },
      { t: "tf", q: "The double colon (::) may appear twice in one IPv6 address.", a: false, x: "Only once, otherwise the address would be ambiguous." },
      { t: "mc", q: "What is an anycast address?", o: ["One address on several devices; packets go to the nearest/most available one", "An address for all devices", "The loopback address", "An address that changes every minute"], a: 0 },
      { t: "mc", q: "Which address does every IPv6 device need, and routers never forward?", o: ["Link-local (LLA)", "Global unicast (GUA)", "Anycast", "Multicast"], a: 0 },
      { t: "mc", q: "A global unicast address (GUA) is the IPv6 equivalent of...", o: ["A public IPv4 address", "A MAC address", "The loopback address", "A private 10.x address"], a: 0 },
      { t: "mc", q: "Which is NOT one of IPv4's three main problems?", o: ["IPv4 can't carry TCP", "Address depletion", "Lack of end-to-end connectivity because of NAT", "Increased network complexity"], a: 0 },
      { t: "mc", q: "How many hextets are in an IPv6 address?", o: ["8", "4", "16", "6"], a: 0 },
      { t: "sort", q: "Main IPv6 address type, or a unicast subcategory?", b: ["Main type", "Unicast subcategory"], i: [["Unicast", 0], ["Multicast", 0], ["Anycast", 0], ["GUA", 1], ["Link-local", 1], ["Loopback", 1], ["Unique local", 1]] },
      { t: "tf", q: "The IPv6 header has more fields than the IPv4 header.", a: false, x: "IPv6 simplified the header: fewer fields." },
      { t: "type", q: "Write the IPv6 loopback address in its shortest form.", a: ["::1"], ph: "::?" },
      { t: "mc", q: "When did work on the next IP generation start?", o: ["Early 1990s", "Early 1980s", "2010s", "1970s"], a: 0 },
      { t: "mc", q: "Which is a valid compression of 2001:0db8:0000:0000:0001:0000:0000:0001?", o: ["2001:db8::1:0:0:1", "2001:db8::1::1", "2001:db8:1:1", "2001:db8:0:1:0:1"], a: 0, x: "Only one :: allowed; the other zero run is written as 0:0." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    id: "routing",
    num: 10,
    title: "IP routing",
    lv: "IP virzīšana / maršrutēšana",
    abbr: "RT",
    layers: [3],
    tcpip: "Internet",
    pdu: "Packet",
    video: "routing router",
    summary: "Routers use routing tables to send packets along the best path between networks.",
    anatomy: {
      what: "Determining the path data takes through a network, usually with routing tables. The router is the layer 3 device that does it.",
      why: "Hosts can only reach their own network directly. To reach other networks, packets must be passed between routers along the best route.",
      how: "A host sends packets for remote networks to its default gateway. The router looks up the destination IP in its routing table and forwards the packet along the best route. Routes are learned manually (static) or automatically (dynamic routing protocols).",
      where: "Home routers, ISP networks, enterprise WAN/LAN cores, the whole internet."
    },
    parts: [
      ["Directly connected", "Networks attached to the router's own interfaces."],
      ["Remote networks", "Networks reached through other routers."],
      ["Default route", "Used when no better route is in the table."],
      ["Static routing", "Manually configured: remote network + next hop. Not updated automatically."],
      ["Dynamic routing", "Routers share routes and adapt automatically."],
      ["RIP", "Uses hop count, max 15 hops, periodic updates."],
      ["OSPF", "Open Shortest Path First, widely used in enterprises; v2 IPv4, v3 also IPv6."]
    ],
    numbers: [
      ["3", "kinds of routing table entries"],
      ["15", "maximum hops for RIP"],
      ["2", "ways to learn routes: static, dynamic"]
    ],
    traps: [
      "Routers decide by DESTINATION IP address.",
      "Static routes do NOT react to topology changes: good for small networks without redundant links.",
      "RIP's 15-hop limit makes it unsuitable for large networks.",
      "OSPF is more widely used today than RIP.",
      "Dynamic protocols: discover remote networks, keep info up to date, pick the best path, find a new path if one fails."
    ],
    tree: {
      n: "IP routing",
      c: [
        { n: "Device: router (L3)" },
        { n: "Decision: destination IP" },
        { n: "Routing table", c: [{ n: "Directly connected" }, { n: "Remote networks" }, { n: "Default route" }] },
        { n: "Static", c: [{ n: "Manual" }, { n: "Network + next hop" }, { n: "Small, non-redundant networks" }] },
        { n: "Dynamic", c: [{ n: "RIP", d: "hop count, max 15" }, { n: "OSPF", d: "enterprise, v3 supports IPv6" }] }
      ]
    },
    terms: [
      ["Routing table", "Maršrutēšanas tabula", "List of known networks and where to send packets for them."],
      ["Next hop", "Nākamais lēciens", "The next router on the path."],
      ["Static route", "Statiskais maršruts", "Manually configured route."],
      ["Dynamic routing", "Dinamiskā maršrutēšana", "Routes learned via routing protocols."],
      ["Hop count", "Lēcienu skaits", "Number of routers on the path (RIP metric)."],
      ["Default route", "Noklusētais maršruts", "Route used when nothing better matches."]
    ],
    related: ["ipv4", "ipv6", "cisco-ios"],
    questions: [
      { t: "match", q: "Match the routing table entry.", p: [["Directly connected", "Networks attached to the router's own interfaces"], ["Remote network", "Networks reached through other routers"], ["Default route", "Used when no better route is in the table"]] },
      { t: "sort", q: "Static or dynamic routing?", b: ["Static", "Dynamic"], i: [["Configured manually", 0], ["Includes the next-hop address", 0], ["Not updated when the topology changes", 0], ["Best for small networks without redundancy", 0], ["Finds a new path if one fails", 1], ["Shares information with other routers automatically", 1], ["RIP and OSPF", 1]] },
      { t: "mc", q: "Which metric does RIP use?", o: ["Hop count", "Bandwidth", "Delay", "Cost based on cable category"], a: 0 },
      { t: "mc", q: "What is RIP's maximum hop count?", o: ["15", "255", "7", "100"], a: 0 },
      { t: "mc", q: "Which routing protocol is widely used in enterprise networks today?", o: ["OSPF", "RIP", "DHCP", "ARP"], a: 0 },
      { t: "tf", q: "The original version of OSPF only supported IPv4.", a: true, x: "A later version (OSPFv3) added IPv6 support." },
      { t: "order", q: "A host sends a packet to another network. Put the steps in order.", o: ["Host sees the destination is on another network", "Host sends the packet to its default gateway", "Router looks up the destination IP in its routing table", "Router forwards the packet along the best route"] },
      { t: "mc", q: "What does a router look at to decide where to send a packet?", o: ["Destination IP address", "Source MAC address", "Destination port", "TTL"], a: 0 },
      { t: "type", q: "What does OSPF stand for?", a: ["Open Shortest Path First"], ph: "Open ...", x: "OSPF = Open Shortest Path First." },
      { t: "mc", q: "Why is RIP not suitable for large networks?", o: ["It allows a maximum of 15 hops", "It doesn't support IPv4", "It needs fiber", "It only works on switches"], a: 0 },
      { t: "mc", q: "Routing happens at which OSI layer?", o: ["Layer 3", "Layer 2", "Layer 4", "Layer 1"], a: 0 },
      { t: "mc", q: "A static route includes...", o: ["The remote network address and the next-hop address", "Only a MAC address", "A DNS name", "A port number"], a: 0 },
      { t: "tf", q: "Dynamic routing protocols discover remote networks automatically.", a: true }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  {
    id: "tcp",
    num: 11,
    title: "TCP protocol",
    lv: "TCP protokols",
    abbr: "TCP",
    layers: [4],
    tcpip: "Transport",
    pdu: "Segment",
    video: "TCP vs UDP",
    summary: "Reliable, connection-oriented delivery with sequencing, acknowledgements and flow control.",
    anatomy: {
      what: "Transmission Control Protocol: a layer 4 (transport) protocol that is connection-oriented. It carries about 80% of internet traffic.",
      why: "Some data must arrive exactly as it was sent (web pages, e-mail). TCP provides reliable delivery, flow control and sequencing.",
      how: "It segments upper-layer data, opens a session with a three-way handshake (SYN, SYN-ACK, ACK), acknowledges received data, retransmits unacknowledged data and sends at a rate the receiver accepts (window size). It closes with FIN + ACK.",
      where: "Web (HTTP/HTTPS), e-mail (SMTP), file transfer (FTP), remote access (SSH)."
    },
    parts: [
      ["Reliable delivery", "Handles lost or corrupted data."],
      ["Flow control", "Efficient data rate: window size + MSS."],
      ["Sequencing", "Numbers segments so they can be reassembled."],
      ["Header (160 bits)", "Source port, destination port, sequence number, acknowledgment number, header length, reserved, control bits, window size, checksum, urgent."],
      ["Three-way handshake", "SYN → SYN-ACK → ACK."],
      ["Termination", "FIN, acknowledged with ACK."]
    ],
    numbers: [
      ["160 bits (20 B)", "TCP header"],
      ["~80%", "share of internet traffic"],
      ["1460 bytes", "typical Maximum Segment Size"],
      ["3", "handshake messages"]
    ],
    traps: [
      "TCP is strictly one sender, one receiver: NO multicast/broadcast. That's why DHCP uses UDP.",
      "Window size = how many bytes can be sent before waiting for an acknowledgment; it changes dynamically.",
      "MSS = largest segment the receiver can accept at once (usually 1460 B).",
      "Connection-oriented = it sets up a session and tracks the conversation."
    ],
    tree: {
      n: "TCP",
      c: [
        { n: "OSI L4, connection-oriented" },
        { n: "Provides", c: [{ n: "Reliable delivery" }, { n: "Flow control" }, { n: "Sequencing" }] },
        { n: "How", c: [{ n: "Acknowledge received data" }, { n: "Retransmit unacknowledged data" }, { n: "Send at receiver's rate" }] },
        { n: "Session", c: [{ n: "SYN → SYN-ACK → ACK" }, { n: "FIN → ACK" }] },
        { n: "Flow control", c: [{ n: "Window size" }, { n: "MSS 1460 B" }] },
        { n: "Used by: HTTP(S), SMTP, FTP, SSH" }
      ]
    },
    terms: [
      ["Segment", "Segments", "Transport layer PDU."],
      ["Three-way handshake", "Trīsvirzienu rokasspiediens", "SYN, SYN-ACK, ACK."],
      ["Flow control", "Plūsmas vadība", "Matching send rate to the receiver."],
      ["Sequencing", "Sekvencēšana", "Numbering segments to reassemble them in order."],
      ["Acknowledgment", "Apstiprinājums", "Receiver confirms data arrived."],
      ["Window size", "Loga izmērs", "Bytes allowed before an ACK is needed."]
    ],
    related: ["udp", "encapsulation", "web-flow"],
    questions: [
      { t: "order", q: "Order the TCP three-way handshake.", o: ["SYN", "SYN-ACK", "ACK"] },
      { t: "mc", q: "Which messages close a TCP connection?", o: ["FIN, answered with ACK", "SYN, answered with SYN-ACK", "RST only", "GET then POST"], a: 0 },
      { t: "match", q: "Match the TCP feature.", p: [["Reliable delivery", "Handles lost or corrupted data"], ["Flow control", "Keeps an efficient data rate between devices"], ["Sequencing", "Numbers segments to rebuild the original order"]] },
      { t: "mc", q: "How large is the TCP header (without options)?", o: ["160 bits (20 bytes)", "8 bytes", "64 bits", "1500 bytes"], a: 0 },
      { t: "mc", q: "Typical Maximum Segment Size (MSS)?", o: ["1460 bytes", "64 bytes", "1518 bytes", "65535 bytes"], a: 0 },
      { t: "mc", q: "What does the window size define?", o: ["How many bytes can be sent before waiting for an acknowledgment", "The size of the browser window", "The maximum number of hops", "The TCP header length"], a: 0 },
      { t: "tf", q: "TCP can send multicast messages.", a: false, x: "TCP is strictly one-to-one. Protocols that need many receivers (like DHCP) use UDP." },
      { t: "mc", q: "Roughly how much internet traffic does TCP carry?", o: ["About 80%", "About 20%", "About 50%", "100%"], a: 0 },
      { t: "mc", q: "Why is TCP called connection-oriented?", o: ["It sets up a session and tracks the conversation", "It needs a cable", "It only works on LANs", "It uses MAC addresses"], a: 0 },
      { t: "sort", q: "Is this field in the TCP header?", b: ["In the TCP header", "Not in the TCP header"], i: [["Source port", 0], ["Sequence number", 0], ["Acknowledgment number", 0], ["Window size", 0], ["Source IP address", 1], ["TTL", 1], ["Destination MAC", 1]] },
      { t: "mc", q: "Which application traffic typically uses TCP?", o: ["E-mail and web pages", "Live video calls", "DHCP discovery", "RIP updates"], a: 0 },
      { t: "type", q: "What does TCP stand for?", a: ["Transmission Control Protocol"], ph: "T... C... P..." },
      { t: "mc", q: "What happens to unacknowledged TCP data?", o: ["It is retransmitted", "It is discarded", "It is sent by UDP", "It is converted to multicast"], a: 0 },
      { t: "mc", q: "TCP works at which OSI layer?", o: ["4, Transport", "3, Network", "7, Application", "2, Data Link"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    id: "udp",
    num: 12,
    title: "UDP protocol",
    lv: "UDP protokols",
    abbr: "UDP",
    layers: [4],
    tcpip: "Transport",
    pdu: "Datagram",
    video: "TCP vs UDP",
    summary: "Fast, connectionless, best-effort delivery with a tiny 8-byte header.",
    anatomy: {
      what: "User Datagram Protocol: a best-effort, connectionless transport layer protocol. It is simpler than TCP.",
      why: "Low latency. Live audio/video can tolerate small losses but not delays, and simple request-reply protocols don't need a session.",
      how: "No session setup, no handshake, no conversation state, no sequencing (data is used in the order it arrives) and no retransmission. The header has only 4 fields of 2 bytes each.",
      where: "Live video/multimedia, simple request-reply apps (DNS), apps that handle reliability themselves, DHCP, RIP."
    },
    parts: [
      ["Source port", "2 bytes, chosen dynamically by the client."],
      ["Destination port", "2 bytes, usually well-known or registered."],
      ["Length", "2 bytes."],
      ["Checksum", "2 bytes."],
      ["Well-known ports", "0-1023, common services."],
      ["Registered ports", "1024-49151, assigned by IANA."],
      ["Dynamic/private ports", "49152-65535, temporary/private use."]
    ],
    numbers: [
      ["8 bytes", "UDP header (4 fields × 2 B)"],
      ["0-1023", "well-known ports"],
      ["1024-49151", "registered ports"],
      ["49152-65535", "dynamic / private ports"]
    ],
    traps: [
      "UDP never retransmits, never sequences, never sets up a session.",
      "If order matters, the APPLICATION must handle sequencing itself.",
      "DNS uses UDP for queries, but TCP between DNS servers.",
      "RIP uses UDP because it broadcasts, and TCP only allows unicast.",
      "UDP floods with random ports are used in DDoS attacks."
    ],
    tree: {
      n: "UDP",
      c: [
        { n: "OSI L4, connectionless, best effort" },
        { n: "No", c: [{ n: "Sequencing" }, { n: "Retransmission" }, { n: "Session / handshake" }] },
        { n: "Header 8 B", c: [{ n: "Source port" }, { n: "Destination port" }, { n: "Length" }, { n: "Checksum" }] },
        { n: "Good for", c: [{ n: "Live video & audio" }, { n: "Request-reply (DNS)" }, { n: "Apps with own reliability" }] },
        { n: "Ports", c: [{ n: "Well-known 0-1023" }, { n: "Registered 1024-49151" }, { n: "Dynamic 49152-65535" }] },
        { n: "Risk: UDP flood DDoS" }
      ]
    },
    terms: [
      ["Best effort", "Labākā mēģinājuma", "No delivery guarantee."],
      ["Connectionless", "Bezsavienojuma", "No session is created."],
      ["Datagram", "Datagramma", "UDP's PDU."],
      ["Well-known port", "Labi zināmais ports", "0-1023."],
      ["Registered port", "Reģistrētais ports", "1024-49151, assigned by IANA."],
      ["Dynamic port", "Dinamiskais ports", "49152-65535, temporary."]
    ],
    related: ["tcp", "dns", "app-protocols"],
    questions: [
      { t: "sort", q: "TCP or UDP?", b: ["TCP", "UDP"], i: [["Connection-oriented", 0], ["Three-way handshake", 0], ["Retransmits lost segments", 0], ["Sequencing", 0], ["Connectionless", 1], ["Best effort", 1], ["8-byte header", 1], ["Ideal for live video", 1]] },
      { t: "mc", q: "How big is the UDP header?", o: ["8 bytes", "20 bytes", "160 bytes", "64 bytes"], a: 0, x: "4 fields × 2 bytes." },
      { t: "match", q: "Match the port range.", p: [["Well-known", "0-1023"], ["Registered", "1024-49151"], ["Dynamic / private", "49152-65535"]] },
      { t: "mc", q: "Port 50000 belongs to which category?", o: ["Dynamic / private", "Well-known", "Registered", "Reserved for DNS"], a: 0 },
      { t: "tf", q: "UDP retransmits segments that were not delivered.", a: false },
      { t: "mc", q: "Why is live video well suited to UDP?", o: ["It needs low latency and tolerates small packet loss", "It needs guaranteed delivery", "It uses multicast MAC addresses", "Video can't be segmented"], a: 0 },
      { t: "mc", q: "Who assigns registered ports to specific services?", o: ["IANA", "IEEE", "Cisco", "The ISP"], a: 0 },
      { t: "mc", q: "How can UDP be abused in attacks?", o: ["DDoS: flooding a server with UDP segments to random ports", "Stealing MAC tables", "Breaking fiber cables", "Changing DNS record types"], a: 0 },
      { t: "mc", q: "A UDP application needs data in the correct order. Who handles it?", o: ["The application itself", "UDP", "IP", "The switch"], a: 0 },
      { t: "mc", q: "DNS normally uses UDP. When does it use TCP?", o: ["Between DNS servers (and for large responses)", "Never", "For every query", "Only on IPv6"], a: 0 },
      { t: "mc", q: "Why does RIP use UDP?", o: ["It is broadcast-based, and TCP only allows unicast", "It needs reliable delivery", "UDP has bigger headers", "Routers don't support TCP"], a: 0 },
      { t: "sort", q: "Is this field in the UDP header?", b: ["In the UDP header", "Not in the UDP header"], i: [["Source port", 0], ["Destination port", 0], ["Length", 0], ["Checksum", 0], ["Sequence number", 1], ["Window size", 1], ["Acknowledgment number", 1]] },
      { t: "mc", q: "When a UDP conversation starts, the source port is...", o: ["Chosen dynamically", "Always 53", "Always 80", "The same as the destination port"], a: 0 }
    ]
  }
);
