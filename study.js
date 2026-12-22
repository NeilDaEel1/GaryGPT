// [code, title, notes, question, right, wrong, wrong]
const TOPICS = [
["S1.1","Particulate nature of matter","Elements, compounds, mixtures. Separation: filtration, distillation, chromatography. Temperature in K is proportional to average kinetic energy. K = °C + 273.15.","Which change is sublimation?","Solid to gas","Gas to liquid","Liquid to solid"],
["S1.2","The nuclear atom","Protons and neutrons in the nucleus, electrons outside. Isotopes: same protons, different neutrons. Ar = Σ(mass × abundance). HL: mass spectra.","Isotopes differ in number of","Neutrons","Protons","Electrons"],
["S1.3","Electron configurations","Emission lines show discrete energy levels. Order: 1s 2s 2p 3s 3p 4s 3d. Cr is [Ar]3d5 4s1, Cu is [Ar]3d10 4s1. HL: ionization energy, E = hf.","Configuration of Cu?","[Ar] 3d10 4s1","[Ar] 3d9 4s2","[Ar] 4s2 4p9"],
["S1.4","The mole","n = m/M = N/L = CV. L = 6.02×10²³. Empirical formula is the simplest ratio. Equal gas volumes (same T, P) hold equal moles.","Moles in 36 g of water (M = 18)?","2.0","0.50","18"],
["S1.5","Ideal gases","PV = nRT, R = 8.31. Use Pa, m³, K. STP molar volume 22.7 dm³/mol. Real gases deviate at high P and low T.","Real gases are least ideal at","High P, low T","Low P, high T","Low P, low T"],
["S2.1","The ionic model","Cations and anions in a lattice. High melting point; conducts when molten or aqueous. Smaller, more charged ions give stronger lattices.","Solid NaCl does not conduct because","Ions cannot move","It has no ions","Electrons are shared"],
["S2.2","The covalent model","Shared electron pairs. VSEPR: linear 180°, trigonal planar 120°, tetrahedral 109.5°. Forces: London < dipole-dipole < hydrogen bonding (similar size). HL: formal charge, sigma and pi, hybridization.","Shape of NH3?","Trigonal pyramidal","Trigonal planar","Tetrahedral"],
["S2.3","The metallic model","Cations in delocalized electrons. Conductive and malleable. Stronger with higher charge and smaller radius. HL: transition metals also delocalize d electrons.","Highest melting point?","Al","Na","Mg"],
["S2.4","From models to materials","Bonding triangle uses average electronegativity and difference. Alloys are harder than pure metals. Addition polymers come from alkenes. HL: condensation polymers.","Alloys are harder because","Layers slide less easily","They have no electrons","They become ionic"],
["S3.1","Periodic table","Across a period: radius falls, ionization energy and electronegativity rise. Oxides go basic to acidic. HL: transition metals have variable oxidation states and coloured complexes.","Largest atomic radius?","K","Na","Cl"],
["S3.2","Functional groups","Know alkanes, alkenes, alkynes, halogenoalkanes, alcohols, aldehydes, ketones, acids, esters, amines. Homologous series differ by CH2. HL: isomerism, IR, 1H NMR, MS.","–CHO is an","Aldehyde","Ketone","Alcohol"],
["R1.1","Measuring enthalpy changes","Q = mcΔT. ΔH = −Q/n. Exothermic: ΔH negative, surroundings warm up.","An exothermic reaction has","Negative ΔH","Positive ΔH","Zero ΔH"],
["R1.2","Energy cycles","Hess: ΔH is path independent. ΔH ≈ bonds broken − bonds formed. HL: ΔHf, ΔHc, Born-Haber cycles.","Breaking a bond is","Endothermic","Exothermic","Energy neutral"],
["R1.3","Energy from fuels","Complete combustion gives CO2 and H2O; incomplete gives CO or C. Fossil fuels, biofuels, fuel cells.","Incomplete combustion can make","CO","H2","O3"],
["R1.4","Entropy and spontaneity (HL)","ΔG = ΔH − TΔS. Spontaneous if ΔG < 0. Gases have high entropy. ΔG = −RT ln K. Watch kJ vs J.","ΔH<0 and ΔS>0 is spontaneous","At all temperatures","Never","Only when very hot"],
["R2.1","Amount of chemical change","Balance, convert to moles, use the ratio. Limiting reactant runs out first. % yield = actual/theoretical × 100. Atom economy = desired mass/total reactant mass × 100.","2H2 + O2: with 2 mol of each, what limits?","H2","O2","Neither"],
["R2.2","Rate of change","Collisions need enough energy (Ea) and correct orientation. Catalysts lower Ea. HL: rate = k[A]^m[B]^n, mechanisms, Arrhenius.","A catalyst","Lowers activation energy","Raises ΔH","Increases K"],
["R2.3","Extent of change","Dynamic equilibrium: forward rate = reverse rate. K = products/reactants with powers. Le Chatelier: system opposes the change. Only T changes K. HL: ICE tables, Q.","What changes K?","Temperature","Catalyst","Concentration"],
["R3.1","Proton transfer","Brønsted: acid donates H+, base accepts. pH = −log[H+]. Kw = 1×10⁻¹⁴ at 298 K. HL: Ka, Kb, buffers, titration curves.","pH of 0.010 M HCl?","2","1","12"],
["R3.2","Electron transfer","OIL RIG. Oxidation at anode, reduction at cathode. Voltaic cells are spontaneous; electrolytic need power. HL: E° cell = E°cathode − E°anode.","Reduction happens at the","Cathode","Anode","Salt bridge"],
["R3.3","Electron sharing","Radicals have an unpaired electron. UV causes homolytic fission. Alkane halogenation: initiation, propagation, termination.","Two radicals combining is","Termination","Initiation","Propagation"],
["R3.4","Electron-pair sharing","Nucleophiles donate a pair, electrophiles accept. Alkenes undergo electrophilic addition. HL: SN1 (tertiary), SN2 (primary), Lewis acids, ligands.","A nucleophile","Donates an electron pair","Accepts an electron pair","Has one unpaired electron"]];

