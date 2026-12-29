(function () {
    'use strict';
    class Component extends PageLogic {
        state = { q: 0, job: 0, cap: 3, all: true, ur: 0, us: 4, mem: true, playing: false, after: true };
        componentDidMount() {
            this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
            this.onMq = () => (this.mq.matches ? this.stop() : this.start());
            this.mq.addEventListener('change', this.onMq);
            this.onMq();
        }
        componentWillUnmount() { clearTimeout(this.tu); clearInterval(this.t); clearTimeout(this.t2); this.mq.removeEventListener('change', this.onMq); }
        cycle() { clearInterval(this.t); this.t = setInterval(() => this.setState((s) => ({ q: (s.q + 1) % 3 })), 8000); }
        start() { if (this.ub) this.utick(this.state.us > 4 ? 4 : this.state.us); if (this.seen) (this.state.mem ? this.cycle() : this.reveal()); this.setState({ playing: true }); }
        stop() { clearTimeout(this.tu); clearInterval(this.t); clearTimeout(this.t2); this.setState({ playing: false }); }
        stageRef = (el) => { if (el === this.el) return; if (this.free) this.free(); this.el = el; this.free = el ? this.draw(el, [[0, 4, 1], [3, 5, 2], [1, 5, 2]]) : null; };
        hold() { clearInterval(this.t); clearTimeout(this.t2); this.seen = true; }
        intro() {
            if (this.seen || !this.state.playing) return;
            this.seen = true; this.setState({ mem: false, q: 0 }); this.reveal();
        }
        reveal() { clearTimeout(this.t2); this.t2 = setTimeout(() => { this.setState({ mem: true }); this.cycle(); }, 7000); }
        draw(el, SX) {
            const cv = el.querySelector('canvas'), c = cv.getContext('2d'), N = 460, TAU = 6.28318, pts = [];
            let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
            for (let i = 0; i < N; i++) {
                const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.399963, d = i % 5 ? 1 : .35 + .55 * rnd(); const q = Math.sqrt(rnd()), b = rnd() * TAU;
                pts.push({ x: r * Math.cos(a) * d, y: y * d, z: r * Math.sin(a) * d, s: Math.floor(rnd() * 6), ix: q * Math.cos(b), iy: q * Math.sin(b), d: rnd(), r: 1.1 + 1.7 * rnd() });
            }
            const near = (i, f, dist, n) => pts.map((p, j) => [dist(pts[i], p), j]).filter((x) => x[1] !== i && f(pts[x[1]])).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
            const D3 = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2, D2 = (a, b) => (a.ix - b.ix) ** 2 + (a.iy - b.iy) ** 2, L3 = [], L2 = [];
            pts.forEach((p, i) => { near(i, () => true, D3, 3).forEach((j) => { if (j > i) L3.push([i, j]); }); near(i, (o) => o.s === p.s, D2, 1).forEach((j) => L2.push([i, j])); });
            const NM = [["J. Chen", 0, 58, -28], ["Price change", 2, 38, 52], ["M. Patel", 0, 14, 48], ["Dallas renewal", 3, -22, -38], ["Credit policy", 1, -50, 28], ["Line 4 upgrade", 3, -58, -24], ["Supplier contract", 1, 72, 40], ["A. Torres", 0, 30, -62], ["College fund", 3, -6, 66], ["Safety check", 2, -36, 64], ["Board minutes", 1, -14, -72], ["Hiring plan", 3, -78, 20], ["Q3 forecast", 1, 8, -52], ["Night crew", 0, -34, 8], ["Store launch", 3, 52, 8], ["New filter", 2, -8, 18], ["R. Osei", 0, 40, -8], ["Audit file", 1, -14, 47], ["Plant hours", 2, 26, 20], ["Texas region", 3, -44, -52], ["Tax filing", 1, 2, 82], ["L. Novak", 0, -15, -47], ["Site plan", 1, 60, -60], ["Fleet budget", 2, -62, -60]].map((n) => { const la = n[2] * .01745, lo = n[3] * .01745, p = { n: n[0], k: n[1], a: 0, sd: 1, x: Math.cos(la) * Math.sin(lo), y: -Math.sin(la), z: Math.cos(la) * Math.cos(lo), l: [] }; p.l = pts.map((o, j) => [D3(p, o), j]).sort((a, b) => a[0] - b[0]).slice(0, 5).map((x) => x[1]); return p; });
            let W = 0, H = 0, S = [], A = [], B = [110, 40], raf = 0, on = true, t = this.state.mem ? 1 : 0, e = t, rot = .6, r0 = 0, nq = -1, tm = 0, last = 0, key = '', mq = window.matchMedia('(prefers-reduced-motion: reduce)');
            const size = () => {
                const k = Math.min(2, window.devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight; cv.width = W * k; cv.height = H * k; c.setTransform(k, 0, 0, k, 0, 0);
                const at = (q) => [...el.querySelectorAll(q)].map((x) => [x.offsetLeft, x.offsetTop, x.offsetHeight]); S = at('[data-s]'); A = at('[data-a]'); const b = el.querySelector('[data-c]'); B = [b.offsetWidth / 2, b.offsetHeight / 2]; key = ''; if (!on && W) paint();
            };
            const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
            const curve = (a, b, bend) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return [a, [mx + (b[1] - a[1]) * bend, my - (b[0] - a[0]) * bend], b]; };
            const on2 = (q, u) => { const v = 1 - u; return [v * v * q[0][0] + 2 * u * v * q[1][0] + u * u * q[2][0], v * v * q[0][1] + 2 * u * v * q[1][1] + u * u * q[2][1]]; };
            const part = (q, u0, u1) => { c.beginPath(); for (let i = 0; i <= 18; i++) { const p = on2(q, u0 + (u1 - u0) * i / 18); i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); };
            const paint = () => {
                const ph = W < 560, cx = W / 2, cy = H * (ph ? .46 : .485), R = ph ? Math.min(W * .37, 150) : Math.min(W * .275, H * .37), ir = ph ? 38 : Math.min(56, W * .066), og = ph ? 0 : Math.max(108, Math.min(122, W * .143)), ca = Math.cos(rot), sa = Math.sin(rot);
                c.clearRect(0, 0, W, H);
                A = [...el.querySelectorAll('[data-a]')].map((x) => [x.offsetLeft, x.offsetTop, x.offsetWidth / 2, x.offsetHeight / 2]);
                const g = c.createRadialGradient(cx, cy, 0, cx, cy, R * 1.75); g.addColorStop(0, 'rgba(40,120,106,' + .62 * t + ')'); g.addColorStop(.55, 'rgba(24,76,68,' + .5 * t + ')'); g.addColorStop(1, 'rgba(10,28,26,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
                const P = pts.map((p) => {
                    const x = p.x * ca + p.z * sa, z = p.z * ca - p.x * sa, k = ease((t * 1.5) - p.d * .5), s = S[p.s] || [cx, cy, 0], out = ph ? 0 : (s[0] < cx ? 1 : -1) * og, dn = ph ? (s[1] < cy ? 78 : -78) : 0;
                    return [(s[0] + out + p.ix * ir) * (1 - k) + (cx + x * R) * k, (s[1] + dn + p.iy * ir) * (1 - k) + (cy + p.y * R) * k, z * k, p.r * (1 + z * .35 * k), k];
                });
                c.lineWidth = 1; c.strokeStyle = 'rgba(150,176,168,' + .34 * (1 - t) + ')'; c.beginPath(); if (t < 1) L2.forEach(([i, j]) => { c.moveTo(P[i][0], P[i][1]); c.lineTo(P[j][0], P[j][1]); }); c.stroke();
                [[-2, -.2, .13], [-.2, .35, .28], [.35, 2, .55]].forEach(([a, b, al]) => { c.strokeStyle = 'rgba(140,205,190,' + al * ease(t * 2 - 1) + ')'; c.beginPath(); L3.forEach(([i, j]) => { const z = (P[i][2] + P[j][2]) / 2; if (z >= a && z < b) { c.moveTo(P[i][0], P[i][1]); c.lineTo(P[j][0], P[j][1]); } }); c.stroke(); });
                P.forEach((p) => { const f = (p[2] + 1) / 2; c.fillStyle = 'rgba(' + (p[4] > .5 ? '196,236,225,' + (.25 + .75 * f) : '150,176,168,.8') + ')'; c.beginPath(); c.arc(p[0], p[1], Math.max(.8, p[3]), 0, TAU); c.fill(); });
                if (t > .6) { const f = ease((t - .6) * 2.5); S.forEach((s, i) => { const dx = cx - s[0], dy = cy - s[1], l = Math.hypot(dx, dy), q0 = ph ? 44 : 62, q = curve([s[0] + dx / l * q0, s[1] + dy / l * q0], [cx - dx / l * R * .98, cy - dy / l * R * .98], (i % 2 ? .12 : -.12)); c.strokeStyle = 'rgba(140,205,190,' + .4 * f + ')'; c.lineWidth = 1.2; part(q, 0, 1); const u = (tm * .32 + i * .17) % 1; c.fillStyle = 'rgba(214,244,236,' + f + ')'; const p = on2(q, u); c.beginPath(); c.arc(p[0], p[1], 2.6, 0, TAU); c.fill(); }); }
                if (t < .5) { const f = 1 - t * 2; c.lineCap = 'round'; c.strokeStyle = 'rgba(255,150,115,' + f + ')'; c.lineWidth = 2.2; c.setLineDash([2, 8]); c.lineDashOffset = -tm * 14; A.forEach((a) => { c.beginPath(); c.moveTo(cx, cy); c.lineTo(a[0], a[1]); c.stroke(); }); c.setLineDash([]); }
                if (t < .6) nq = -1;
                if (t > .6) {
                    const f = ease((t - .6) * 2.5), cr = Math.cos(r0), sr = Math.sin(r0), src = SX[this.state.q], box = [[cx, cy, B[0] + 16, B[1] + 16], [cx, H, W, ph ? 40 : 56], [cx, 0, W, ph ? 76 : 52]];
                    if (e > 0 || this.state.mem) A.forEach((a, i) => { box.push([a[0], a[1], a[2] + 8, a[3] + 8]); const s = S[src[i]]; if (!s) return;[curve(s, a, .1), curve(a, [cx, cy], -.14)].forEach((q) => { for (let u = 0; u <= 1; u += .125) { const p = on2(q, u); box.push([p[0], p[1], 7, 7]); } }); });
                    if (!ph) { const q = curve([cx, cy], [W, 260], .1); for (let u = 0; u <= 1; u += .1) { const p = on2(q, u); box.push([p[0], p[1], 12, 7]); } }
                    S.forEach((s) => box.push([s[0], s[1], ph ? 52 : 66, 44]));
                    c.font = "500 14px Geist, Arial, sans-serif"; c.textBaseline = 'middle'; c.lineJoin = 'round';
                    const snap = mq.matches || !this.state.playing || nq !== this.state.q; nq = this.state.q;
                    const chips = []; NM.forEach((n) => {
                        const x = n.x * cr + n.z * sr, z = n.z * cr - n.x * sr, X = cx + x * R, Y = cy + n.y * R, w = c.measureText(n.n).width + 38;
                        const free = (sd) => { const bx = [X + sd * (w / 2 - 13), Y, w / 2, 14], m = n.a > .5 ? 1 : 4; return bx[0] - bx[2] > 6 && bx[0] + bx[2] < W - 6 && box.every((b) => Math.abs(b[0] - bx[0]) - b[2] - bx[2] > m || Math.abs(b[1] - bx[1]) - b[3] - bx[3] > m) ? bx : null; };
                        let bx = z > .12 ? free(n.sd) : null; if (!bx && z > .12 && (snap || n.a < .05)) { bx = free(-n.sd); if (bx) n.sd = -n.sd; }
                        const go = bx ? 1 : 0; n.a = snap ? go : n.a + Math.max(-.04, Math.min(.04, go - n.a)); const al = n.a * f; if (al < .02) return;
                        bx = bx || [X + n.sd * (w / 2 - 13), Y, w / 2, 14]; box.push([bx[0], bx[1], bx[2] + 4, bx[3] + 5]);
                        c.lineWidth = 1.5; c.strokeStyle = 'rgba(191,227,217,' + .8 * al + ')'; c.beginPath(); n.l.forEach((j) => { c.moveTo(X, Y); c.lineTo(P[j][0], P[j][1]); }); c.stroke();
                        chips.push(() => {
                            c.globalAlpha = al; c.fillStyle = '#14342f'; c.strokeStyle = '#7fb0a6'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(bx[0] - bx[2], Y - 14, w, 28, 14); c.fill(); c.stroke();
                            const gx = n.sd > 0 ? X : X + 13 - w + 13; c.fillStyle = '#bfe3d9'; c.beginPath();
                            if (n.k === 0) c.arc(gx, Y, 5, 0, TAU); else if (n.k === 1) c.rect(gx - 4.5, Y - 4.5, 9, 9); else (n.k === 2 ? [[0, -6.5], [6.5, 0], [0, 6.5], [-6.5, 0]] : [[0, -6], [5.2, -3], [5.2, 3], [0, 6], [-5.2, 3], [-5.2, -3]]).forEach((q, i) => { i ? c.lineTo(gx + q[0], Y + q[1]) : c.moveTo(gx + q[0], Y + q[1]); });
                            c.closePath(); c.fill(); c.fillStyle = '#f0faf7'; c.fillText(n.n, gx + 12, Y + 1); c.globalAlpha = 1;
                        });
                    }); chips.forEach((d) => d());
                }
                if (e > 0) {
                    const gl = c.createRadialGradient(cx, cy, 0, cx, cy, R * .62); gl.addColorStop(0, 'rgba(255,106,61,' + .6 * e + ')'); gl.addColorStop(1, 'rgba(255,106,61,0)'); c.fillStyle = gl; c.beginPath(); c.arc(cx, cy, R * .62, 0, TAU); c.fill();
                    const src = SX[this.state.q]; c.lineCap = 'round';
                    A.forEach((a, i) => {
                        const s = S[src[i]]; if (!s) return; const l = Math.hypot(a[0] - s[0], a[1] - s[1]), o = (ph ? 40 : 58) / l, q1 = curve([s[0] + (a[0] - s[0]) * o, s[1] + (a[1] - s[1]) * o], a, .1), q2 = curve(a, [cx, cy], -.14);
                        c.strokeStyle = '#ff6a3d'; c.lineWidth = 2.4; part(q1, 0, Math.min(1, e * 2)); if (e > .5) part(q2, 0, e * 2 - 1);
                        if (e === 1) { const u = (tm * .5 + i * .3) % 2, p = u < 1 ? on2(q1, u) : on2(q2, u - 1); c.fillStyle = '#ffe3d9'; c.beginPath(); c.arc(p[0], p[1], 4, 0, TAU); c.fill(); }
                    });
                    const out = ph ? [cx, H + 4] : [W + 4, 260], q9 = ph ? curve([cx, cy], out, 0) : curve([cx, cy], out, .1); if (window.innerWidth > 1000 && e > .7) { c.strokeStyle = '#ff6a3d'; c.lineWidth = 2.4; part(q9, 0, (e - .7) / .3); if (e === 1) { const p = on2(q9, (tm * .4) % 1); c.fillStyle = '#ffe3d9'; c.beginPath(); c.arc(p[0], p[1], 4, 0, TAU); c.fill(); } }

                }
            };
            let q0 = this.state.q;
            const loop = (now) => {
                raf = requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (!on || !W) return;
                const s = this.state, still = mq.matches || !s.playing, goal = s.mem ? 1 : 0; if (s.q !== q0) { q0 = s.q; size(); e = still ? 1 : 0; }
                if (still) { t = goal; e = goal; } else { t += Math.sign(goal - t) * Math.min(Math.abs(goal - t), dt / 1.7); const eg = goal && t > .92 ? 1 : 0; e += Math.sign(eg - e) * Math.min(Math.abs(eg - e), dt / (eg ? 1.1 : .3)); if (s.playing) { tm += dt; r0 = .3 * Math.sin(tm * .11); rot = .6 + r0; } }
                const k = [t, e, rot, tm, s.q, s.playing, W, H].join(); if (k !== key) { key = k; paint(); }
            };
            const ro = new ResizeObserver(size), io = new IntersectionObserver((x) => { on = x[x.length - 1].isIntersecting; if (x[x.length - 1].intersectionRatio > .4) this.intro(); }, { threshold: [0, .45] });
            size(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(size); ro.observe(el); io.observe(el); paint(); raf = requestAnimationFrame(loop);
            return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
        }
        uiRef = (el) => {
            if (el === this.ue) return; if (this.uo) this.uo.disconnect(); this.ue = el; if (!el) { clearTimeout(this.tu); return; }
            this.uo = new IntersectionObserver((x) => { if (!this.ub && x[x.length - 1].isIntersecting && this.state.playing) { this.ub = true; this.ugo(0, 0); } }, { threshold: .3 }); this.uo.observe(el);
        };
        ugo(q, n) { this.ub = true; this.setState({ ur: q, us: this.state.playing ? n : 4 }); if (this.state.playing) this.utick(n); }
        utick(n) { clearTimeout(this.tu); this.tu = setTimeout(() => { if (!this.state.playing) return; const u = this.state.us; if (u < 4) { this.setState({ us: u + 1 }); this.utick(u + 1); } else if (u === 4) this.ugo((this.state.ur + 1) % 3, 0); }, [2600, 3400, 3200, 3000, 9000][n]); }
        renderVals() {
            const s = this.state, o = {}, D = '#0f2624', L = '#ffffff', H = '#ff6a3d';
            const Q = [["An advisor asks", "What did we promise the Rivera family?", ["Search the CRM notes", "Look for the goals letter", "Call J. Chen, who is on leave"], "We promised to rebalance their plan by April 15, before the college payment.", [["Rivera plan", "CRM", 0, "3 versions"], ["March review", "Meeting", 4, "No notes shared"], ["Goals letter", "Document", 1, "No access"]]], ["A sales rep asks", "Why has the Dallas store stopped ordering?", ["Check the order system", "Scroll through old emails", "Ask finance, then wait"], "A damaged delivery on May 3. Their credit is still open, so settle that first.", [["Order history", "ERP", 3, "Shows when, not why"], ["Credit request", "Ticket", 5, "Waiting on finance"], ["Manager’s note", "Email", 2, "In one inbox"]]], ["A plant engineer asks", "Line 4 is overheating. What worked last time?", ["Search three folders", "Ask the night shift", "Find the one person who knows"], "The cooling filter was blocked. Replace it and follow repair guide 12.", [["Repair guide 12", "Document", 1, "In three folders"], ["Filter replaced", "Ticket", 5, "Closed, no detail"], ["Night shift notes", "Chat", 2, "Buried in chat"]]]][s.q], sh = s.mem;
            [o.role, o.qt] = Q;[o.c0, o.c1, o.c2] = Q[2]; o.ans = Q[3];
            Q[4].forEach((r, i) => { o['r' + i] = r[0]; o['k' + i] = r[1]; o['x' + i] = sh ? r[1] : r[3]; o['z' + i] = 'cxr cz' + r[2] + (sh ? '' : ' cxx'); });
            o.mT = !sh; o.mS = sh; o.mTb = sh ? D : L; o.mTf = sh ? L : D; o.mSb = sh ? L : D; o.mSf = sh ? D : L;
            o.sOn = sh ? 1 : 0; o.tOn = sh ? 0 : 1; o.sV = sh ? 'visible' : 'hidden'; o.tV = sh ? 'hidden' : 'visible';
            o.cap_ = sh ? 'One memory. Every fact keeps its source.' : 'Six systems. Nothing linked.';
            o.foot_ = sh ? 'The next person with access gets the same answer, in any office and any AI tool.' : 'The next person to ask starts again from nothing.';
            o.goT = () => { this.hold(); this.setState({ mem: false }); }; o.goS = () => { this.hold(); this.setState({ mem: true }); };
            [0, 1, 2].forEach((i) => { const a = s.q === i; o['qo' + i] = a; o['qb' + i] = a ? H : 'transparent'; o['ask' + i] = () => { this.hold(); this.setState({ q: i }); }; });
            o.stage = this.stageRef;
            [o.fg, o.fo, o.fx, o.fy, o.fr, o.fd, o.fw, o.fl, o.ft] = [["Late invoice", "Reminder", "5 invoices owed", "3 invoices owed", "Payments", "Invoices, payments", "Finance head", "Check payments first", "To the client"], ["New hire", "Joining plan", "Laptop on day three", "Laptop on day one", "Joining policy", "Employee record", "HR head", "Order laptops early", "To the manager"], ["Prompt", "New feature", "Saves card data", "Saves no card data", "Security rules", "Code, standards", "Tech lead", "Keep card data out", "To production"]][s.job]; o.fb = (s.job === 2 ? 'Code' : 'ERPNext records') + ', rules and past lessons';
            o.hA = s.after ? 'visible' : 'hidden'; o.hB = s.after ? 'hidden' : 'visible';
            for (let i = 0; i < 6; i++) o['cv' + i] = s.cap === i ? 'visible' : 'hidden';
            [o.b0, o.k0b, o.b1, o.k1b] = [["Order 4182", "ERP", "Delivery dates", "ERP"], ["Product brief", "Document", "Brand rules", "Document"], ["Closed books", "ERP", "Last review", "Document"], ["Client history", "CRM", "Meeting notes", "Meeting"], ["Visit process", "Document", "Permissions", "Policy"], ["Sales data", "ERP", "Region names", "Data"]][s.cap];
            o.pzA = s.playing ? 'block' : 'none'; o.pzB = s.playing ? 'none' : 'block';
            {
                const R = [["Late payments", "Which clients are late on payment? Draft a reminder for each.", [1, 0], [["ERP", "Reading open invoices", "Found 3 late invoices"], ["CRM", "Reading past emails", "Found their promises"], ["Facts", "Writing 3 reminders", "3 reminders written"], ["Draft", "Matching the amounts", "Every amount matches"]], "3 reminders are ready", "Nothing is sent until you approve.", "Approve and send", "Approved and sent", "Saved to the ERP and CRM."], ["Low stock", "Which stores will run out this week, and what should we move?", [3, 1], [["Warehouse", "Reading store sales", "2 stores out by Friday"], ["ERP", "Reading the stock", "Austin has spare stock"], ["Facts", "Planning the transfer", "Transfer plan written"], ["Draft", "Testing cost and time", "On time and in budget"]], "The transfer plan is ready", "No stock moves until you approve.", "Approve transfer", "Approved, transfer booked", "Saved to the ERP."], ["New hire", "Plan the first week for Maria, who joins on Monday.", [1, 2], [["ERP", "Reading role and team", "Found role and manager"], ["Database", "Reading joining rules", "4 things to set up"], ["Facts", "Writing the first week", "First week written"], ["Draft", "Checking access rules", "Access matches the role"]], "The joining plan is ready", "No invites go out until you approve.", "Approve plan", "Approved, invites sent", "Saved to the ERP."]], r = R[s.ur], u = s.us, wk = [1, 1, 2, 3], dn = [2, 2, 3, 4];
                const W8 = ['Ready', 'Ready', 'Waits for the facts', 'Waits for the draft']; let a = 0, b = 0;
                for (let i = 0; i < 4; i++) {
                    const st = u >= dn[i] ? 2 : u === wk[i] ? 1 : 0; a += st === 2; b += st === 1; const A = r[3][i];
                    o['ur' + i] = 'us' + st; o['ut' + i] = st === 2 ? A[2] : st ? A[1] : W8[i]; o['uf' + i] = A[0]; o['ul' + i] = ['Waiting', 'Working', 'Done'][st]; o['uy' + i] = u === 1 && r[2].includes(i) ? 'uhot' : '';
                }
                o.uct = [a && a + ' done', b && b + ' working', 4 - a - b && 4 - a - b + ' waiting'].filter(Boolean).join(', ');
                R.forEach((q, i) => { o['uo' + i] = i === s.ur; o['uc' + i] = i === s.ur ? 'uon' : ''; o['uq' + i] = () => this.ugo(i, 1); });
                o.uqt = r[1]; o.uvq = u ? 'visible' : 'hidden'; o.uvl = u ? 'hidden' : 'visible'; o.ubr = u ? 'Ask or speak' : 'Listening: ' + r[0].toLowerCase();
                o.uvw = u < 4 ? 'visible' : 'hidden'; o.uva = u === 4 ? 'visible' : 'hidden'; o.uvd = u === 5 ? 'visible' : 'hidden'; o.uww = u ? 'Nothing needs you yet.' : 'Your request comes first.';
                [o.uat, o.uas, o.uab, o.udt, o.uds] = r.slice(4); o.uel = this.uiRef; o.uap = () => { clearTimeout(this.tu); this.setState({ us: 5 }); };
                o.umic = () => this.ugo((s.ur + (u ? 1 : 0)) % 3, 0);
            }
            for (let i = 0; i < 3; i++) {
                const b = s.job === i;
                o['jo' + i] = b; o['jb' + i] = b ? D : '#e6eeea'; o['jf' + i] = b ? L : D;
                o['job' + i] = () => this.setState({ job: i });
            }
            const j = [
                ['Plan tomorrow’s visits', 'Orders, complaints', 'Best past plans', 'Credit rules', 'Visit plan'],
                ['Add loyalty points', 'Customer feedback', 'Past specifications', 'Security rules', 'Full specification'],
                ['Train every store', 'Product facts', 'The best trainer', 'Brand rules', 'Training guide']][s.job];
            [o.jgoal, o.jr, o.jd, o.jc, o.jout] = j;
            o.jgoal = ['Visit request', 'Feature idea', 'New product'][s.job]; o.jout = ['Visit plan', 'Product spec', 'Training guide'][s.job];
            for (let i = 0; i < 6; i++) {
                const a = s.cap === i;
                o['co' + i] = a; o['cb' + i] = a ? H : L; o['cl' + i] = a ? H : '#a9c2ba'; o['ca' + i] = a ? 'up 1.1s linear infinite both' : 'none'; o['cd' + i] = a ? 'flex' : 'none';
                o['cap' + i] = () => this.setState({ cap: i });
            }
            [false, true].forEach((v, i) => {
                const a = s.all === v;
                o['mo' + i] = a; o['mb' + i] = a ? D : L; o['mf' + i] = a ? L : D; o['mx' + i] = () => this.setState({ all: v });
            });
            o.mb = s.all ? H : '#c9d9d2'; o.ms = s.all ? 1 : 0.45;
            o.mtext = s.all ? 'Every department can create all of it.' : 'A few skilled people create a few things.';
            const t = s.after;
            o.dA = t ? 'flex' : 'none'; o.dB = t ? 'none' : 'flex'; o.qA = t; o.qB = !t;
            o.wA = t ? D : L; o.cA = t ? L : D; o.wB = t ? L : D; o.cB = t ? D : L;
            o.seeA = () => this.setState({ after: true }); o.seeB = () => this.setState({ after: false });
            o.ps = s.playing ? 'running' : 'paused';
            o.playLabel = s.playing ? 'Pause' : 'Play';
            o.toggle = () => (s.playing ? this.stop() : this.start());
            return o;
        }
    }
    startPart('page', Component);
})();
