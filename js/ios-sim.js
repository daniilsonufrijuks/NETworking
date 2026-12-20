window.NET = window.NET || { topics: [] };
NET.arcade = NET.arcade || {};
NET.arcade.custom = NET.arcade.custom || {};

(() => {
  "use strict";

  const tr = NET.t;
  const fresh = () => ({
    hostname: "Switch",
    console: { pw: null, login: false },
    vty: { pw: null, login: false },
    secret: null,
    encrypt: false,
    ifaces: {}
  });
  const clone = (o) => JSON.parse(JSON.stringify(o));

  const then = ` ${tr("then")} `;
  const MISSIONS = [
    { t: tr("Enter privileged EXEC mode"), hint: "enable", ok: (s) => s.mode === "priv" },
    { t: tr("Enter global configuration mode"), hint: "configure terminal", ok: (s) => s.mode === "config" },
    { t: tr("Rename the switch to SW-Floor1"), hint: "hostname SW-Floor1", ok: (s) => s.run.hostname.toLowerCase() === "sw-floor1" },
    { t: tr("Enter console line configuration"), hint: "line console 0", ok: (s) => s.mode === "line" && s.line === "console" },
    { t: tr("Set the console password to cisco and require login"), hint: `password cisco  ${then}  login`, ok: (s) => s.run.console.pw === "cisco" && s.run.console.login },
    { t: tr("Go back to global configuration mode"), hint: "exit", ok: (s) => s.mode === "config" },
    { t: tr("Protect privileged mode with the secret class"), hint: "enable secret class", ok: (s) => s.run.secret === "class" },
    { t: tr("Set password cisco + login on the virtual terminal lines 0-15"), hint: `line vty 0 15  ${then}  password cisco  ${then}  login`, ok: (s) => s.run.vty.pw === "cisco" && s.run.vty.login },
    { t: tr("Encrypt all plain-text passwords"), hint: `service password-encryption   ${tr("(works from global config)")}`, ok: (s) => s.run.encrypt },
    { t: tr("Return to privileged EXEC mode"), hint: "end", ok: (s) => s.mode === "priv" },
    { t: tr("Save the configuration so it survives a reboot"), hint: "copy running-config startup-config", ok: (s) => s.saved && JSON.stringify(s.run) === JSON.stringify(s.startup) }
  ];

  const SUFFIX = { user: ">", priv: "#", config: "(config)#", line: "(config-line)#", if: "(config-if)#" };
  const MODE_NAME = {
    user: tr("user EXEC"),
    priv: tr("privileged EXEC"),
    config: tr("global configuration"),
    line: tr("line configuration"),
    if: tr("interface configuration")
  };
  const fakeHash = (s) => {
    let h = 7;
    for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return h.toString(16).toUpperCase().padStart(8, "0") + (h ^ 0x5a5a5a5a).toString(16).toUpperCase().padStart(8, "0");
  };

  NET.arcade.custom.ios = function runIOS(root, api) {
    const { esc, icon } = api;
    const s = { mode: "user", line: null, iface: null, run: fresh(), startup: fresh(), saved: false, mission: 0, hist: [], hIdx: 0, won: !!api.getBest("ios") };

    /* -------------------- command table -------------------- */
    const toConfigSub = {
      line: (a) => {
        s.mode = "line";
        s.line = a;
      }
    };
    const exitTo = (m) => () => {
      s.mode = m;
      s.line = s.iface = null;
    };
    const showRun = (cfg) => {
      const pw = (p) => (cfg.encrypt ? `password 7 ${fakeHash(p).slice(0, 12)}` : `password ${p}`);
      const lines = ["Building configuration...", "", "Current configuration:", "!"];
      if (cfg.encrypt) lines.push("service password-encryption", "!");
      lines.push(`hostname ${cfg.hostname}`, "!");
      if (cfg.secret) lines.push(`enable secret 5 $1$${fakeHash(cfg.secret).slice(0, 4)}$${fakeHash(cfg.secret + "x")}`, "!");
      Object.entries(cfg.ifaces).forEach(([n, i]) => {
        lines.push(`interface ${n}`);
        if (i.desc) lines.push(` description ${i.desc}`);
        if (i.ip) lines.push(` ip address ${i.ip}`);
        if (i.shut) lines.push(" shutdown");
        lines.push("!");
      });
      lines.push("line con 0");
      if (cfg.console.pw) lines.push(` ${pw(cfg.console.pw)}`);
      if (cfg.console.login) lines.push(" login");
      lines.push("line vty 0 15");
      if (cfg.vty.pw) lines.push(` ${pw(cfg.vty.pw)}`);
      if (cfg.vty.login) lines.push(" login");
      lines.push("!", "end");
      return lines.join("\n");
    };

    const C = [
      // user + priv
      { k: ["enable"], m: ["user", "priv"], run: () => { s.mode = "priv"; } },
      { k: ["disable"], m: ["priv"], run: () => { s.mode = "user"; } },
      { k: ["configure", "terminal"], m: ["priv"], run: () => {
        s.mode = "config";
        return "Enter configuration commands, one per line.  End with CNTL/Z.";
      } },
      { k: ["copy", "running-config", "startup-config"], m: ["priv"], run: save },
      { k: ["write", "memory"], m: ["priv"], run: save },
      { k: ["write"], m: ["priv"], run: save },
      { k: ["show", "running-config"], m: ["priv"], run: () => showRun(s.run) },
      { k: ["show", "startup-config"], m: ["priv"], run: () => (s.saved ? showRun(s.startup) : "startup-config is not present") },
      { k: ["show", "version"], m: ["user", "priv"], run: () => "Cisco IOS Software, C2960 Software (NetLingo simulator)\nUptime is 0 minutes" },
      { k: ["reload"], m: ["priv"], run: () => {
        s.run = clone(s.startup);
        s.mode = "user";
        return { cls: "tip", text: `Reloading...\n\n${tr("running-config was replaced with startup-config. Anything you didn't save is gone!")}` };
      } },
      { k: ["exit"], m: ["user", "priv"], run: () => {
        s.mode = "user";
        return tr("Session closed. Press Enter to log in again.");
      } },
      // global config
      { k: ["hostname", "<word>"], m: ["config"], run: ([n]) => {
        if (!/^[A-Za-z][A-Za-z0-9-]{0,62}$/.test(n))
          return { cls: "err", text: tr("% Hostname must start with a letter and use only letters, digits and dashes (no spaces).") };
        s.run.hostname = n;
      } },
      { k: ["enable", "secret", "<word>"], m: ["config"], run: ([p]) => { s.run.secret = p; } },
      { k: ["enable", "password", "<word>"], m: ["config"], run: () => ({ cls: "tip", text: tr("(Accepted, but 'enable secret' is the stronger, hashed option.)") }) },
      { k: ["service", "password-encryption"], m: ["config"], run: () => { s.run.encrypt = true; } },
      { k: ["no", "service", "password-encryption"], m: ["config"], run: () => { s.run.encrypt = false; } },
      { k: ["line", "console", "0"], m: ["config"], run: () => toConfigSub.line("console") },
      { k: ["line", "vty", "0", "<num>"], m: ["config"], run: ([n]) => {
        if (+n !== 15 && +n !== 4) return { cls: "err", text: tr("% Use line vty 0 15 (all 16 lines) or line vty 0 4.") };
        toConfigSub.line("vty");
      } },
      { k: ["interface", "<rest>"], m: ["config"], run: ([n]) => {
        const name = n.toLowerCase().replace(/\s+/g, "");
        if (!/^(f|fa|fastethernet|g|gi|gigabitethernet)\d\/\d{1,2}$|^vlan\d+$/.test(name))
          return { cls: "err", text: tr("% Try: interface fastethernet0/1, interface gigabitethernet0/1 or interface vlan 1") };
        s.iface = name;
        s.run.ifaces[name] = s.run.ifaces[name] || {};
        s.mode = "if";
      } },
      { k: ["exit"], m: ["config"], run: exitTo("priv") },
      { k: ["end"], m: ["config", "line", "if"], run: exitTo("priv") },
      // line config
      { k: ["password", "<word>"], m: ["line"], run: ([p]) => { s.run[s.line].pw = p; } },
      { k: ["login"], m: ["line"], run: () => {
        s.run[s.line].login = true;
        if (!s.run[s.line].pw) return { cls: "tip", text: "% Login disabled on line until a password is set" };
      } },
      { k: ["exit"], m: ["line", "if"], run: () => {
        s.mode = "config";
        s.line = s.iface = null;
      } },
      // interface config
      { k: ["description", "<rest>"], m: ["if"], run: ([d]) => { s.run.ifaces[s.iface].desc = d; } },
      { k: ["shutdown"], m: ["if"], run: () => { s.run.ifaces[s.iface].shut = true; } },
      { k: ["no", "shutdown"], m: ["if"], run: () => {
        s.run.ifaces[s.iface].shut = false;
        return `%LINK-5-CHANGED: Interface ${s.iface}, changed state to up`;
      } },
      { k: ["ip", "address", "<word>", "<word>"], m: ["if"], run: ([ip, mask]) => { s.run.ifaces[s.iface].ip = `${ip} ${mask}`; } }
    ];

    function save() {
      s.startup = clone(s.run);
      s.saved = true;
      return "Destination filename [startup-config]?\nBuilding configuration...\n[OK]";
    }

    function matchCmd(cmd, toks) {
      const args = [];
      let ti = 0;
      for (let ki = 0; ki < cmd.k.length; ki++) {
        const k = cmd.k[ki];
        const t = toks[ti];
        if (k === "<rest>") {
          if (ti >= toks.length) return null;
          args.push(toks.slice(ti).join(" "));
          return { args, exact: true };
        }
        if (t === undefined) return null;
        if (k === "<word>") args.push(t);
        else if (k === "<num>") {
          if (!/^\d+$/.test(t)) return null;
          args.push(t);
        } else if (!k.startsWith(t.toLowerCase())) return null;
        ti++;
      }
      if (ti !== toks.length) return null;
      return { args, exact: cmd.k.every((k, i) => k.startsWith("<") || k === toks[i].toLowerCase()) };
    }

    function find(mode, toks) {
      const hits = C.filter((c) => c.m.includes(mode)).map((c) => ({ c, r: matchCmd(c, toks) })).filter((h) => h.r);
      if (hits.length <= 1) return hits[0] || null;
      const exact = hits.filter((h) => h.r.exact);
      if (exact.length) return exact[0];
      const lens = new Set(hits.map((h) => h.c.k.length));
      return lens.size === hits.length ? hits.sort((a, b) => a.c.k.length - b.c.k.length)[0] : { ambiguous: true };
    }

    function exec(line) {
      const toks = line.trim().split(/\s+/).filter(Boolean);
      if (!toks.length) return null;
      if (toks[0] === "?" || toks[0] === "help") return { cls: "tip", text: helpText() };
      if (toks[0].toLowerCase() === "do" && ["config", "line", "if"].includes(s.mode)) {
        const h = find("priv", toks.slice(1));
        if (h && !h.ambiguous) return h.c.run(h.r.args);
      }
      let h = find(s.mode, toks);
      if (!h && (s.mode === "line" || s.mode === "if")) {
        h = find("config", toks);
      }
      if (h && h.ambiguous) return { cls: "err", text: `% Ambiguous command:  "${line.trim()}"` };
      if (h) return h.c.run(h.r.args);
      const elsewhere = ["user", "priv", "config", "line", "if"].find((m) => m !== s.mode && find(m, toks) && !find(m, toks).ambiguous);
      let text = `% Invalid input detected at '^' marker.`;
      if (elsewhere)
        text += `\n{tip}${tr("Tip: that command works in {a} mode. You are in {b} mode.", { a: MODE_NAME[elsewhere], b: MODE_NAME[s.mode] })}`;
      return { cls: "err", text };
    }

    function helpText() {
      const seen = new Set();
      const list = C.filter((c) => c.m.includes(s.mode))
        .map((c) => c.k.join(" ").replace("<word>", "WORD").replace("<num>", "N").replace("<rest>", "NAME"))
        .filter((x) => !seen.has(x) && seen.add(x));
      return `${tr("Commands in {mode} mode:", { mode: MODE_NAME[s.mode] })}\n  ${list.join("\n  ")}`;
    }

    function complete(input) {
      const toks = input.split(/\s+/);
      const last = toks.pop().toLowerCase();
      const pos = toks.length;
      const cands = new Set();
      C.filter((c) => c.m.includes(s.mode) || ((s.mode === "line" || s.mode === "if") && c.m.includes("config"))).forEach((c) => {
        const ok = toks.every((t, i) => c.k[i] && !c.k[i].startsWith("<") && c.k[i].startsWith(t.toLowerCase()));
        const k = c.k[pos];
        if (ok && k && !k.startsWith("<") && k.startsWith(last)) cands.add(k);
      });
      if (cands.size === 1) return [...toks.map((t, i) => t), [...cands][0]].join(" ") + " ";
      return null;
    }

    /* -------------------- UI -------------------- */
    root.innerHTML = `
      <div class="game">
        <div class="lesson-top">
          <button class="icon-btn" data-quit aria-label="${tr("Quit")}">${icon("close")}</button>
          <div class="progress"><i></i></div>
          <span class="pill" data-count></span>
        </div>
        <div class="game-body wide">
          <div class="ios-layout">
            <div>
              <div class="term" data-term>
                <div class="term-out" data-out></div>
                <div class="term-line"><span class="prompt-txt" data-prompt></span><input class="term-in" data-in
                  autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="${tr("Command")}"></div>
              </div>
              <div class="quick-cmds" style="margin-top:10px">
                ${["?", "enable", "conf t", "exit", "end", "show run", "show start", "reload"].map((c) => `<button data-q="${c}">${c}</button>`).join("")}
              </div>
            </div>
            <aside class="card missions">
              <h3>${tr("Missions")}</h3>
              <ol data-missions></ol>
              <button class="btn btn-ghost btn-sm btn-block" style="margin-top:12px" data-hint>${tr("Show hint")}</button>
              <div class="hint-box" data-hintbox hidden></div>
              <div class="mode-map">
                <strong style="margin-top:6px">${tr("Mode map")}</strong>
                <span><code>Switch&gt;</code> ${tr("user")} · <code>enable</code> ↓ · <code>disable</code> ↑</span>
                <span><code>Switch#</code> ${tr("privileged")} · <code>configure terminal</code> ↓</span>
                <span><code>(config)#</code> ${tr("global")} · <code>line …</code> / <code>interface …</code> ↓</span>
                <span><code>exit</code> ${tr("one step back")} · <code>end</code> ${tr("straight to #")}</span>
                <span>${tr("Tab completes, ↑/↓ for history, abbreviations like {cmd} work.", { cmd: "<code>conf t</code>" })}</span>
              </div>
            </aside>
          </div>
        </div>
      </div>`;

    const out = root.querySelector("[data-out]");
    const term = root.querySelector("[data-term]");
    const input = root.querySelector("[data-in]");
    const promptEl = root.querySelector("[data-prompt]");
    const missionsEl = root.querySelector("[data-missions]");
    const hintBox = root.querySelector("[data-hintbox]");
    const bar = root.querySelector(".progress > i");
    const count = root.querySelector("[data-count]");
    root.querySelector("[data-quit]").onclick = api.exit;

    const prompt = () => `${s.run.hostname}${SUFFIX[s.mode]}`;
    const print = (text, cls = "") => {
      String(text)
        .split("\n{tip}")
        .forEach((part, i) => {
          const span = document.createElement("span");
          span.className = i ? "tip" : cls;
          span.textContent = part + "\n";
          out.append(span);
        });
    };

    function renderMissions() {
      missionsEl.innerHTML = MISSIONS.map(
        (m, i) => `<li class="${i < s.mission ? "done" : i === s.mission ? "cur" : ""}">${esc(m.t)}</li>`
      ).join("");
      bar.style.width = `${(s.mission / MISSIONS.length) * 100}%`;
      count.textContent = `${s.mission}/${MISSIONS.length}`;
      hintBox.hidden = true;
    }

    function advance() {
      let moved = false;
      while (s.mission < MISSIONS.length && MISSIONS[s.mission].ok(s)) {
        s.mission++;
        moved = true;
      }
      if (moved) {
        api.sound(s.mission === MISSIONS.length ? "win" : "ok");
        renderMissions();
        if (s.mission === MISSIONS.length) {
          print(`\n*** ${tr("All missions complete! The switch is named, secured, encrypted and saved.")} ***\n`, "ok");
          if (!s.won) {
            s.won = true;
            api.setBest("ios", 1);
            api.addXp(50);
            print(`+50 XP. ${tr("Keep experimenting: try 'reload' before and after saving to see the difference.")}`, "ok");
          }
        }
      }
    }

    function submit() {
      const line = input.value;
      input.value = "";
      print(`${prompt()}${line}`, "cmd");
      if (line.trim()) {
        s.hist.push(line);
        s.hIdx = s.hist.length;
      }
      const res = exec(line);
      if (res !== null && res !== undefined && typeof res !== "boolean") {
        if (typeof res === "object") print(res.text, res.cls);
        else if (typeof res === "string") print(res);
      }
      promptEl.textContent = prompt();
      advance();
      term.scrollTop = term.scrollHeight;
    }

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (s.hIdx > 0) input.value = s.hist[--s.hIdx];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        s.hIdx = Math.min(s.hist.length, s.hIdx + 1);
        input.value = s.hist[s.hIdx] || "";
      } else if (e.key === "Tab") {
        e.preventDefault();
        const c = complete(input.value);
        if (c) input.value = c;
      }
    });
    term.addEventListener("click", () => {
      if (!window.getSelection().toString()) input.focus();
    });
    root.querySelectorAll("[data-q]").forEach((b) =>
      b.addEventListener("click", () => {
        input.value = b.dataset.q;
        submit();
        input.focus();
      })
    );
    root.querySelector("[data-hint]").onclick = () => {
      const m = MISSIONS[s.mission];
      hintBox.hidden = false;
      hintBox.textContent = m ? m.hint : tr("All done! Try 'show running-config' or 'reload'.");
    };

    print(`${tr("NetLingo IOS simulator: a Cisco Catalyst switch with a factory configuration.")}\n${tr("Type ? for available commands. Complete the missions on the right.")}\n`, "tip");
    promptEl.textContent = prompt();
    renderMissions();
    if (matchMedia("(pointer: fine)").matches) input.focus();
  };
})();