const QUESTIONS = TOPICS.map(t => [t[0], ...t.slice(3)]).concat(`S1.1|A mixture separated by distillation relies on different|Boiling points|Densities|Molar masses
S1.1|25 °C in kelvin is about|298|248|25
S1.1|Sand is removed from water by|Filtration|Distillation|Chromatography
S1.1|During melting, temperature|Stays constant|Rises|Falls
S1.2|Neutrons in chlorine-37 (Z = 17)?|20|17|37
S1.2|75% Cl-35 and 25% Cl-37 gives Ar of|35.5|36.0|36.5
S1.2|Electrons in Mg²⁺ (Z = 12)?|10|12|14
S1.2|Which has negligible relative mass?|Electron|Proton|Neutron
S1.3|Maximum electrons in a d sublevel?|10|6|14
S1.3|Which fills first?|4s|3d|4p
S1.3|Visible hydrogen lines are transitions down to|n = 2|n = 1|n = 3
S1.3|Configuration of Na⁺?|1s2 2s2 2p6|1s2 2s2 2p6 3s1|1s2 2s2 2p5
S1.4|Moles in 250 cm³ of 0.40 mol/dm³ solution?|0.10|1.6|100
S1.4|Empirical formula of C6H12O6?|CH2O|C6H12O6|CHO
S1.4|Molar mass of CO2 in g/mol?|44|28|32
S1.4|Molecules in 0.50 mol?|3.01×10²³|6.02×10²³|1.20×10²⁴
S1.5|Volume of 2.0 mol of gas at STP?|45.4 dm³|22.7 dm³|11.35 dm³
S1.5|Doubling pressure at constant T makes volume|Halve|Double|Stay the same
S1.5|In PV = nRT, T must be in|Kelvin|Celsius|Fahrenheit
S1.5|Ideal gas particles have|No attractions between them|Strong attractions|Large volumes
S2.1|Formula of magnesium chloride?|MgCl2|MgCl|Mg2Cl
S2.1|Strongest lattice?|MgO|NaCl|KBr
S2.1|Formula of aluminium oxide?|Al2O3|AlO|Al3O2
S2.1|Ionic bonding is attraction between|Oppositely charged ions|Shared pairs and nuclei|Cations and delocalized electrons
S2.2|Bond angle in CH4?|109.5°|90°|120°
S2.2|Shape of CO2?|Linear|Bent|Trigonal planar
S2.2|Which hydrogen bonds with itself?|H2O|CH4|H2S
S2.2|Shortest carbon-carbon bond?|Triple|Double|Single
S2.3|Metals conduct because of|Delocalized electrons|Mobile cations|Free protons
S2.3|Metals are malleable because|Layers of cations can slide|Bonds are directional|Ions repel permanently
S2.3|Stronger metallic bonding comes from|Higher charge, smaller radius|Lower charge, larger radius|Fewer delocalized electrons
S2.3|Lowest melting point?|K|Na|Mg
S2.4|The monomer of polyethene is|Ethene|Ethane|Ethyne
S2.4|Brass is an alloy of copper and|Zinc|Tin|Iron
S2.4|A large electronegativity difference suggests|Ionic character|Covalent character|Metallic character
S2.4|Addition polymerization produces|Only the polymer|Polymer and water|Polymer and HCl
S3.1|Highest electronegativity?|F|O|Cl
S3.1|Na2O in water is|Basic|Acidic|Neutral
S3.1|Group 1 reactivity down the group|Increases|Decreases|Stays constant
S3.1|Highest first ionization energy?|He|Ne|H
S3.2|–COOH is a|Carboxyl group|Hydroxyl group|Amino group
S3.2|General formula of alkanes?|CnH2n+2|CnH2n|CnH2n−2
S3.2|CH3COCH3 is a|Ketone|Aldehyde|Ester
S3.2|An ester is made from an acid and an|Alcohol|Alkane|Alkene
R1.1|Heat to warm 100 g water by 10 K (c = 4.18)?|4.18 kJ|41.8 kJ|418 J
R1.1|Q = 20 kJ released by 0.50 mol. ΔH in kJ/mol?|−40|−10|+40
R1.1|Heat lost from a calorimeter makes measured ΔH|Smaller in magnitude|Larger in magnitude|Unchanged
R1.1|If the surroundings cool, the reaction is|Endothermic|Exothermic|At equilibrium
R1.2|Bonds broken 800, formed 1000 kJ. ΔH?|−200 kJ|+200 kJ|−1800 kJ
R1.2|Reversing an equation makes ΔH|Change sign|Double|Stay the same
R1.2|Doubling an equation makes ΔH|Double|Halve|Stay the same
R1.2|Hess's law follows from conservation of|Energy|Mass|Charge
R1.3|Complete combustion of CH4 gives|CO2 and H2O|CO and H2|C and H2O
R1.3|A hydrogen fuel cell produces|Water|CO2|Methane
R1.3|Which is a biofuel?|Ethanol from corn|Coal|Natural gas
R1.3|The main greenhouse gas from burning fuels is|CO2|N2|O2
R1.4|Which has the highest entropy?|Steam|Liquid water|Ice
R1.4|A spontaneous reaction has ΔG that is|Negative|Positive|Always zero
R1.4|At equilibrium ΔG equals|Zero|ΔH|TΔS
R1.4|ΔH>0 and ΔS<0 is spontaneous|Never|Always|Only when hot
R2.1|Moles of water from 3 mol H2 with excess O2?|3|1.5|6
R2.1|Actual 8 g, theoretical 10 g. % yield?|80%|125%|20%
R2.1|N2 + 3H2 → 2NH3: NH3 from 6 mol H2?|4 mol|2 mol|12 mol
R2.1|Atom economy of an addition reaction is|100%|50%|0%
R2.2|Raising temperature mainly means more particles|Have at least Ea|Have less energy|Lower Ea
R2.2|Powdering a solid speeds reaction by increasing|Surface area|Activation energy|Enthalpy change
R2.2|Units of rate are often|mol dm⁻³ s⁻¹|mol dm⁻³|s mol
R2.2|A catalyst is|Not used up overall|Used up fully|A limiting reactant
R2.3|Very large K means equilibrium favours|Products|Reactants|Neither
R2.3|Adding reactant shifts equilibrium|Toward products|Toward reactants|Not at all
R2.3|Raising T for an exothermic forward reaction|Lowers K|Raises K|Leaves K unchanged
R2.3|At equilibrium, concentrations are|Constant|Always equal|Zero
R3.1|Conjugate base of H2SO4?|HSO4⁻|SO4²⁻|H3SO4⁺
R3.1|pH 3 to pH 5 means [H+] becomes|100 times smaller|2 times smaller|100 times larger
R3.1|Which is a strong acid?|HNO3|CH3COOH|H2CO3
R3.1|Acid + carbonate gives salt, water and|CO2|H2|O2
R3.2|Oxidation state of S in SO4²⁻?|+6|+4|−2
R3.2|The oxidizing agent is itself|Reduced|Oxidized|Unchanged
R3.2|Zn + Cu²⁺: which is oxidized?|Zn|Cu²⁺|Neither
R3.2|In electrolysis of molten NaCl, the cathode makes|Na|Cl2|H2
R3.3|UV splits Cl2 into|Two radicals|Two ions|One cation
R3.3|Cl• + CH4 → HCl + CH3• is|Propagation|Initiation|Termination
R3.3|Homolytic fission gives each atom|One electron|Both or none|Two electrons
R3.3|Radicals are usually|Very reactive|Unreactive|Positively charged
R3.4|An electrophile|Accepts an electron pair|Donates an electron pair|Has no charge ever
R3.4|Ethene + Br2 gives|1,2-dibromoethane|Bromoethane|1,1-dibromoethane
R3.4|Bromine water with an alkene|Decolourizes|Turns blue|Stays orange
R3.4|Which is a nucleophile?|OH⁻|H⁺|NO2⁺`.split("\n").map(l => l.split("|")));

(() => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  document.head.append(el("style", "", `
  #study{position:fixed;top:0;left:0;bottom:0;width:min(340px,100%);z-index:60;background:var(--surface-solid);border-right:1px solid var(--border-hi);padding:14px;overflow-y:auto;transform:translateX(-105%);transition:transform .5s cubic-bezier(.22,1,.36,1),visibility .5s,box-shadow .5s;visibility:hidden}
  #study.open{transform:none;visibility:visible;box-shadow:24px 0 60px #0008}
  #study button,#study-open{transition:transform .25s cubic-bezier(.34,1.56,.64,1),border-color .2s,box-shadow .25s,background .3s}
  #study button:not(:disabled):hover,#study-open:hover{transform:translateY(-2px);border-color:var(--accent);box-shadow:0 6px 18px var(--accent-glow)}
  #study button:not(:disabled):active,#study-open:active{transform:scale(.94)}
  #study .in{animation:rise .5s cubic-bezier(.22,1,.36,1) backwards}
  #study details[open] p,#study details[open] .row{animation:rise .4s cubic-bezier(.22,1,.36,1)}
  #study details::details-content{height:0;overflow:clip;transition:height .35s,content-visibility .35s allow-discrete}
  #study details[open]::details-content{height:auto}
  :root{interpolate-size:allow-keywords}
  #study .opt.ok{background:#059669;color:#fff;animation:pop .45s}
  #study .opt.no{background:#dc2626;color:#fff;animation:shake .4s}
  @keyframes rise{from{opacity:0;transform:translateY(14px)}}
  @keyframes pop{50%{transform:scale(1.05)}}
  @keyframes shake{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}
  #study button,#study-open{background:var(--surface-2);color:var(--text);border:1px solid var(--border);border-radius:8px;padding:8px 10px;cursor:pointer}
  #study details{border-bottom:1px solid var(--border);padding:8px 0}
  #study summary{cursor:pointer}
  #study p{margin:8px 0;line-height:1.5;font-size:.9rem}
  #study .row{display:flex;gap:6px;flex-wrap:wrap}
  #study .opt{display:block;width:100%;text-align:left;margin:6px 0}
  @media(max-width:700px){#mood-badge,.search-wrap{display:none}header{padding:10px;flex-wrap:wrap}}
  @media(prefers-reduced-motion:reduce){#study,#study *,#study *::details-content{animation:none!important;transition:none!important}}`));
  const panel = el("aside"); panel.id = "study";
  const open = el("button", "", "📓"); open.id = "study-open"; open.title = "Study"; open.type = "button";
  open.onclick = () => panel.classList.add("open");
  document.querySelector(".brand").prepend(open);
  const close = el("button", "", "✕ Close"); close.onclick = () => panel.classList.remove("open");
  const body = el("div");
  const button = (text, fn, cls) => { const b = el("button", cls, text); b.type = "button"; b.onclick = fn; return b; };

  function teach(t) {
    if (sendBtn.disabled) return;
    panel.classList.remove("open");
    input.value = `Teach me ${t[0]} ${t[1]}`;
    form.dispatchEvent(new Event("submit", { cancelable: true }));
  }
  function notes() {
    const out = [];
    TOPICS.forEach(t => {
      const group = t[0][0] === "S" ? "Structure" : "Reactivity";
      if (!out.some(e => e.textContent === group && e.tagName === "H3")) out.push(el("h3", "", group));
      const d = el("details", "card"), sum = el("summary"), list = el("ul"), row = el("div", "row");
      sum.append(el("span", "code", t[0]), el("span", "name", t[1]));
      list.append(...t[2].split(/(?<=\.) /).map(line => el("li", "", line)));
      row.append(button("Quiz me", () => quiz(QUESTIONS.filter(q => q[0] === t[0]))), button("Gary, teach me", () => teach(t), "primary"));
      d.append(sum, list, row);
      out.push(d);
    });
    body.replaceChildren(...out);
  }
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const misses = load("gary-misses", {});
  const shuffle = a => [...a].sort(() => Math.random() - 0.5);

  function quiz(list, ordered) {
    const qs = (ordered ? list : shuffle(list)).slice(0, 10);
    let i = 0, score = 0;
    const next = () => {
      if (i === qs.length) {
        const ring = el("div", "ring", `${score}/${qs.length}`);
        body.replaceChildren(ring, el("p", "", score === qs.length ? "Fine. Don’t get used to it." : "Read your notes."));
        requestAnimationFrame(() => requestAnimationFrame(() => ring.style.setProperty("--p", score / qs.length * 100 + "%")));
        return;
      }
      const [code, question, answer] = qs[i], fb = el("p");
      const opts = shuffle(qs[i].slice(2)).map(o => button(o, () => {
        opts.forEach(x => x.disabled = true);
        const ok = o === answer; if (ok) score++;
        misses[code] = Math.max(0, (misses[code] || 0) + (ok ? -1 : 1)); save("gary-misses", misses);
        opts.find(x => x.textContent === answer).classList.add("ok");
        if (!ok) opts.find(x => x.textContent === o).classList.add("no");
        fb.textContent = ok ? "Correct." : `No. It’s: ${answer}`;
        body.append(button("Next", () => { i++; next(); }));
      }, "opt"));
      body.replaceChildren(el("p", "", `${i + 1}/${qs.length} · ${question}`), ...opts, fb);
    };
    next();
  }
  function weak() {
    const worst = TOPICS.filter(t => misses[t[0]] > 0).sort((x, y) => misses[y[0]] - misses[x[0]]);
    if (!worst.length) return body.replaceChildren(el("p", "", "No weak spots yet. Take a quiz first."));
    const t = worst[0];
    quiz(worst.flatMap(w => shuffle(QUESTIONS.filter(q => q[0] === w[0]))), true);
    body.prepend(el("p", "", `${t[1]} again? Page 42. Go.`), button("Gary, teach me this", () => teach(t)));
  }

  const tabs = el("div", "row");
  tabs.append(button("Notes", notes), button("Quiz yourself", () => quiz(QUESTIONS)), button("Weak spots", weak), close);
  const stagger = () => [...body.children].forEach((c, n) => { if (!c.classList.contains("in")) { c.classList.add("in"); c.style.animationDelay = Math.min(n * 35, 500) + "ms"; } });
  new MutationObserver(stagger).observe(body, { childList: true });
  // saved chat
  const saved = load("gary-chat", []);
  while (saved.length && saved[saved.length - 1].role === "user") saved.pop();
  saved.forEach(m => m.role === "user" ? addUserBubble(m.content) : handoffReveal(createSkeletonBubble(), m.content));
  history.push(...saved);
  new MutationObserver(() => save("gary-chat", history.slice(-30))).observe(chat, { childList: true, subtree: true });
  open.addEventListener("click", () => [...body.children].forEach(c => { c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; }));
  panel.append(tabs, body); document.body.append(panel); notes();
})();

