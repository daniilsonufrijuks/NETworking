window.NET = window.NET || { topics: [] };

NET.units = [
  {
    id: "foundations",
    title: "Foundations",
    lv: "Pamati",
    desc: "The models every other topic hangs on, and the number systems used for addresses.",
    topics: ["osi", "numbers"]
  },
  {
    id: "physical",
    title: "Physical layer: the media",
    lv: "Fiziskais slānis",
    desc: "How bits physically travel: copper, light and radio.",
    topics: ["twisted-pair", "fiber", "wireless"]
  },
  {
    id: "datalink",
    title: "Data link layer: Ethernet",
    lv: "Kanāla slānis",
    desc: "Frames, MAC addresses and how switches move frames inside a LAN.",
    topics: ["ethernet", "switching"]
  },
  {
    id: "network",
    title: "Network layer: IP & routing",
    lv: "Tīkla slānis",
    desc: "Logical addressing and choosing the path between networks.",
    topics: ["ipv4", "ipv6", "routing"]
  },
  {
    id: "transport",
    title: "Transport layer",
    lv: "Transporta slānis",
    desc: "Reliable vs fast delivery between applications: TCP and UDP.",
    topics: ["tcp", "udp"]
  },
  {
    id: "application",
    title: "Application layer",
    lv: "Lietojumu slānis",
    desc: "The protocols users and programs actually talk with.",
    topics: ["app-protocols", "dns"]
  },
  {
    id: "together",
    title: "Putting it all together",
    lv: "Viss kopā",
    desc: "Follow data down and up the stack and through a real web page load.",
    topics: ["encapsulation", "web-flow"]
  },
  {
    id: "ops",
    title: "Devices & security",
    lv: "Iekārtas un drošība",
    desc: "Configuring Cisco devices and protecting the network.",
    topics: ["cisco-ios", "security"]
  }
];

NET.layers = [
  {
    n: 7, name: "Application", lv: "Lietojumu", tcpip: "Application",
    pdu: "Data",
    role: "Interface between user programs and the network.",
    protocols: ["HTTP/HTTPS", "DNS", "DHCP", "FTP", "SMTP", "SSH", "Telnet"],
    devices: ["Hosts", "Servers"],
    address: "Domain names, URLs"
  },
  {
    n: 6, name: "Presentation", lv: "Prezentācijas", tcpip: "Application",
    pdu: "Data",
    role: "Formats, encrypts and compresses data (e.g. TLS encryption).",
    protocols: ["TLS (encryption)", "JPEG, ASCII, UTF-8"],
    devices: ["Hosts"],
    address: "-"
  },
  {
    n: 5, name: "Session", lv: "Sesijas", tcpip: "Application",
    pdu: "Data",
    role: "Opens, manages and closes conversations between applications.",
    protocols: ["Session setup / teardown"],
    devices: ["Hosts"],
    address: "-"
  },
  {
    n: 4, name: "Transport", lv: "Transporta", tcpip: "Transport",
    pdu: "Segment (TCP) / Datagram (UDP)",
    role: "Segments data and delivers it between applications using ports.",
    protocols: ["TCP", "UDP"],
    devices: ["Hosts", "Firewalls (port filtering)"],
    address: "Port numbers"
  },
  {
    n: 3, name: "Network", lv: "Tīkla", tcpip: "Internet",
    pdu: "Packet",
    role: "Logical addressing and routing: choosing the best path.",
    protocols: ["IPv4", "IPv6", "OSPF", "RIP", "NAT"],
    devices: ["Router"],
    address: "IP addresses"
  },
  {
    n: 2, name: "Data Link", lv: "Kanāla", tcpip: "Network Access",
    pdu: "Frame",
    role: "Frames, MAC addressing and access to the medium inside one LAN.",
    protocols: ["Ethernet (802.3)", "LLC (802.2)", "Wi-Fi (802.11)", "CSMA/CD", "CSMA/CA"],
    devices: ["Switch", "Bridge", "NIC", "Wireless AP"],
    address: "MAC addresses"
  },
  {
    n: 1, name: "Physical", lv: "Fiziskais", tcpip: "Network Access",
    pdu: "Bits",
    role: "Turns bits into electrical pulses, light or radio waves.",
    protocols: ["UTP/STP", "Fiber SMF/MMF", "Radio", "RJ-45, LC, SC, ST"],
    devices: ["Cables", "Hub", "Connectors", "NIC"],
    address: "-"
  }
];

NET.channel = "https://www.youtube.com/@PowerCertAnimatedVideos";
NET.videoUrl = (q) =>
  "https://www.youtube.com/@PowerCertAnimatedVideos/search?query=" + encodeURIComponent(q);
