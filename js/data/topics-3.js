window.NET = window.NET || { topics: [] };

NET.topics.push(
  /* ------------------------------------------------------------------ 13 */
  {
    id: "app-protocols",
    num: 13,
    title: "Application layer protocols",
    lv: "Populārākie lietojumu slāņa protokoli",
    abbr: "APP",
    layers: [5, 6, 7],
    tcpip: "Application",
    pdu: "Data",
    video: "common ports",
    summary: "DNS, Telnet, SSH, FTP, DHCP, HTTP and SMTP: what each does and which port it uses.",
    anatomy: {
      what: "The TCP/IP application layer is the one closest to the user. It provides the interface between applications and the lower network layers.",
      why: "Programs need agreed rules for exchanging data across the network: names, files, mail, web pages, remote access and automatic addressing.",
      how: "Each protocol defines its messages and runs on a known port over TCP or UDP. Clients connect to the server's well-known port.",
      where: "Browsers (HTTP/HTTPS), mail servers (SMTP), network admin (SSH), file transfer (FTP), every device that joins a network (DHCP, DNS)."
    },
    parts: [
      ["DNS (53)", "Domain name → IP address. Records: A, AAAA, NS, MX."],
      ["Telnet (23)", "Text-based remote access. NOT secure: no encryption."],
      ["SSH (22)", "Secure remote access with encryption; often public/private key auth."],
      ["FTP (20, 21)", "File transfer, client-server, two connections: control (21) + data (20)."],
      ["DHCP (67, 68)", "Automatically assigns IP, subnet mask, DNS server, default gateway."],
      ["HTTP (80) / HTTPS (443)", "Web. Methods: GET, POST, PUT."],
      ["SMTP (25, 465)", "Sending mail between mail servers."]
    ],
    numbers: [
      ["20/21", "FTP (data/control)"],
      ["22", "SSH"],
      ["23", "Telnet"],
      ["25/465", "SMTP"],
      ["53", "DNS"],
      ["67/68", "DHCP (server/client)"],
      ["80 / 443", "HTTP / HTTPS"]
    ],
    traps: [
      "Telnet (23) sends passwords in plain text; SSH (22) encrypts.",
      "FTP needs TWO connections at the same time.",
      "DHCP starts with a broadcast 'Discover' message.",
      "GET requests data, POST sends data, PUT uploads a resource.",
      "MX = mail server record, NS = authoritative name server."
    ],
    tree: {
      n: "Application layer",
      c: [
        { n: "Names", c: [{ n: "DNS 53", d: "A, AAAA, NS, MX" }] },
        { n: "Remote access", c: [{ n: "Telnet 23", d: "insecure" }, { n: "SSH 22", d: "encrypted, keys" }] },
        { n: "Files", c: [{ n: "FTP 20/21", d: "control + data" }] },
        { n: "Addressing", c: [{ n: "DHCP 67/68", d: "Discover → IP, mask, DNS, gateway" }] },
        { n: "Web", c: [{ n: "HTTP 80" }, { n: "HTTPS 443" }, { n: "GET / POST / PUT" }] },
        { n: "Mail", c: [{ n: "SMTP 25/465" }] }
      ]
    },
    terms: [
      ["Domain Name System", "Domēnu vārdu sistēma", "Maps names to IP addresses."],
      ["File Transfer Protocol", "Datņu pārsūtīšanas protokols", "Moves files between client and server."],
      ["Dynamic Host Configuration Protocol", "Dinamiskais saimniekdatora konfigurācijas protokols", "Hands out IP settings automatically."],
      ["Hypertext Transfer Protocol", "Hiperteksta transporta protokols", "Web data between servers and browsers."],
      ["Simple Mail Transfer Protocol", "Vienkāršais pasta pārsūtīšanas protokols", "Mail between servers."],
      ["Secure Shell", "Drošā čaula", "Encrypted remote access."]
    ],
    related: ["dns", "web-flow", "udp", "tcp"],
    questions: [
      { t: "match", q: "Match the protocol to its port.", p: [["DNS", "53"], ["SSH", "22"], ["Telnet", "23"], ["HTTP", "80"], ["HTTPS", "443"]] },
      { t: "match", q: "Match the protocol to its ports.", p: [["FTP", "20 and 21"], ["DHCP", "67 and 68"], ["SMTP", "25 and 465"]] },
      { t: "mc", q: "Why use SSH instead of Telnet?", o: ["SSH encrypts the session; Telnet sends everything in plain text", "SSH is faster on fiber", "Telnet doesn't support passwords", "SSH uses UDP"], a: 0 },
      { t: "match", q: "Match the HTTP method.", p: [["GET", "Requests data from the server"], ["POST", "Sends data to the server"], ["PUT", "Uploads a resource to the server"]] },
      { t: "mc", q: "What is the first message a new device sends to find a DHCP server?", o: ["Discover (broadcast)", "Request (unicast)", "SYN", "GET"], a: 0 },
      { t: "mc", q: "Which of these does DHCP NOT provide?", o: ["The device's MAC address", "IPv4 address", "Subnet mask", "Default gateway"], a: 0, x: "DHCP gives IP, mask, DNS server and default gateway. The MAC is burned into the NIC." },
      { t: "mc", q: "How many connections does FTP use at the same time?", o: ["Two: control and data", "One", "Three", "None, it's connectionless"], a: 0 },
      { t: "mc", q: "SMTP is used for...", o: ["Communication between e-mail servers", "Downloading web pages", "Remote device access", "Assigning IP addresses"], a: 0 },
      { t: "match", q: "Match the DNS record type.", p: [["A", "Host with an IPv4 address"], ["AAAA", "Host with an IPv6 address"], ["NS", "Authoritative name server"], ["MX", "Mail server"]] },
      { t: "tf", q: "Telnet encrypts passwords.", a: false },
      { t: "mc", q: "SSH authentication is usually done with...", o: ["A public/private key pair", "A MAC address", "A DHCP lease", "A DNS MX record"], a: 0 },
      { t: "type", q: "Which port does DNS use?", a: ["53"], ph: "port" },
      { t: "type", q: "Which port does HTTPS use?", a: ["443"], ph: "port" },
      { t: "mc", q: "Which protocol automatically assigns IP addresses?", o: ["DHCP", "DNS", "FTP", "SMTP"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    id: "encapsulation",
    num: 14,
    title: "Encapsulation / decapsulation",
    lv: "Enkapsulācija / dekapsulācija",
    abbr: "ENC",
    layers: [1, 2, 3, 4, 5, 6, 7],
    tcpip: "All 4 layers",
    pdu: "Data → Segment → Packet → Frame → Bits",
    video: "OSI model",
    summary: "Each layer wraps the data from the layer above in its own header (and trailer); the receiver unwraps it.",
    anatomy: {
      what: "Encapsulation puts higher-layer data plus metadata inside lower-layer data units. Decapsulation is the reverse, on the receiving side.",
      why: "Each layer needs its own control information: ports to reach the right app, IP addresses to reach the right network, MAC addresses to reach the right device on the link.",
      how: "L7 defines the data (e.g. an HTTPS request) → L6 formats and encrypts → L4 segments and adds ports, sequence number and checksum → L3 adds IPs, protocol, DSCP → L2 adds a frame header (MACs, type) and trailer (FCS) → L1 sends bits as signals.",
      where: "Every single message that crosses a network, e.g. opening a web page."
    },
    parts: [
      ["L7 Application", "Defines the data (HTTPS request)."],
      ["L6 Presentation", "Formats the request, applies encryption."],
      ["L4 Transport: segment", "Source port, destination port, sequence number, checksum."],
      ["L3 Network: packet", "Source IP, destination IP, protocol, DSCP."],
      ["L2 Data Link: frame", "Source MAC, destination MAC, type + FCS trailer."],
      ["L1 Physical: bits", "NIC sends electrical / light / radio signals."]
    ],
    numbers: [
      ["5", "PDUs: data, segment, packet, frame, bits"],
      ["443", "destination port found when decapsulating HTTPS"]
    ],
    traps: [
      "Only the data link layer adds a TRAILER (the FCS).",
      "Segmentation means only the broken segment needs retransmitting, and each packet can take its own path.",
      "Decapsulation checks: frame FCS → IP header checksum → transport checksum + reassembly by sequence number → destination port.",
      "Encryption in the HTTPS example happens at the Presentation layer (L6)."
    ],
    tree: {
      n: "Encapsulation (send = top → down)",
      c: [
        { n: "L7 Data", d: "HTTPS request" },
        { n: "L6 Format + encrypt" },
        { n: "L4 Segment", c: [{ n: "Src/dst port" }, { n: "Sequence number" }, { n: "Checksum" }] },
        { n: "L3 Packet", c: [{ n: "Src/dst IP" }, { n: "Protocol" }, { n: "DSCP" }] },
        { n: "L2 Frame", c: [{ n: "Src/dst MAC" }, { n: "Type" }, { n: "FCS trailer" }] },
        { n: "L1 Bits → signals" },
        { n: "Decapsulation (receive = bottom → up)", c: [{ n: "Check FCS, read type" }, { n: "Check IP header checksum" }, { n: "Transport checksum + reassemble" }, { n: "Deliver to port 443" }] }
      ]
    },
    terms: [
      ["Encapsulation", "Iekapsulēšana", "Wrapping data with lower-layer headers."],
      ["Decapsulation", "Dekapsulācija", "Removing headers on the way up."],
      ["Segmentation", "Segmentēšana", "Splitting data into smaller pieces."],
      ["Packet", "Pakete", "Layer 3 PDU."],
      ["Frame", "Kadrs", "Layer 2 PDU."],
      ["Trailer", "Noslēgums", "Data added at the end of a frame (FCS)."]
    ],
    related: ["osi", "web-flow", "tcp", "ethernet"],
    questions: [
      { t: "order", q: "Order the PDUs during encapsulation (top → bottom).", o: ["Data", "Segment", "Packet", "Frame", "Bits"] },
      { t: "match", q: "Match the PDU with its layer.", p: [["Segment", "Transport (L4)"], ["Packet", "Network (L3)"], ["Frame", "Data Link (L2)"], ["Bits", "Physical (L1)"]] },
      { t: "sort", q: "Which layer adds this field?", b: ["L4 Transport", "L3 Network", "L2 Data Link"], i: [["Source port", 0], ["Sequence number", 0], ["Source IPv4 address", 1], ["DSCP", 1], ["Protocol", 1], ["Source MAC address", 2], ["Type", 2], ["Frame checksum (FCS)", 2]] },
      { t: "mc", q: "In the HTTPS example, where is encryption applied?", o: ["Presentation layer (L6)", "Transport layer (L4)", "Network layer (L3)", "Physical layer (L1)"], a: 0 },
      { t: "mc", q: "Which layer adds both a header AND a trailer?", o: ["Data Link (L2)", "Network (L3)", "Transport (L4)", "Application (L7)"], a: 0 },
      { t: "order", q: "Order the decapsulation steps on the receiver.", o: ["Check the frame FCS and read the type", "Strip the frame to get the IP packet", "Check the IP header checksum", "Verify the transport checksum and reassemble by sequence number", "Deliver to the destination port (443)"] },
      { t: "mc", q: "What is a benefit of segmentation?", o: ["On an error, only that segment must be resent", "It encrypts data", "It removes the need for IP addresses", "It makes frames bigger than 1518 bytes"], a: 0 },
      { t: "tf", q: "Decapsulation goes from the lower layers up to the higher layers.", a: true },
      { t: "mc", q: "What turns frames into physical signals?", o: ["The network interface card (NIC)", "The DNS server", "The TCP window", "The router's routing table"], a: 0 },
      { t: "type", q: "What is the transport layer PDU called when using TCP?", a: ["segment", "segments"], ph: "one word" },
      { t: "mc", q: "When decapsulating an HTTPS request, which destination port is found?", o: ["443", "80", "53", "22"], a: 0 },
      { t: "mc", q: "The 'Protocol' field in the IP header tells the receiver...", o: ["Which protocol is encapsulated inside (e.g. TCP)", "Which IP version is used", "The MAC address", "The application's port"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    id: "dns",
    num: 15,
    title: "DNS system",
    lv: "DNS sistēma",
    abbr: "DNS",
    layers: [7],
    tcpip: "Application",
    pdu: "Data (UDP/TCP 53)",
    video: "DNS",
    summary: "The internet's phone book: resolves names like lu.lv to IP addresses through root, TLD and authoritative servers.",
    anatomy: {
      what: "The Domain Name System: an automated service that finds the IP address that matches a domain name (FQDN).",
      why: "Remembering IP addresses is impractical. Names are easier, and owners can change a domain's IP without changing the name.",
      how: "The host asks its configured DNS server. The server checks its records/cache; if the answer isn't there, a recursive server asks root → TLD → authoritative server, caches the answer and replies. The client then connects to that IP.",
      where: "Every web visit, e-mail delivery (MX), and service discovery."
    },
    parts: [
      ["Recursive DNS", "Stores nothing except cache, but knows where to find answers."],
      ["Authoritative DNS", "Stores the records of its zone and answers recursive servers."],
      ["Root server", "Points to the TLD servers."],
      ["TLD server", "Points to the domain's authoritative server."],
      ["Message sections", "Question, Answer, Authority, Additional."],
      ["Record types", "A (IPv4), AAAA (IPv6), NS (name server), MX (mail)."],
      ["ccTLD / gTLD", "Country code (2 chars: .lv, .au) / generic (> 2 chars: .com, .org)."]
    ],
    numbers: [
      ["53", "DNS port"],
      ["2", "characters in every ccTLD"],
      ["4", "message sections"],
      ["4", "main record types A, AAAA, NS, MX"]
    ],
    traps: [
      "DNS normally uses UDP (low latency) but uses TCP for large responses, between DNS servers, and DNS-over-HTTPS.",
      "Recursive servers do NOT keep zone files, only a temporary cache.",
      "Resolution order: root → TLD → authoritative.",
      ".com = business, .org = non-profit, .lv = Latvia, .au = Australia."
    ],
    tree: {
      n: "DNS",
      c: [
        { n: "Name → IP (FQDN)" },
        { n: "Transport", c: [{ n: "UDP 53 (normal)" }, { n: "TCP: large, server-to-server, DoH" }] },
        { n: "Records", c: [{ n: "A" }, { n: "AAAA" }, { n: "NS" }, { n: "MX" }] },
        { n: "Message", c: [{ n: "Question" }, { n: "Answer" }, { n: "Authority" }, { n: "Additional" }] },
        { n: "Hierarchy", c: [{ n: "Root" }, { n: "TLD", c: [{ n: "ccTLD .lv .au" }, { n: "gTLD .com .org" }] }, { n: "Authoritative (zone)" }] },
        { n: "Servers", c: [{ n: "Recursive", d: "cache, finds answers" }, { n: "Authoritative", d: "owns zone records" }] }
      ]
    },
    terms: [
      ["Fully Qualified Domain Name", "Pilnībā kvalificēts domēna vārds", "Full name like www.lu.lv."],
      ["Zone", "Zona", "Part of the namespace a server is responsible for."],
      ["Top-level domain", "Augšējā līmeņa domēns", ".com, .org, .lv ..."],
      ["Recursive resolver", "Rekursīvais DNS serveris", "Finds answers on behalf of clients."],
      ["Authoritative server", "Autoritatīvais DNS serveris", "Holds the official records."],
      ["Cache", "Kešatmiņa", "Temporary store of recent answers."]
    ],
    related: ["app-protocols", "web-flow", "udp"],
    questions: [
      { t: "order", q: "A recursive DNS server resolves a name it doesn't know. Order the steps.", o: ["Recursive server asks a root name server", "Root returns the TLD server", "Recursive server asks the TLD server", "TLD returns the authoritative server's address", "Recursive server asks the authoritative server and gets the IP"] },
      { t: "match", q: "Match the DNS message section.", p: [["Question", "The question for the name server"], ["Answer", "Records that answer the question"], ["Authority", "Records pointing to an authority"], ["Additional", "Records with extra information"]] },
      { t: "sort", q: "ccTLD or gTLD?", b: ["ccTLD", "gTLD"], i: [[".lv", 0], [".au", 0], [".de", 0], [".com", 1], [".org", 1], [".net", 1]] },
      { t: "mc", q: "Which server stores the records for its zone?", o: ["Authoritative DNS", "Recursive DNS", "DHCP server", "Root switch"], a: 0 },
      { t: "mc", q: "Why does DNS normally use UDP?", o: ["Low latency for short queries", "It needs guaranteed delivery", "TCP can't carry names", "UDP encrypts the data"], a: 0 },
      { t: "sort", q: "Does DNS use UDP or TCP here?", b: ["UDP", "TCP"], i: [["Typical client query", 0], ["Very large response", 1], ["Communication between DNS servers", 1], ["DNS-over-HTTPS", 1]] },
      { t: "order", q: "Order a simple DNS lookup from the client's view.", o: ["Host needs the IP of lu.lv", "Query is sent to the configured DNS server", "DNS server finds the matching record", "DNS server replies with the IP", "Client connects to that IP"] },
      { t: "tf", q: "A DNS server temporarily stores (caches) records it has learned.", a: true },
      { t: "mc", q: "The .org TLD is meant for...", o: ["Non-profit organisations", "Businesses", "Australia", "Governments only"], a: 0 },
      { t: "mc", q: "What does FQDN stand for?", o: ["Fully Qualified Domain Name", "Fast Query Domain Network", "Final Quality DNS Node", "File Queue Domain Name"], a: 0 },
      { t: "mc", q: "How long is a ccTLD?", o: ["Always 2 characters", "Always 3 characters", "More than 2 characters", "Any length"], a: 0 },
      { t: "mc", q: "Which record type points to a mail server?", o: ["MX", "A", "NS", "AAAA"], a: 0 },
      { t: "tf", q: "Recursive DNS servers store complete zone files.", a: false, x: "They only keep a temporary cache. Authoritative servers own the zone records." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    id: "web-flow",
    num: 16,
    title: "Network flow when opening a website",
    lv: "Datortīkla plūsmas, atverot tīmekļa vietni",
    abbr: "WEB",
    layers: [3, 4, 6, 7],
    tcpip: "All layers in action",
    pdu: "All of them",
    video: "how the internet works",
    summary: "From typing a URL to a rendered page: HTTP(S) choice → DNS → TCP handshake → TLS → GET.",
    anatomy: {
      what: "The sequence of protocols that runs when you enter a URL in the browser.",
      why: "It ties together nearly every topic: application protocols, DNS, TCP, encryption, IP routing and the layers below.",
      how: "1) Choose HTTP (port 80) or HTTPS (port 443). 2) Find the IP with DNS: cache first, then a query (DoH or UDP 53). 3) TCP three-way handshake. 4) TLS session (with SNI and ALPN). 5) First GET request, then receive HTML, CSS and other files the browser needs to render.",
      where: "Every time you open a website."
    },
    parts: [
      ["HTTP / HTTPS", "80 unencrypted / 443 encrypted. Almost every site uses HTTPS today."],
      ["DNS", "Cache first; else DoH (encrypted) or UDP 53 (not encrypted)."],
      ["TCP handshake", "SYN → SYN-ACK → ACK."],
      ["TLS", "Transport Layer Security: encrypts the conversation with that server."],
      ["SNI", "Server Name Indication: tells the server which hostname we want."],
      ["ALPN", "Application-Layer Protocol Negotiation: agrees on e.g. HTTP/2."],
      ["GET", "First request; the server returns HTML, CSS, JS, images."]
    ],
    numbers: [
      ["80", "HTTP"],
      ["443", "HTTPS"],
      ["53", "DNS over UDP"],
      ["3", "handshake messages"]
    ],
    traps: [
      "The DNS cache is checked BEFORE asking other servers.",
      "TLS is set up right AFTER the TCP connection, before the first GET.",
      "Plain DNS over UDP 53 is not encrypted; DNS-over-HTTPS is."
    ],
    tree: {
      n: "Opening https://lu.lv",
      c: [
        { n: "1. HTTP 80 or HTTPS 443?" },
        { n: "2. DNS", c: [{ n: "Check cache" }, { n: "DoH or UDP 53" }] },
        { n: "3. TCP", c: [{ n: "SYN" }, { n: "SYN-ACK" }, { n: "ACK" }] },
        { n: "4. TLS (+ SNI, ALPN)" },
        { n: "5. HTTP GET → HTML, CSS, files" }
      ]
    },
    terms: [
      ["Transport Layer Security", "Transporta slāņa drošība", "Encrypts the connection."],
      ["Server Name Indication", "Servera nosaukuma norāde", "Hostname sent during the TLS handshake."],
      ["Application-Layer Protocol Negotiation", "Lietojumslāņa protokola saskaņošana", "Chooses the HTTP version."],
      ["DNS over HTTPS", "DNS caur HTTPS", "Encrypted DNS queries."],
      ["URL", "Saite (URL)", "Address typed in the browser."]
    ],
    related: ["dns", "tcp", "app-protocols", "encapsulation"],
    questions: [
      { t: "order", q: "Order what happens when you open an HTTPS site.", o: ["Browser chooses HTTPS and port 443", "DNS finds the IP address", "TCP three-way handshake", "TLS session is established", "Browser sends the first GET", "Browser receives HTML, CSS and files"] },
      { t: "mc", q: "Which port does HTTPS use?", o: ["443", "80", "53", "8080"], a: 0 },
      { t: "mc", q: "Why do almost all sites use HTTPS today?", o: ["HTTP doesn't encrypt data", "HTTPS doesn't need DNS", "HTTP is slower on fiber", "HTTPS uses UDP"], a: 0 },
      { t: "mc", q: "What happens right after the TCP connection is set up?", o: ["The TLS session is established", "A DNS query", "A DHCP Discover", "The first GET"], a: 0 },
      { t: "mc", q: "What is checked before a DNS query is sent to other servers?", o: ["Whether the answer is already cached", "The MAC table", "The TCP window size", "The FCS"], a: 0 },
      { t: "match", q: "Match the term.", p: [["TLS", "Encrypts communication with the server"], ["SNI", "Tells the server which hostname is wanted"], ["ALPN", "Negotiates the application protocol (e.g. HTTP/2)"], ["DoH", "DNS queries sent encrypted over HTTPS"]] },
      { t: "mc", q: "What is the first HTTP request the browser sends?", o: ["GET", "POST", "PUT", "FIN"], a: 0 },
      { t: "sort", q: "Which TCP/IP layer is each protocol on?", b: ["Application", "Transport", "Internet"], i: [["HTTPS", 0], ["DNS", 0], ["TCP", 1], ["UDP", 1], ["IPv4", 2], ["IPv6", 2]] },
      { t: "tf", q: "Unencrypted DNS uses UDP port 53.", a: true },
      { t: "mc", q: "After the GET, what does the browser receive?", o: ["HTML, CSS and other files needed to render the page", "A new IP address", "A MAC table", "A SYN-ACK"], a: 0 },
      { t: "order", q: "Order the TCP messages before TLS starts.", o: ["SYN", "SYN-ACK", "ACK"] }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    id: "cisco-ios",
    num: 17,
    title: "Cisco IOS use & configuration",
    lv: "Cisco IOS lietošana un konfigurēšana",
    abbr: "IOS",
    layers: [2, 3],
    tcpip: "Device management",
    pdu: "-",
    video: "router switch",
    summary: "Command modes, moving between them, and the basic hardening + saving of a Cisco device.",
    anatomy: {
      what: "Cisco IOS is the operating system on Cisco routers and switches, configured through a command line.",
      why: "Network devices need names, passwords, interface settings and saved configurations, all of which you set through IOS.",
      how: "User EXEC (>) lets you monitor only. 'enable' takes you to privileged EXEC (#). 'configure terminal' enters global config, which leads to sub-modes such as line (console/SSH/Telnet access) and interface (ports). Changes go into running-config (RAM) and must be copied to startup-config (NVRAM) to survive a reboot.",
      where: "Every Cisco switch and router you set up in the lab or at work."
    },
    parts: [
      ["User EXEC  Switch>", "Monitoring commands only."],
      ["Privileged EXEC  Switch#", "Full access, reach config from here."],
      ["Global config  Switch(config)#", "Device-wide settings (hostname, service password-encryption)."],
      ["Line config  Switch(config-line)#", "Console, SSH and Telnet access."],
      ["Interface config  Switch(config-if)#", "Switch ports and router interfaces."],
      ["running-config", "In RAM: changes apply immediately, lost on power off."],
      ["startup-config", "In NVRAM: survives power off."]
    ],
    numbers: [
      ["2", "main command modes: user and privileged"],
      ["NVRAM", "where startup-config lives"],
      ["RAM", "where running-config lives"]
    ],
    traps: [
      "enable: user → privileged; disable: privileged → user.",
      "exit from global config → privileged EXEC; exit from a sub-mode → one step back.",
      "Hostnames must start with a letter, have no spaces, and use only letters, digits and dashes.",
      "Passwords are set separately for console, vty (virtual terminal) and privileged access.",
      "Forgot 'copy running-config startup-config'? Your changes are gone after a reboot."
    ],
    tree: {
      n: "Cisco IOS",
      c: [
        { n: "User EXEC >", c: [{ n: "enable ↓" }] },
        { n: "Privileged EXEC #", c: [{ n: "disable ↑" }, { n: "configure terminal ↓" }, { n: "copy running-config startup-config" }] },
        { n: "Global config", c: [{ n: "hostname" }, { n: "service password-encryption" }, { n: "line console 0 → line mode" }, { n: "line vty 0 15 → line mode" }, { n: "interface ... → interface mode" }] },
        { n: "Configs", c: [{ n: "running-config (RAM)" }, { n: "startup-config (NVRAM)" }] }
      ]
    },
    terms: [
      ["User EXEC mode", "Lietotāja režīms", "Monitoring only."],
      ["Privileged EXEC mode", "Priviliģētais režīms", "Full control, entry to configuration."],
      ["Global configuration mode", "Globālās konfigurācijas režīms", "Device-wide configuration."],
      ["Line configuration mode", "Līnijas konfigurācijas režīms", "Console/SSH/Telnet access."],
      ["Interface configuration mode", "Interfeisa konfigurācijas režīms", "Ports and interfaces."],
      ["Non-volatile RAM", "NVRAM", "Memory that survives power off."]
    ],
    related: ["switching", "routing", "security"],
    questions: [
      { t: "match", q: "Match the prompt with the mode.", p: [["Switch>", "User EXEC"], ["Switch#", "Privileged EXEC"], ["Switch(config)#", "Global configuration"], ["Switch(config-line)#", "Line configuration"], ["Switch(config-if)#", "Interface configuration"]] },
      { t: "type", q: "Which command takes you from user EXEC to privileged EXEC mode?", a: ["enable", "en"], ph: "command", mono: true },
      { t: "type", q: "Which command takes you from privileged EXEC to global configuration mode?", a: ["configure terminal", "conf t", "config t", "configure t", "conf terminal"], ph: "command", mono: true },
      { t: "order", q: "Order the commands to set a console password, starting at Switch>.", o: ["enable", "configure terminal", "line console 0", "password cisco", "login"] },
      { t: "mc", q: "Where is the startup-config stored?", o: ["NVRAM", "RAM", "Flash cache of the browser", "The DHCP server"], a: 0 },
      { t: "mc", q: "Where is the running-config stored?", o: ["RAM", "NVRAM", "ROM", "On the console cable"], a: 0 },
      { t: "type", q: "Which command saves the current configuration so it survives a reboot?", a: ["copy running-config startup-config", "copy run start", "copy run startup-config", "copy running-config start", "write memory", "write", "wr"], ph: "command", mono: true },
      { t: "mc", q: "Which global config command encrypts all plain-text passwords?", o: ["service password-encryption", "enable password", "encrypt all", "crypto key generate"], a: 0 },
      { t: "mc", q: "Which is a valid hostname according to the rules?", o: ["Core-SW1", "1Switch", "Core SW", "Sw#1"], a: 0, x: "Start with a letter, no spaces, only letters, digits and dashes." },
      { t: "tf", q: "User EXEC mode lets you change the device configuration.", a: false },
      { t: "mc", q: "You type 'exit' in global configuration mode. Where are you now?", o: ["Privileged EXEC", "User EXEC", "Line configuration", "The device reboots"], a: 0 },
      { t: "mc", q: "Which mode is used to configure console, SSH and Telnet access?", o: ["Line configuration", "Interface configuration", "User EXEC", "ROMMON"], a: 0 },
      { t: "mc", q: "Which mode configures switch ports?", o: ["Interface configuration", "Line configuration", "User EXEC", "Privileged EXEC"], a: 0 },
      { t: "mc", q: "After a reboot all your changes are gone. Why?", o: ["running-config was never copied to startup-config", "NVRAM is too small", "The hostname was invalid", "Telnet was enabled"], a: 0 }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    id: "security",
    num: 18,
    title: "Network security",
    lv: "Datoru tīklu drošība",
    abbr: "SEC",
    layers: [1, 2, 3, 4, 5, 6, 7],
    tcpip: "All layers",
    pdu: "-",
    video: "firewall",
    summary: "Threats, vulnerabilities, malware and the defences that reduce risk.",
    anatomy: {
      what: "Protecting the network and its data from attacks, physical threats and malware.",
      why: "Attackers aim for 4 things: information theft, data loss/manipulation, identity theft and disruption of service.",
      how: "Find the vulnerabilities (technological, configuration, policy), protect against physical threats, and mitigate with backups, updates, AAA and firewalls.",
      where: "Every layer: from locked server rooms (L1) to firewalls filtering IPs and ports (L3/L4) to URL filtering (L7)."
    },
    parts: [
      ["Technological weaknesses", "Insecure TCP/IP protocols (HTTP, FTP), OS flaws, network equipment flaws."],
      ["Configuration weaknesses", "Default settings, guessable passwords, unsecured accounts, misconfigured services/devices."],
      ["Policy weaknesses", "No disaster recovery plan, weak authentication policy."],
      ["Physical threats", "Hardware, environmental, electrical, maintenance."],
      ["Malware", "Virus, worm, Trojan horse."],
      ["AAA", "Authentication, authorization, accounting."],
      ["Firewalls", "Packet filtering (IP/MAC), application filtering (ports), URL filtering."]
    ],
    numbers: [
      ["4", "attack goals"],
      ["3", "vulnerability types"],
      ["4", "physical threat types"],
      ["3", "malware types"],
      ["3", "firewall filtering types"]
    ],
    traps: [
      "Virus: needs a file to be run. Worm: spreads by itself, no human action. Trojan: looks legitimate, doesn't infect other files.",
      "Authentication = WHO can access, authorization = WHAT they can do, accounting = RECORD of actions.",
      "Application filtering decides by PORT; packet filtering by IP/MAC.",
      "Backups are one of the most important protections against data destruction and hardware failure."
    ],
    tree: {
      n: "Network security",
      c: [
        { n: "Attack goals", c: [{ n: "Information theft" }, { n: "Data loss / manipulation" }, { n: "Identity theft" }, { n: "Disruption of service" }] },
        { n: "Vulnerabilities", c: [{ n: "Technological" }, { n: "Configuration" }, { n: "Policy" }] },
        { n: "Physical threats", c: [{ n: "Hardware" }, { n: "Environmental" }, { n: "Electrical" }, { n: "Maintenance" }] },
        { n: "Malware", c: [{ n: "Virus" }, { n: "Worm" }, { n: "Trojan horse" }] },
        { n: "Mitigation", c: [{ n: "Backups" }, { n: "Updates / patches" }, { n: "AAA" }, { n: "Firewalls", c: [{ n: "Packet filtering" }, { n: "Application filtering" }, { n: "URL filtering" }] }] }
      ]
    },
    terms: [
      ["Firewall", "Ugunsmūris", "Controls traffic between networks."],
      ["Worm", "Tārps", "Self-spreading malware."],
      ["Virus", "Vīruss", "Attaches to programs, needs execution."],
      ["Trojan horse", "Trojas zirgs", "Disguised as legitimate software."],
      ["Authentication", "Autentifikācija", "Who can access the network."],
      ["Authorization", "Autorizācija", "What a user may do."],
      ["Accounting", "Ierakstu veidošana", "Recording user actions."],
      ["Backup", "Rezerves kopija", "Copy of data/config files."]
    ],
    related: ["wireless", "app-protocols", "cisco-ios"],
    questions: [
      { t: "sort", q: "Virus, worm or Trojan horse?", b: ["Virus", "Worm", "Trojan"], i: [["Attaches its code to other programs", 0], ["Does nothing until the file is run", 0], ["Spreads with no human action", 1], ["Spreads across many devices by itself", 1], ["Looks like legitimate software", 2], ["Doesn't infect other files", 2]] },
      { t: "match", q: "Match the AAA component.", p: [["Authentication", "Who can access the network"], ["Authorization", "What the user is allowed to do"], ["Accounting", "Keeps a record of user actions"]] },
      { t: "match", q: "Match the firewall type.", p: [["Packet filtering", "Allows/blocks by IP and MAC address"], ["Application filtering", "Allows/blocks by port"], ["URL filtering", "Allows/blocks by URL or keywords"]] },
      { t: "sort", q: "Which physical threat?", b: ["Hardware", "Environmental", "Electrical", "Maintenance"], i: [["Broken server hardware", 0], ["Server room too hot", 1], ["Voltage drop / power loss", 2], ["No spare parts, poor cabling", 3]] },
      { t: "sort", q: "Which type of vulnerability?", b: ["Technological", "Configuration", "Policy"], i: [["Unencrypted protocols like HTTP and FTP", 0], ["Operating system security holes", 0], ["Default settings left unchanged", 1], ["Easily guessed passwords", 1], ["No disaster recovery plan", 2], ["Weak password policy", 2]] },
      { t: "mc", q: "One of the most important defences against data destruction and hardware failure?", o: ["Backups of data and configuration files", "Using Telnet", "Turning off the firewall", "Using hubs"], a: 0 },
      { t: "tf", q: "A worm needs a human to run it before it can spread.", a: false, x: "That's a virus. Worms spread by themselves." },
      { t: "mc", q: "Which is NOT one of the 4 main attack goals?", o: ["Speeding up the network", "Information theft", "Identity theft", "Disruption of service"], a: 0 },
      { t: "mc", q: "Why keep software (including anti-malware) up to date?", o: ["To patch known vulnerabilities", "To get faster cables", "To change MAC addresses", "To enable Telnet"], a: 0 },
      { t: "mc", q: "A DDoS attack mainly aims at...", o: ["Disruption of service", "Identity theft", "Data manipulation", "Fixing bugs"], a: 0 },
      { t: "mc", q: "HTTP and FTP are examples of which weakness?", o: ["Insecure (unencrypted) TCP/IP protocols", "Policy weakness", "Environmental threat", "Electrical threat"], a: 0 },
      { t: "mc", q: "Where does a firewall sit?", o: ["Between networks, controlling traffic between them", "Inside the CPU", "Only on the DNS server", "Inside the cable"], a: 0 }
    ]
  }
);