// extra motion
(() => {
  const css = document.createElement("style");
  css.textContent = `
  @property --p{syntax:"<percentage>";inherits:false;initial-value:0%}
  .ring{--p:0%;width:130px;height:130px;margin:24px auto;border-radius:50%;display:grid;place-items:center;font-size:1.5rem;font-weight:800;background:radial-gradient(var(--surface-solid) 60%,#0000 61%),conic-gradient(var(--accent) var(--p),var(--surface-2) 0);transition:--p 1.2s cubic-bezier(.22,1,.36,1)}
  .msg-row{animation:bounceIn .55s cubic-bezier(.34,1.56,.64,1)}
  .word{display:inline-block;animation:wordIn .4s cubic-bezier(.22,1,.36,1) backwards}
  .shake{animation:quake .5s}
  #study-open.weak{animation:pulseRed 1.8s infinite}
  @keyframes bounceIn{from{opacity:0;transform:translateY(22px) scale(.94)}}
  @keyframes wordIn{from{opacity:0;transform:translateY(8px);filter:blur(4px)}}
  @keyframes quake{20%,60%{transform:translateX(-9px)}40%,80%{transform:translateX(9px)}}
  @keyframes pulseRed{0%{box-shadow:0 0 0 0 #ef4444aa}100%{box-shadow:0 0 0 10px #ef444400}}
  @media(prefers-reduced-motion:reduce){.msg-row,.word,.shake,#study-open.weak{animation:none!important}.ring{transition:none}}`;
  document.head.append(css);
  const scroller = document.getElementById("chat-scroll");

  function typeOut(box) {
    box.style.cssText = "animation:none;clip-path:none";
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("pre,code,.gary-stamp")) nodes.push(walker.currentNode);
    let n = 0;
    nodes.forEach(node => node.replaceWith(...node.textContent.split(/(\s+)/).map(part => {
      if (!part.trim()) return part;
      const span = document.createElement("span");
      span.className = "word"; span.textContent = part;
      span.style.animationDelay = Math.min(n++ * 45, 2500) + "ms";
      return span;
    })));
  }
  new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(node => {
    if (!node.classList?.contains("handoff-content")) return;
    typeOut(node);
  }))).observe(document.getElementById("chat"), { childList: true, subtree: true });

  const open = document.getElementById("study-open");
  const flag = () => {
    let misses = {};
    try { misses = JSON.parse(localStorage.getItem("gary-misses")) || {}; } catch {}
    open.classList.toggle("weak", Object.values(misses).some(v => v > 0));
  };
  document.getElementById("study").addEventListener("click", flag); flag();
})();

