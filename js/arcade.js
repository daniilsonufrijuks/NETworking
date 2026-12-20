window.NET = window.NET || { topics: [] };

(() => {
  "use strict";

  const tr = NET.t;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const any = (a) => a[Math.floor(Math.random() * a.length)];
  const mix = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const bin = (v, w = 8) => v.toString(2).padStart(w, "0");
  const hex = (v, w = 1) => v.toString(16).toUpperCase().padStart(w, "0");

  /** Build a shuffled option list containing `answer` plus up to n-1 unique distractors. */
  function options(answer, distractors, n = 4) {
    const out = [answer];
    for (const d of mix(distractors)) {
      if (out.length >= n) break;
      if (!out.includes(d)) out.push(d);
    }
    return mix(out);
  }

  /* ======================================================================
     Game definitions
     ====================================================================== */
  const LAYER_TERMS = [
    ["Router", 3], ["Switch", 2], ["Bridge", 2], ["Hub", 1], ["UTP cable", 1], ["Fiber-optic cable", 1],
    ["RJ-45 connector", 1], ["Electrical pulses", 1], ["Light pulses", 1], ["Bits", 1],
    ["MAC address", 2], ["Frame", 2], ["LLC sublayer", 2], ["CSMA/CD", 2], ["FCS / CRC check", 2], ["Ethernet frame header", 2],
    ["IP address", 3], ["Packet", 3], ["IPv4", 3], ["IPv6", 3], ["Default gateway", 3], ["TTL field", 3], ["NAT", 3], ["OSPF", 3], ["Routing table", 3],
    ["TCP", 4], ["UDP", 4], ["Port number", 4], ["Segment", 4], ["Three-way handshake", 4], ["Window size", 4], ["Sequence number", 4],
    ["Opening & closing sessions", 5], ["Session management", 5],
    ["Encryption (HTTPS example)", 6], ["Data formatting / compression", 6],
    ["HTTP", 7], ["DNS", 7], ["DHCP", 7], ["FTP", 7], ["SMTP", 7], ["SSH", 7], ["Telnet", 7]
  ];
  const PORTS = [
    ["HTTP", "80"], ["HTTPS", "443"], ["DNS", "53"], ["SSH", "22"], ["Telnet", "23"],
    ["FTP", "20 / 21"], ["DHCP", "67 / 68"], ["SMTP", "25 / 465"]
  ];
  const PORT_REV = [
    ["80", "HTTP"], ["443", "HTTPS"], ["53", "DNS"], ["22", "SSH"], ["23", "Telnet"], ["21", "FTP"], ["20", "FTP"],
    ["67", "DHCP"], ["68", "DHCP"], ["25", "SMTP"], ["465", "SMTP"]
  ];
  const TCPUDP = [
    ["Loading a web page (HTTP)", "TCP"], ["Sending e-mail (SMTP)", "TCP"], ["Remote login with SSH", "TCP"],
    ["File transfer with FTP", "TCP"], ["Telnet session", "TCP"], ["Three-way handshake", "TCP"],
    ["Retransmits lost data", "TCP"], ["Window size & flow control", "TCP"], ["Sequencing of segments", "TCP"],
    ["Connection-oriented", "TCP"], ["20-byte (160-bit) header", "TCP"], ["DNS between two DNS servers", "TCP"],
    ["Live video call", "UDP"], ["Live audio streaming", "UDP"], ["DHCP address request", "UDP"], ["RIP routing updates", "UDP"],
    ["Normal DNS client query", "UDP"], ["Connectionless", "UDP"], ["Best-effort delivery", "UDP"],
    ["8-byte header", "UDP"], ["Can send broadcast / multicast", "UDP"], ["No handshake, lowest latency", "UDP"]
  ];

  const games = [
    {
      id: "binary",
      title: tr("Binary Blitz"),
      icon: "0101",
      color: "var(--blue)",
      topics: ["numbers", "ipv4"],
      desc: tr("Flip bits to build octets and read binary at speed, just like IPv4 addresses."),
      intro: [tr("Set the 8 bits for a decimal number (tap bits or press keys 1-8)."), tr("Or pick the decimal value of a binary octet.")],
      next() {
        const nice = [128, 192, 224, 240, 248, 252, 254, 255, 1, 2, 4, 8, 16, 32, 64, 10, 100, 127, 168, 172, 200];
        const v = Math.random() < 0.5 ? any(nice) : rnd(0, 255);
        if (Math.random() < 0.5)
          return { kind: "bits", sub: tr("Set the bits for"), main: String(v), answerBits: v, explain: `${v} = ${bin(v)}` };
        const ds = [];
        for (let i = 0; i < 8; i++) ds.push(String(v ^ (1 << i)));
        return {
          kind: "mc",
          sub: tr("Binary → decimal"),
          main: bin(v),
          mono: true,
          answer: String(v),
          options: options(String(v), ds),
          explain: `${bin(v)} = ${v}`
        };
      }
    },
    {
      id: "hex",
      title: tr("Hex Hop"),
      icon: "0xF",
      color: "var(--purple)",
      topics: ["numbers", "ipv6"],
      desc: tr("Hexadecimal is how IPv6 and MAC addresses are written. Convert fast."),
      intro: [tr("Hex → decimal, decimal → hex, and binary nibble → hex."), tr("Remember: one hex digit = 4 bits.")],
      next() {
        const kind = rnd(0, 3);
        if (kind === 0) {
          const d = Math.random() < 0.6 ? rnd(10, 15) : rnd(0, 15);
          const ds = [d - 1, d + 1, d + 2, d - 2, 15 - d].filter((x) => x >= 0 && x <= 20).map(String);
          return { kind: "mc", sub: tr("Hex digit → decimal"), main: hex(d), mono: true, answer: String(d), options: options(String(d), ds), explain: `${hex(d)} = ${d}` };
        }
        if (kind === 1) {
          const v = Math.random() < 0.5 ? any([0x0a, 0x10, 0x1f, 0x2a, 0x3c, 0x64, 0x7f, 0x80, 0xa0, 0xc0, 0xc8, 0xdb, 0xf0, 0xfe, 0xff]) : rnd(16, 255);
          const swapped = ((v & 0xf) << 4) | (v >> 4);
          const ds = [swapped, v + 16, v - 16, v + 1, v - 1, v + 10].filter((x) => x >= 0 && x <= 255).map(String);
          return { kind: "mc", sub: tr("Hex byte → decimal"), main: hex(v, 2), mono: true, answer: String(v), options: options(String(v), ds), explain: `${hex(v, 2)} = ${v >> 4}×16 + ${v & 15} = ${v}` };
        }
        if (kind === 2) {
          const d = rnd(0, 15);
          const ds = [d ^ 1, d ^ 2, d ^ 4, d ^ 8].map((x) => hex(x));
          return { kind: "mc", sub: tr("Binary nibble → hex"), main: bin(d, 4), mono: true, answer: hex(d), options: options(hex(d), ds), monoOpts: true, explain: `${bin(d, 4)} = ${d} = ${hex(d)}` };
        }
        const v = rnd(0, 255);
        const swapped = ((v & 0xf) << 4) | (v >> 4);
        const ds = [swapped, v + 1, v - 1, v + 16, v - 16].filter((x) => x >= 0 && x <= 255).map((x) => hex(x, 2));
        return { kind: "mc", sub: tr("Decimal → hex"), main: String(v), answer: hex(v, 2), options: options(hex(v, 2), ds), monoOpts: true, explain: `${v} = ${hex(v, 2)}` };
      }
    },
    {
      id: "ports",
      title: tr("Port Rush"),
      icon: ":443",
      color: "var(--orange)",
      topics: ["app-protocols", "udp"],
      desc: tr("DNS 53, SSH 22, HTTPS 443... drill every port from the exam outline, plus port ranges."),
      intro: [tr("Protocol → port, port → protocol, and port number → range category.")],
      next() {
        const kind = Math.random();
        if (kind < 0.42) {
          const [p, port] = any(PORTS);
          return { kind: "mc", sub: tr("Which port?"), main: p, answer: port, options: options(port, PORTS.map((x) => x[1])), monoOpts: true, explain: tr("{p} uses {port}", { p, port }) };
        }
        if (kind < 0.84) {
          const [port, p] = any(PORT_REV);
          const names = [...new Set(PORTS.map((x) => x[0]))];
          return { kind: "mc", sub: tr("Which protocol uses port"), main: port, mono: true, answer: p, options: options(p, names), explain: tr("Port {port} = {p}", { p, port }) };
        }
        const cat = rnd(0, 2);
        const n = cat === 0 ? rnd(0, 1023) : cat === 1 ? rnd(1024, 49151) : rnd(49152, 65535);
        const cats = [tr("Well-known (0-1023)"), tr("Registered (1024-49151)"), tr("Dynamic (49152-65535)")];
        return { kind: "mc", sub: tr("Port range category"), main: String(n), mono: true, answer: cats[cat], options: cats, cols: "one", explain: `${n} → ${cats[cat]}` };
      }
    },
    {
      id: "layers",
      title: tr("Layer Drop"),
      icon: "L1-7",
      color: "var(--green)",
      topics: ["osi", "encapsulation"],
      desc: tr("Drop each device, protocol and PDU onto the right OSI layer."),
      intro: [tr("You see a device, protocol or term. Pick its OSI layer."), tr("Keys 1-7 work on desktop (1 = L7 at the top).")],
      next() {
        const [en, n] = any(LAYER_TERMS);
        const term = tr(en);
        const opts = NET.layers.map((l) => `L${l.n} ${l.name}`);
        const answer = opts[7 - n];
        return { kind: "mc", sub: tr("Which OSI layer?"), main: term, answer, options: opts, cols: "one", explain: `${term} → ${answer}` };
      }
    },
    {
      id: "addr",
      title: tr("Address Sorter"),
      icon: "IPv4",
      color: "var(--l3)",
      topics: ["ipv4"],
      desc: tr("Unicast, private, loopback, multicast, broadcast or 'this network'? Classify IPv4 addresses."),
      intro: [tr("Read the IPv4 address and classify it."), tr("Ranges: 10/8, 172.16-31, 192.168 private · 127 loopback · 224-239 multicast.")],
      next() {
        const cats = ["Public unicast", "Private", "Loopback", "Multicast", "Broadcast", "This network (0.x)"].map((c) => tr(c));
        const o = () => rnd(0, 255);
        const r = Math.random();
        let c;
        let ip;
        if (r < 0.26) {
          c = 0;
          ip = `${any([8, 23, 31, 45, 52, 77, 81, 91, 93, 104, 130, 142, 151, 185, 193, 200, 212, 217])}.${o()}.${o()}.${rnd(1, 254)}`;
        } else if (r < 0.52) {
          c = 1;
          ip = any([`10.${o()}.${o()}.${rnd(1, 254)}`, `172.${rnd(16, 31)}.${o()}.${rnd(1, 254)}`, `192.168.${o()}.${rnd(1, 254)}`]);
        } else if (r < 0.66) {
          c = 2;
          ip = Math.random() < 0.5 ? "127.0.0.1" : `127.${o()}.${o()}.${rnd(1, 254)}`;
        } else if (r < 0.86) {
          c = 3;
          ip = `${rnd(224, 239)}.${o()}.${o()}.${o()}`;
        } else if (r < 0.94) {
          c = 4;
          ip = "255.255.255.255";
        } else {
          c = 5;
          ip = `0.${o()}.${o()}.${o()}`;
        }
        const why = [
          "Routable on the public internet (unicast range 0-223, not reserved).",
          "Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, used inside LANs behind NAT.",
          "127.0.0.0/8 is loopback: the device itself.",
          "224.0.0.0-239.255.255.255 is multicast.",
          "255.255.255.255 is the limited broadcast address.",
          "0.0.0.0/8 means 'this (current) network'."
        ];
        return { kind: "mc", sub: tr("Classify this address"), main: ip, mono: true, answer: cats[c], options: cats, cols: "three", explain: tr(why[c]) };
      }
    },
    {
      id: "ipv6",
      title: tr("IPv6 Squeeze"),
      icon: "::",
      color: "var(--l2)",
      topics: ["ipv6", "numbers"],
      desc: tr("Compress IPv6 addresses correctly: drop leading zeros, one :: only."),
      intro: [tr("Pick the SHORTEST valid form of the address."), tr("Leading zeros may go; trailing zeros may not; :: only once.")],
      next() {
        const part = () => {
          const r = Math.random();
          if (r < 0.2) return rnd(1, 0xf);
          if (r < 0.4) return rnd(0x10, 0xff);
          if (r < 0.6) return rnd(0x100, 0xfff);
          if (r < 0.8) return any([0x2001, 0xdb8, 0xacad, 0xfe80, 0xa000, 0x1000, 0xc0, 0xb00, 0x10, 0x20, 0xcafe]);
          return rnd(0x1000, 0xffff);
        };
        const h = Array.from({ length: 8 }, part);
        const L = rnd(2, 5);
        const start = rnd(0, 8 - L);
        for (let i = start; i < start + L; i++) h[i] = 0;
        let second = null;
        if (L >= 3 && Math.random() < 0.6) {
          const c = [];
          for (let s = 0; s <= 6; s++) if (s + 2 <= start - 1 || s >= start + L + 1) c.push(s);
          if (c.length) {
            second = any(c);
            h[second] = h[second + 1] = 0;
          }
        }
        const short = (x) => x.toString(16);
        const long = (x) => x.toString(16).padStart(4, "0");
        const squeeze = (fmt, s, len) =>
          `${h.slice(0, s).map(fmt).join(":")}::${h.slice(s + len).map(fmt).join(":")}`;
        const full = h.map(long).join(":");

        if (Math.random() < 0.25) {
          const c = squeeze(short, start, L);
          return {
            kind: "mc",
            sub: tr("How many hextets does :: stand for?"),
            main: c,
            mono: true,
            answer: String(L),
            options: ["2", "3", "4", "5", "6"],
            cols: "three",
            explain: tr("{w} hextets are written, so :: hides {L} zero hextets (8 total).", { w: 8 - L, L })
          };
        }

        const answer = squeeze(short, start, L);
        const ds = [squeeze(long, start, L), h.filter((_, i) => i < start || i >= start + L).map(short).join(":")];
        const trailing = h.findIndex((x, i) => (i < start || i >= start + L) && x !== 0 && x % 16 === 0);
        if (trailing >= 0) {
          const cut = h.map(short);
          cut[trailing] = cut[trailing].replace(/0+$/, "");
          ds.push(`${cut.slice(0, start).join(":")}::${cut.slice(start + L).join(":")}`);
        }
        if (second !== null) {
          ds.push(squeeze(short, second, 2));
          const a = Math.min(start, second);
          const aLen = a === start ? L : 2;
          const b = a === start ? second : start;
          const bLen = b === start ? L : 2;
          ds.push(`${h.slice(0, a).map(short).join(":")}::${h.slice(a + aLen, b).map(short).join(":")}::${h.slice(b + bLen).map(short).join(":")}`);
        }
        ds.push(full);
        return {
          kind: "mc",
          sub: tr("Shortest valid form"),
          main: full,
          mono: true,
          answer,
          options: options(answer, ds.filter((d) => d !== answer)),
          cols: "one",
          monoOpts: true,
          explain: tr("Answer: {answer}. Drop leading zeros and replace the longest zero run with :: once.", { answer })
        };
      }
    },
    {
      id: "switch",
      title: tr("Switch Brain"),
      icon: "MAC",
      color: "var(--l2)",
      topics: ["switching", "ethernet"],
      desc: tr("You are the switch. Read the MAC table and decide: forward, flood or filter?"),
      intro: [tr("A frame arrives. Look at its destination MAC and your MAC table."), tr("Known → forward. Unknown or broadcast → flood (not back out the incoming port).")],
      next() {
        const letters = mix(["A", "B", "C", "D", "E", "7"]);
        const mac = (l) => (l === "FF" ? "FF:FF:FF:FF:FF:FF" : `${l}${l}:${l}${l}:${l}${l}`);
        const forward = (port) => tr("Forward out port {port}", { port });
        const table = letters.slice(0, rnd(2, 3)).map((h) => ({ h, port: rnd(1, 4) }));
        const src = any(letters.slice(0, 4));
        const srcEntry = table.find((e) => e.h === src);
        const inPort = srcEntry ? srcEntry.port : rnd(1, 4);
        const floodLabel = tr("Flood out all ports except {port}", { port: inPort });
        const drop = tr("Filter (drop), it's on the incoming port");
        let dst;
        let answer;
        let explain;
        const r = Math.random();
        const knownOther = table.filter((e) => e.h !== src && e.port !== inPort);
        if (r < 0.5 && knownOther.length) {
          const e = any(knownOther);
          dst = e.h;
          answer = forward(e.port);
          explain = tr("{mac} is in the table on port {port}.", { mac: mac(dst), port: e.port });
        } else if (r < 0.72) {
          dst = "FF";
          answer = floodLabel;
          explain = tr("Broadcast frames are flooded out every port except the one they arrived on.");
        } else if (r < 0.9 || !table.some((e) => e.h !== src)) {
          dst = letters.find((l) => l !== src && !table.some((e) => e.h === l));
          answer = floodLabel;
          explain = tr("{mac} is not in the table (unknown unicast), so the switch floods.", { mac: mac(dst) });
        } else {
          const e = table.find((x) => x.h !== src);
          e.port = inPort;
          dst = e.h;
          answer = drop;
          explain = tr("{mac} lives on port {port}, the same port the frame came in on, so there is nothing to forward.", { mac: mac(dst), port: inPort });
        }
        explain += ` ${tr("(The switch also learns {mac} → port {port}.)", { mac: mac(src), port: inPort })}`;
        const opts = [1, 2, 3, 4].filter((p) => p !== inPort).map(forward);
        opts.push(floodLabel, drop);
        const rows = table.map((e) => `<tr><td>${mac(e.h)}</td><td>${e.port}</td></tr>`).join("");
        return {
          kind: "mc",
          sub: tr("Frame arrives. What does the switch do?"),
          main: `Dst ${mac(dst)}`,
          mono: true,
          html: `<div class="frame-info"><span class="chip">${tr("In on port {port}", { port: inPort })}</span><span class="chip">Src ${mac(src)}</span></div>
                 <table><tr><th>${tr("MAC address")}</th><th>${tr("Port")}</th></tr>${rows}</table>`,
          answer,
          options: opts,
          cols: "one",
          explain
        };
      }
    },
    {
      id: "tcpudp",
      title: tr("TCP or UDP?"),
      icon: "4",
      color: "var(--l4)",
      topics: ["tcp", "udp"],
      desc: tr("Reliable or fast? Sort applications and features to the right transport protocol."),
      intro: [tr("Tap TCP or UDP (keys 1 and 2).")],
      next() {
        const [item, a] = any(TCPUDP);
        return {
          kind: "mc",
          sub: tr("TCP or UDP?"),
          main: tr(item),
          answer: a,
          options: ["TCP", "UDP"],
          cols: "big",
          explain: a === "TCP" ? tr("TCP: reliable, connection-oriented.") : tr("UDP: connectionless, best effort, low latency.")
        };
      }
    },
    {
      id: "ios",
      title: tr("IOS Terminal"),
      icon: ">_",
      color: "#22303a",
      topics: ["cisco-ios"],
      kind: "custom",
      desc: tr("A simulated Cisco switch CLI. Complete the setup missions with real IOS commands.")
    }
  ];

  /* ======================================================================
     Timed round runner
     ====================================================================== */
  function runTimed(g, root, api) {
    const { esc, icon } = api;
    const DURATION = 60000;
    let score = 0;
    let streak = 0;
    let answered = 0;
    let correct = 0;
    let endAt = 0;
    let timer = null;
    let busy = false;
    let finished = true;
    let cur = null;
    let bits = 0;

    root.innerHTML = `
      <div class="game">
        <div class="lesson-top">
          <button class="icon-btn" data-quit aria-label="${tr("Quit")}">${icon("close")}</button>
          <div class="progress timer"><i style="width:100%"></i></div>
          <span class="pill score-pill" data-score>0</span>
        </div>
        <div class="game-body" data-body></div>
      </div>`;
    const body = root.querySelector("[data-body]");
    const bar = root.querySelector(".progress > i");
    const barWrap = root.querySelector(".progress");
    const scoreEl = root.querySelector("[data-score]");
    root.querySelector("[data-quit]").onclick = api.exit;

    const onKey = (e) => {
      if (finished || busy || !cur) return;
      if (cur.kind === "bits") {
        if (/^[1-8]$/.test(e.key)) toggleBit(8 - +e.key);
        else if (e.key === "Enter") {
          e.preventDefault();
          submitBits();
        }
      } else if (/^[1-9]$/.test(e.key)) {
        const b = body.querySelectorAll(".answers .opt")[+e.key - 1];
        if (b) b.click();
      }
    };
    document.addEventListener("keydown", onKey);
    api.onCleanup(() => {
      clearInterval(timer);
      document.removeEventListener("keydown", onKey);
    });

    function intro() {
      const best = api.getBest(g.id);
      body.innerHTML = `
        <div class="card game-intro">
          <div class="gicon" style="background:${g.color}">${esc(g.icon)}</div>
          <h1>${esc(g.title)}</h1>
          <p class="muted">${esc(g.desc)}</p>
          <ul>${g.intro.map((x) => `<li>${esc(x)}</li>`).join("")}<li>${tr("60 seconds. Streaks give bonus points.")}</li></ul>
          ${best ? `<p><strong>${tr("Your best: {n}", { n: best })}</strong></p>` : ""}
          <button class="btn btn-block" data-start>${tr("Start")}</button>
        </div>`;
      body.querySelector("[data-start]").onclick = start;
    }

    function start() {
      score = streak = answered = correct = 0;
      finished = false;
      scoreEl.textContent = "0";
      endAt = Date.now() + DURATION;
      clearInterval(timer);
      timer = setInterval(tick, 100);
      nextQ();
    }

    function tick() {
      const left = endAt - Date.now();
      bar.style.width = `${Math.max(0, (left / DURATION) * 100)}%`;
      barWrap.classList.toggle("low", left < 10000);
      if (left <= 0) {
        clearInterval(timer);
        finish();
      }
    }

    function nextQ() {
      if (finished) return;
      busy = false;
      cur = g.next();
      const cols = cur.cols || "";
      let html = `
        <div class="prompt" data-prompt>
          <div class="p-sub">${esc(cur.sub)}</div>
          <div class="p-main ${cur.mono ? "mono" : ""}">${esc(cur.main)}</div>
          ${cur.html || ""}
          <div class="p-explain" data-explain></div>
        </div>`;
      if (cur.kind === "bits") {
        bits = 0;
        html += `
          <div class="bits">${[7, 6, 5, 4, 3, 2, 1, 0].map((b) => `<button class="bit" data-b="${b}" aria-label="${tr("Bit worth {n}", { n: 1 << b })}">0</button>`).join("")}</div>
          <div class="weights">${[128, 64, 32, 16, 8, 4, 2, 1].map((w) => `<span>${w}</span>`).join("")}</div>
          <div class="bit-sum">= <span data-sum>0</span></div>
          <button class="btn btn-block" data-submit>${tr("Check")}</button>`;
      } else {
        html += `<div class="answers ${cols}">${cur.options
          .map((o, i) => `<button class="opt ${cur.monoOpts ? "mono" : ""}" data-i="${i}">${esc(o)}</button>`)
          .join("")}</div>`;
      }
      body.innerHTML = html;
      if (cur.kind === "bits") {
        body.querySelector(".bits").onclick = (e) => {
          const b = e.target.closest(".bit");
          if (b && !busy) toggleBit(+b.dataset.b);
        };
        body.querySelector("[data-submit]").onclick = submitBits;
      } else {
        body.querySelector(".answers").onclick = (e) => {
          const b = e.target.closest(".opt");
          if (!b || busy) return;
          judge(cur.options[+b.dataset.i] === cur.answer, b);
        };
      }
    }

    function toggleBit(b) {
      bits ^= 1 << b;
      const el = body.querySelector(`.bit[data-b="${b}"]`);
      const on = !!(bits & (1 << b));
      el.classList.toggle("on", on);
      el.textContent = on ? "1" : "0";
      body.querySelector("[data-sum]").textContent = bits;
    }

    function submitBits() {
      if (busy) return;
      judge(bits === cur.answerBits, null);
    }

    function judge(ok, btn) {
      busy = true;
      answered++;
      const prompt = body.querySelector("[data-prompt]");
      if (ok) {
        correct++;
        streak++;
        score += 10 + Math.min(streak - 1, 5) * 2;
        api.sound("ok");
        prompt.classList.add("flash-ok");
        if (btn) btn.classList.add("correct");
      } else {
        streak = 0;
        api.sound("bad");
        prompt.classList.add("flash-bad");
        if (btn) btn.classList.add("wrong");
        body.querySelectorAll(".answers .opt").forEach((b) => {
          if (cur.options[+b.dataset.i] === cur.answer) b.classList.add("correct");
        });
        body.querySelector("[data-explain]").textContent = cur.explain || `${tr("Answer:")} ${cur.answer}`;
      }
      scoreEl.textContent = score;
      setTimeout(nextQ, ok ? 350 : 1600);
    }

    function finish() {
      if (finished) return;
      finished = true;
      const isNew = api.setBest(g.id, score);
      const xp = Math.round(score / 10);
      api.addXp(xp);
      api.sound("win");
      const acc = answered ? Math.round((correct / answered) * 100) : 0;
      body.innerHTML = `
        <div class="card game-intro fade-in">
          <h1>${isNew && score ? tr("New best score!") : tr("Time's up!")}</h1>
          <div class="result-stats" style="margin:16px 0">
            <div class="rstat" style="--rc:var(--yellow)"><small>${tr("Score")}</small><strong>${score}</strong></div>
            <div class="rstat" style="--rc:var(--green)"><small>${tr("Accuracy")}</small><strong>${acc}%</strong></div>
            <div class="rstat" style="--rc:var(--blue)"><small>XP</small><strong>+${xp}</strong></div>
          </div>
          <p class="muted">${tr("Best: {n}", { n: api.getBest(g.id) })} · ${tr("{c}/{n} correct", { c: correct, n: answered })}</p>
          <div class="row stretch">
            <button class="btn" data-again>${tr("Play again")}</button>
            <a class="btn btn-ghost" href="#/arcade">${tr("Arcade")}</a>
          </div>
          <p style="margin-top:16px" class="muted">${tr("Study the theory:")}</p>
          <div class="chips" style="justify-content:center">${g.topics.map((id) => `<a class="chip" href="#/topic/${id}">${esc(api.topicName(id))}</a>`).join("")}</div>
        </div>`;
      body.querySelector("[data-again]").onclick = start;
    }

    intro();
  }

  NET.arcade = {
    games,
    custom: NET.arcade?.custom || {},
    run(g, root, api) {
      if (g.kind === "custom") return NET.arcade.custom[g.id](root, api, g);
      runTimed(g, root, api);
    }
  };
})();