// nicer chat and study menu styling
(() => {
  const css = document.createElement("style");
  css.textContent = `
  .msg-row.ai .bubble{box-shadow:0 8px 24px #0003;line-height:1.65;overflow-wrap:anywhere}
  .bubble p,.bubble ul,.bubble ol,.bubble pre,.bubble table{margin:0 0 10px}
  .bubble .handoff-content>:last-child{margin-bottom:0}
  .bubble ul,.bubble ol{padding-left:22px}.bubble li{margin:4px 0}
  .bubble h1,.bubble h2,.bubble h3{font-size:1rem;margin:12px 0 6px}
  .bubble code{background:var(--surface-2);padding:2px 6px;border-radius:5px}
  .bubble pre{overflow-x:auto}.bubble table{display:block;overflow-x:auto;border-collapse:collapse}
  .bubble th,.bubble td{border:1px solid var(--border-hi);padding:6px 10px}
  #study{width:min(410px,100%);padding:0 16px 24px;border-radius:0 22px 22px 0}
  #shade{position:fixed;inset:0;z-index:55;background:#0007;backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .4s}
  #study.open~#shade{opacity:1;pointer-events:auto}
  #study .top{position:sticky;top:0;z-index:3;background:var(--surface-solid);padding:16px 0 10px}
  #study .title{display:flex;justify-content:space-between;align-items:center;font-size:1.2rem;font-weight:800;margin-bottom:12px}
  #study .tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:0;background:var(--surface-2);border-radius:12px;padding:4px}
  #study .tabs button{position:relative;z-index:1;background:none;border:0;box-shadow:none;transform:none;font-weight:600;font-size:.82rem}
  #study .tabs button.on{color:#fff}
  #study .pill{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/3);border-radius:9px;background:var(--accent);transition:transform .45s cubic-bezier(.34,1.4,.64,1)}
  #study h3{font-size:.72rem;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin:18px 4px 8px}
  #study details.card{border:1px solid var(--border);border-radius:14px;padding:0 14px;margin-bottom:8px;background:var(--surface);transition:border-color .3s,box-shadow .3s,transform .3s}
  #study details.card:hover{border-color:var(--accent);transform:translateY(-2px)}
  #study details.card[open]{border-color:var(--accent);box-shadow:0 8px 24px var(--accent-glow)}
  #study summary{display:flex;align-items:center;gap:10px;padding:13px 0;list-style:none;font-weight:600;font-size:.9rem}
  #study summary::-webkit-details-marker{display:none}
  #study summary::after{content:"›";margin-left:auto;font-size:1.3rem;color:var(--muted);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
  #study details[open] summary::after{transform:rotate(90deg)}
  #study .code{flex-shrink:0;font-size:.7rem;font-weight:800;color:#fff;background:var(--accent);border-radius:6px;padding:3px 7px}
  #study ul{padding-left:18px;font-size:.87rem;line-height:1.55}#study li{margin:6px 0}
  #study .card .row{padding:4px 0 14px}
  #study .card .row button{flex:1}
  #study button.primary{background:var(--accent);color:#fff}
  #study .opt{padding:13px 14px;border-radius:12px}
  @media(prefers-reduced-motion:reduce){#shade,#study .pill,#study summary::after,#study details.card{transition:none}}`;
  document.head.append(css);

  const panel = document.getElementById("study"), tabs = panel.firstElementChild;
  const buttons = [...tabs.children], close = buttons.pop();
  const top = document.createElement("div"), title = document.createElement("div"), pill = document.createElement("span");
  top.className = "top"; title.className = "title"; pill.className = "pill"; tabs.className = "tabs";
  close.textContent = "✕";
  title.append("Study desk", close);
  buttons[1].textContent = "Quiz";
  buttons.forEach((b, i) => b.addEventListener("click", () => {
    pill.style.transform = `translateX(${i * 100}%)`;
    buttons.forEach(x => x.classList.toggle("on", x === b));
    panel.scrollTop = 0;
  }));
  buttons[0].classList.add("on");
  tabs.prepend(pill); top.append(title, tabs); panel.prepend(top);

  const shade = document.createElement("div"); shade.id = "shade";
  shade.onclick = () => panel.classList.remove("open");
  panel.after(shade);
  addEventListener("keydown", e => { if (e.key === "Escape") panel.classList.remove("open"); });
})();
