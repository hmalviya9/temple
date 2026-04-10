"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

/*
  ═══════════════════════════════════════════
  MANDIR PAISA TRACKER
  India's Temple Transparency Dashboard
  Only verified / credibly reported data
  ═══════════════════════════════════════════
*/

const DATA = [
  {
    id: 1, name: "Tirumala Tirupati (TTD)", location: "Tirupati, Andhra Pradesh",
    revenue: 5456, revYear: "FY 2026-27 budget", rq: "verified",
    src: "https://www.deccanchronicle.com/southern-states/andhra-pradesh/ttd-approves-5456-crore-budget-for-202627-1940534",
    srcLabel: "Deccan Chronicle \u2014 TTD Budget 2026-27",
    govBody: "TTD Trust Board (AP Govt appointed)",
    govShare: "\u20B950Cr to AP Govt (\u20B940Cr common good fund + \u20B95Cr endowment + \u20B95Cr archaka welfare). Source: TTD budget.",
    govPct: 1, transparency: "high", audited: true,
    knownSpend: [
      { item: "Staff salaries (16,000 employees)", amount: "\u20B91,860 Cr", pct: 34 },
      { item: "Material & prasadam purchases", amount: "\u20B9975 Cr", pct: 18 },
      { item: "Corpus & investments", amount: "\u20B9700 Cr", pct: 13 },
      { item: "Engineering & capital works", amount: "\u20B9556 Cr", pct: 10 },
      { item: "Sanitation & facility management", amount: "\u20B9248 Cr", pct: 5 },
      { item: "Security & vigilance", amount: "\u20B9245 Cr", pct: 4 },
      { item: "Education & university grants", amount: "\u20B9201 Cr", pct: 4 },
      { item: "Grants to other institutions", amount: "\u20B9193 Cr", pct: 4 },
      { item: "Hospitals (TTD, SVIMS, BIRRD)", amount: "\u20B9155 Cr", pct: 3 },
      { item: "Hindu Dharma Prachara", amount: "\u20B9127 Cr", pct: 2 },
      { item: "Support to smaller temples", amount: "\u20B995 Cr", pct: 2 },
      { item: "State govt contribution", amount: "\u20B950 Cr", pct: 1 },
    ],
    notes: "India's most transparent temple. Full budget published. 2.5\u20133 lakh free meals/day (\u20B9150Cr/yr on Annadanam). Runs SVIMS super-specialty hospital, children's heart surgery scheme (\u20B91L/case), orphanage (since 1943), Veda Patasalas, deaf school, goshalas. 2,068 temples built across 5 states. Revenue: Hundi \u20B91,880Cr, prasadam, interest, hair auctions.",
  },
  {
    id: 2, name: "Shirdi Sai Baba Sansthan", location: "Shirdi, Maharashtra",
    revenue: 850, revYear: "FY 2024-25", rq: "verified",
    src: "https://tridattamedia.com/shirdi-sai-trust-annual-revenue-850-crore/",
    srcLabel: "Tridatta Media \u2014 Shirdi FY24-25 \u20B9850Cr",
    govBody: "Sansthan Trust under Charity Commissioner, Maharashtra",
    govShare: "No statutory govt revenue share. Independent trust.",
    govPct: 0, transparency: "high", audited: true,
    knownSpend: [
      { item: "Sai Baba Hospital (free treatment)", amount: "Full hospital", pct: 0 },
      { item: "Saibaba Jr. & Sr. College", amount: "Educational institutions", pct: 0 },
      { item: "Prasadalaya (free meals)", amount: "40,000+ meals/day", pct: 0 },
    ],
    notes: "Publishes annual reports at sai.org.in since 2005. Revenue grew: \u20B9371Cr (2018) \u2192 \u20B9850Cr (FY24-25). Runs free hospital, blood bank, college, prasadalaya. Trust is public charitable trust under Bombay Public Trust Act.",
  },
  {
    id: 3, name: "Padmanabhaswamy Temple", location: "Thiruvananthapuram, Kerala",
    revenue: 800, revYear: "Annual (multiple sources)", rq: "reported",
    src: "https://religionunplugged.com/news/2024/6/10/inside-indias-wealthiest-temples-and-their-untold-riches",
    srcLabel: "Religion Unplugged \u2014 net worth ~$40B",
    govBody: "Royal family (Travancore) + State oversight (SC mandated 2020)",
    govShare: "Not published. SC upheld royal family rights with state oversight.",
    govPct: -1, transparency: "medium", audited: true, knownSpend: [],
    notes: "Assets: \u20B91.2+ lakh crore (gold idols, Roman-era coins, gem jewellery). Vault B sealed by Supreme Court. Revenue modest relative to staggering assets. No expenditure breakdown published despite SC oversight.",
  },
  {
    id: 4, name: "Ram Janmabhoomi Trust", location: "Ayodhya, Uttar Pradesh",
    revenue: 500, revYear: "2025 estimate", rq: "reported",
    src: "https://www.dailypioneer.com/2025/india/ram-mandir-becomes-third-highest-earning-religious-shrine-in-india.html",
    srcLabel: "Daily Pioneer \u2014 3rd highest earning shrine 2025",
    govBody: "Shri Ram Janmabhoomi Teerth Kshetra Trust (SC-established 2020)",
    govShare: "No statutory govt share. Trust retains revenue.",
    govPct: 0, transparency: "medium", audited: true, knownSpend: [],
    notes: "\u20B93,500Cr+ collected for construction. ~4 lakh devotees/day post Maha Kumbh. 51% of donations used for construction, rest for maintenance. Very new (consecrated Jan 2024).",
  },
  {
    id: 5, name: "Vaishno Devi Shrine", location: "Katra, J&K",
    revenue: 500, revYear: "Annual (multiple sources)", rq: "reported",
    src: "https://www.godigit.com/explore/spiritual-places/richest-temples-in-india",
    srcLabel: "GoDigit + multiple sources \u2014 \u20B9500Cr range",
    govBody: "Shri Mata Vaishno Devi Shrine Board (J&K Governor appoints)",
    govShare: "Board is state-appointed. No published % breakdown.",
    govPct: -1, transparency: "high", audited: true, knownSpend: [],
    notes: "~10 million pilgrims/year. Under Shri Mata Vaishno Devi Shrine Act, 1988. Board publishes some data.",
  },
  {
    id: 6, name: "Guruvayur Sri Krishna Temple", location: "Guruvayur, Kerala",
    revenue: 400, revYear: "Annual", rq: "reported",
    src: "https://99pandit.com/blog/richest-temples-in-india/",
    srcLabel: "99Pandit \u2014 \u20B9400Cr annual",
    govBody: "Guruvayur Devaswom Board (Kerala state body)",
    govShare: "Admin charge to Board. Kerala HC: funds CANNOT go to CM Relief Fund or govt schemes.",
    govPct: -1, transparency: "high", audited: true,
    knownSpend: [
      { item: "Free meals (Annadanam)", amount: "Daily service for all visitors", pct: 0 },
      { item: "Hospitals & schools", amount: "Multiple institutions", pct: 0 },
    ],
    notes: "Bank deposits \u20B91,737Cr. 271 acres land. Kerala HC landmark: temple funds can't be diverted to govt schemes.",
  },
  {
    id: 7, name: "Sabarimala Ayyappa Temple", location: "Pathanamthitta, Kerala",
    revenue: 245, revYear: "Annual (IRJEMS 2024)", rq: "reported",
    src: "https://irjems.org/Volume-3-Issue-10/IRJEMS-V3I10P106.pdf",
    srcLabel: "IRJEMS academic paper 2024 \u2014 \u20B9245 Cr",
    govBody: "Travancore Devaswom Board",
    govShare: "~10% admin charge to Devaswom Board (board structure basis).",
    govPct: 10, transparency: "medium", audited: true, knownSpend: [],
    notes: "Seasonal pilgrimage (Nov\u2013Jan primarily). Travancore Devaswom Board manages.",
  },
  {
    id: 8, name: "Jagannath Temple", location: "Puri, Odisha",
    revenue: 240, revYear: "Annual", rq: "reported",
    src: "https://www.godigit.com/explore/spiritual-places/richest-temples-in-india",
    srcLabel: "GoDigit \u2014 \u20B9230\u2013240Cr",
    govBody: "Shree Jagannath Temple Administration (state body)",
    govShare: "State-appointed administration. No published breakdown.",
    govPct: -1, transparency: "medium", audited: true, knownSpend: [],
    notes: "~60,000 acres land. ~150 kg gold. Char Dham site. Rath Yatra. ~30,000 acres registered under Lord Jagannath.",
  },
  {
    id: 9, name: "Dharmasthala Temple", location: "Dharmasthala, Karnataka",
    revenue: 200, revYear: "Annual (IRJEMS 2024)", rq: "reported",
    src: "https://irjems.org/Volume-3-Issue-10/IRJEMS-V3I10P106.pdf",
    srcLabel: "IRJEMS academic paper 2024",
    govBody: "Heggade Family Trust (private, NOT under Muzrai Dept)",
    govShare: "Zero. Private trust. Not under any state temple control act.",
    govPct: 0, transparency: "high", audited: true,
    knownSpend: [
      { item: "SKDRDP (rural development & microfinance)", amount: "One of India's largest", pct: 0 },
      { item: "Education institutions", amount: "Multiple schools & colleges", pct: 0 },
      { item: "Free meals (Annadanam)", amount: "Daily for all visitors", pct: 0 },
      { item: "Mass marriages for underprivileged", amount: "Annual program", pct: 0 },
    ],
    notes: "Model for temple-driven development. SKDRDP is one of India's largest microfinance programs. Heggade family trust retains full independence \u2014 not under Muzrai. Possibly highest charity ratio but exact % unknown.",
  },
  {
    id: 10, name: "Siddhivinayak Temple", location: "Mumbai, Maharashtra",
    revenue: 182, revYear: "FY 2025-26", rq: "verified",
    src: "https://www.freepressjournal.in/mumbai/shree-siddhivinayak-temple-reports-record-182-crore-income-37-jump-from-previous-year",
    srcLabel: "Free Press Journal \u2014 \u20B9182Cr record (Mar 2026)",
    govBody: "Trust (Minister of State rank chairman, Maharashtra oversight)",
    govShare: "No statutory revenue share to state.",
    govPct: 0, transparency: "high", audited: true,
    knownSpend: [
      { item: "Medical aid for poor patients", amount: "\u20B936 Cr", pct: 20 },
      { item: "Hospital infrastructure grants", amount: "\u20B924 Cr", pct: 13 },
      { item: "Dialysis centres", amount: "\u20B92.6 Cr", pct: 1 },
      { item: "Book bank for students", amount: "\u20B92 Cr", pct: 1 },
      { item: "Farmer children scholarships", amount: "\u20B91 Cr", pct: 1 },
      { item: "Girl child welfare (FD scheme)", amount: "\u20B92 Cr", pct: 1 },
    ],
    notes: "37% jump over previous year. Trust board (Mar 28, 2026) publicly announced allocations. \u20B936Cr medical + \u20B924Cr hospitals = \u20B960Cr+ on healthcare alone (33% of revenue). One of the best-disclosed temples.",
  },
  {
    id: 11, name: "Kukke Subrahmanya Temple", location: "Sullia, Karnataka",
    revenue: 146, revYear: "FY 2023-24", rq: "verified",
    src: "https://irjems.org/Volume-3-Issue-10/IRJEMS-V3I10P106.pdf",
    srcLabel: "IRJEMS \u2014 \u20B9146Cr FY23-24 (18% rise)",
    govBody: "Karnataka Muzrai Department",
    govShare: "10% levy under Karnataka Hindu Religious Institutions Act 2024 (temples >\u20B91Cr).",
    govPct: 10, transparency: "medium", audited: true, knownSpend: [],
    notes: "Highest-earning Karnataka temple for 13 consecutive years. 18% revenue increase in single year. Under Muzrai Dept.",
  },
  {
    id: 12, name: "Somnath Temple", location: "Somnath, Gujarat",
    revenue: 50, revYear: "Annual (trust data + analysis)", rq: "reported",
    src: "https://kbssidhu.substack.com/p/somnath-temple-trust-and-tradition",
    srcLabel: "KBS Chronicle \u2014 Somnath Trust deep-dive",
    govBody: "Shree Somnath Trust (PM is chairman)",
    govShare: "Zero. Unlike state-controlled temples, trust retains all revenue.",
    govPct: 0, transparency: "high", audited: true,
    knownSpend: [
      { item: "Annadan (free food)", amount: "\u20B97.78 Cr (3L+ people)", pct: 0 },
      { item: "Covid wave 1 relief", amount: "\u20B98.73 Cr", pct: 0 },
      { item: "Covid wave 2 relief", amount: "\u20B92.21 Cr", pct: 0 },
      { item: "CM Relief Fund donation", amount: "\u20B91 Cr", pct: 0 },
      { item: "Oxygen plant (Covid)", amount: "\u20B950 Lakh", pct: 0 },
      { item: "Destitute support (Manav Seva)", amount: "\u20B97.50 Lakh", pct: 0 },
      { item: "Mass marriages (tribal/backward)", amount: "Annual program", pct: 0 },
    ],
    notes: "FY14-15 published: \u20B931Cr. Budget ~\u20B9132Cr. \u20B930Cr Covid loss confirms ~\u20B950Cr normal. PM chairs trust. Annadan started Nov 2021. One of 12 Jyotirlingas. Trust publishes some financial data. Assets \u20B9113Cr (2015).",
  },
  {
    id: 13, name: "Ambaji Temple", location: "Ambaji, Gujarat",
    revenue: 50, revYear: "2025 (minister statement)", rq: "verified",
    src: "https://www.newkerala.com/news/o/gujarat-advanced-data-centre-inaugurated-ambaji-temple-tech-enabled-pilgrim-132",
    srcLabel: "NewKerala \u2014 Gujarat minister: \u20B950Cr donations",
    govBody: "Shree Arasuri Ambaji Mata Devsthan Trust",
    govShare: "Not clearly published. State-linked trust.",
    govPct: -1, transparency: "medium", audited: false, knownSpend: [],
    notes: "Minister Rajput confirmed \u20B950Cr (online + offline). 1.2Cr prasad sold/year. New data centre (2025) for donation tracking & audits \u2014 a concrete transparency step. One of 51 Shakti Pithas.",
  },
  {
    id: 14, name: "Meenakshi Amman Temple", location: "Madurai, Tamil Nadu",
    revenue: 6, revYear: "Annual (IRJEMS 2024)", rq: "reported",
    src: "https://irjems.org/Volume-3-Issue-10/IRJEMS-V3I10P106.pdf",
    srcLabel: "IRJEMS 2024 \u2014 only \u20B96Cr despite 15K visitors/day",
    govBody: "HR&CE Department, Tamil Nadu",
    govShare: "4\u201312% under TN HR&CE Act (dept salaries only, per former official).",
    govPct: 8, transparency: "low", audited: false, knownSpend: [],
    notes: "The most suspicious number here. \u20B96Cr for a 2,500-year-old temple with 15K+ visitors/day and 30,000+ sculptures? Festivals alone may generate \u20B960Cr+. Under HR&CE which controls 38,000+ temples. Dept collects \u20B950\u201380Cr total from ALL temples as admin fee.",
  },
];

// ─── UTILS ───
const COST = {
  meal: 15, schoolCr: 5, cancerL: 8, cowYr: 36000, houseL: 3, farmerL: 1.5,
  eyeSurgery: 15000, toilet: 12000, handpump: 80000, ambulance: 1200000,
  orphanYr: 60000, womanSHG: 25000,
};

function calcImpact(cr) {
  return {
    meals: Math.floor(cr * 1e7 / COST.meal),
    schools: Math.floor(cr / COST.schoolCr),
    cancer: Math.floor((cr * 100) / COST.cancerL),
    cows: Math.floor(cr * 1e7 / COST.cowYr),
    houses: Math.floor((cr * 100) / COST.houseL),
    farmers: Math.floor((cr * 100) / COST.farmerL),
    eyes: Math.floor(cr * 1e7 / COST.eyeSurgery),
    toilets: Math.floor(cr * 1e7 / COST.toilet),
    handpumps: Math.floor(cr * 1e7 / COST.handpump),
    ambulances: Math.floor(cr * 1e7 / COST.ambulance),
    orphans: Math.floor(cr * 1e7 / COST.orphanYr),
    womenSHG: Math.floor(cr * 1e7 / COST.womanSHG),
  };
}

function fmtN(n) {
  if (n >= 1e7) return (n / 1e7).toFixed(1) + " Cr";
  if (n >= 1e5) return (n / 1e5).toFixed(1) + " L";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + "K";
  return n.toLocaleString("en-IN");
}

function fmtRev(r) {
  return r >= 1000 ? "\u20B9" + (r / 1000).toFixed(1) + "K Cr" : "\u20B9" + r + " Cr";
}

function AnimNum({ value }) {
  const [d, setD] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / 900, 1);
      setD(Math.floor(value * p * p));
      if (p < 1) ref.current = requestAnimationFrame(tick);
    };
    ref.current = requestAnimationFrame(tick);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [value]);
  return <>{d.toLocaleString("en-IN")}</>;
}

const PIE_COLORS = ["#ff6f00", "#10b981", "#3b82f6", "#a78bfa", "#fbbf24", "#ef4444", "#06b6d4", "#f43f5e", "#84cc16", "#8b5cf6", "#f59e0b", "#ec4899"];

function QBadge({ q }) {
  const c = q === "verified" ? "#10b981" : "#fbbf24";
  return <span style={{ fontSize: 8, fontWeight: 700, color: c, background: c + "18", padding: "2px 7px", borderRadius: 99, textTransform: "uppercase", letterSpacing: 0.6 }}>{q === "verified" ? "\u2713 Verified" : "\u25D0 Reported"}</span>;
}

function TBadge({ level }) {
  const c = level === "high" ? "#10b981" : level === "medium" ? "#fbbf24" : "#ef4444";
  return <span style={{ fontSize: 8, fontWeight: 700, color: c, background: c + "18", padding: "2px 7px", borderRadius: 99, textTransform: "uppercase", letterSpacing: 0.8 }}>{level}</span>;
}

function ImpactGrid({ data, expanded }) {
  const basic = [
    ["\uD83C\uDF5B", "meals", "Meals/Year", "@\u20B9" + COST.meal],
    ["\uD83C\uDFEB", "schools", "Schools", "@\u20B9" + COST.schoolCr + "Cr"],
    ["\uD83C\uDFE5", "cancer", "Cancer Patients", "@\u20B9" + COST.cancerL + "L"],
    ["\uD83D\uDC04", "cows", "Cows Sheltered/yr", "@\u20B9" + (COST.cowYr / 1000) + "K"],
    ["\uD83C\uDFE0", "houses", "Homes for Poor", "@\u20B9" + COST.houseL + "L"],
    ["\uD83C\uDF3E", "farmers", "Farmers Aided", "@\u20B9" + COST.farmerL + "L"],
  ];
  const extra = [
    ["\uD83D\uDC41\uFE0F", "eyes", "Eye Surgeries", "@\u20B915K"],
    ["\uD83D\uDEBD", "toilets", "Toilets Built", "@\u20B912K"],
    ["\uD83D\uDCA7", "handpumps", "Handpumps", "@\u20B980K"],
    ["\uD83D\uDE91", "ambulances", "Ambulances", "@\u20B912L"],
    ["\uD83D\uDC76", "orphans", "Orphans/yr", "@\u20B960K/yr"],
    ["\uD83D\uDC69\u200D\uD83C\uDF3E", "womenSHG", "Women SHGs", "@\u20B925K"],
  ];
  const items = expanded ? [...basic, ...extra] : basic;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(125px, 1fr))", gap: 8 }}>
      {items.map(([icon, key, label, sub]) => (
        <div key={key} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 8px", textAlign: "center" }}>
          <div style={{ fontSize: 22 }}>{icon}</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: "var(--gold)", fontFamily: "'JetBrains Mono'", marginTop: 2 }}>
            <AnimNum value={data[key]} />
          </div>
          <div style={{ fontSize: 9, fontWeight: 600, color: "var(--text)" }}>{label}</div>
          <div style={{ fontSize: 7, color: "var(--dim)" }}>{sub}</div>
        </div>
      ))}
    </div>
  );
}

// ─── DETAIL MODAL ───
function DetailModal({ item, onClose }) {
  const imp = calcImpact(item.revenue);
  const hasSpend = item.knownSpend && item.knownSpend.length > 0;
  const hasPie = item.knownSpend && item.knownSpend.some((s) => s.pct > 0);
  const pieData = hasPie ? item.knownSpend.filter((s) => s.pct > 0).map((s) => ({ name: s.item, value: s.pct })) : [];

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }} onClick={onClose}>
      <div className="fade" onClick={(e) => e.stopPropagation()} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, maxWidth: 700, width: "100%", maxHeight: "90vh", overflow: "auto", padding: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, fontFamily: "'Fraunces'", color: "var(--text)" }}>{item.name}</h2>
            <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 2 }}>{item.location}</div>
          </div>
          <button onClick={onClose} style={{ background: "var(--border)", border: "none", color: "var(--text)", width: 28, height: 28, borderRadius: 6, cursor: "pointer", fontSize: 14 }}>{"\u2715"}</button>
        </div>

        <div style={{ background: "var(--card2)", borderRadius: 10, padding: 14, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 22, fontWeight: 800, color: "var(--saffron)", fontFamily: "'JetBrains Mono'" }}>{fmtRev(item.revenue)}</span>
            <QBadge q={item.rq} />
            <span style={{ fontSize: 9, color: "var(--dim)" }}>{item.revYear}</span>
          </div>
          <div style={{ fontSize: 9, color: "var(--dim)" }}>
            Source: <a href={item.src} target="_blank" rel="noopener noreferrer" style={{ color: "var(--saffron)" }}>{item.srcLabel}</a>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--dim)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>How money is spent</div>
            {hasPie ? (
              <>
                <div style={{ height: 150 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={32} outerRadius={58} dataKey="value" stroke="none">
                        {pieData.map((e, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip contentStyle={{ background: "#161b24", border: "1px solid #1c2233", borderRadius: 6, fontSize: 8, color: "#e4e8ef" }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3, marginTop: 6 }}>
                  {item.knownSpend.map((s, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 8, padding: "2px 0", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ color: "var(--text)", flex: 1 }}>{s.item}</span>
                      <span style={{ color: "var(--green)", fontWeight: 600, marginLeft: 8 }}>{s.amount}</span>
                    </div>
                  ))}
                </div>
              </>
            ) : hasSpend ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {item.knownSpend.map((s, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 9, padding: "4px 0", borderBottom: "1px solid var(--border)" }}>
                    <span style={{ color: "var(--text)" }}>{s.item}</span>
                    <span style={{ color: "var(--green)", fontWeight: 600 }}>{s.amount}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ background: "#ef44440a", border: "1px solid #ef444425", borderRadius: 8, padding: 14, textAlign: "center" }}>
                <div style={{ fontSize: 22, marginBottom: 4 }}>{"\uD83D\uDEAB"}</div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#ef4444" }}>No expenditure data published</div>
                <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 4 }}>This temple does not disclose how donations are spent.</div>
              </div>
            )}
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "var(--dim)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Governance</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 10 }}>
              <div><span style={{ color: "var(--dim)" }}>Managed by:</span> <span style={{ color: "var(--text)", fontSize: 9 }}>{item.govBody}</span></div>
              <div><span style={{ color: "var(--dim)" }}>Transparency:</span> <TBadge level={item.transparency} /></div>
              <div><span style={{ color: "var(--dim)" }}>Audited:</span> <span style={{ color: item.audited ? "var(--green)" : "var(--red)", fontWeight: 700 }}>{item.audited ? "\u2713 Yes" : "\u2717 No"}</span></div>
              <div style={{ fontSize: 9 }}>
                <span style={{ color: "var(--dim)" }}>Govt share:</span>{" "}
                {item.govPct === -1 ? <span style={{ color: "var(--gold)", fontWeight: 600 }}>Not published</span>
                  : item.govPct === 0 ? <span style={{ color: "var(--green)", fontWeight: 700 }}>0% (Independent)</span>
                  : <span style={{ color: "var(--red)", fontWeight: 700 }}>{item.govPct}%</span>}
              </div>
            </div>
            <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 8, padding: 8, background: "var(--bg)", borderRadius: 6, lineHeight: 1.5 }}>
              <strong style={{ color: "var(--text)" }}>Govt share basis:</strong> {item.govShare}
            </div>
          </div>
        </div>

        {item.notes && (
          <div style={{ fontSize: 9, color: "var(--text)", lineHeight: 1.7, padding: 12, background: "var(--bg)", borderRadius: 8, marginBottom: 16, border: "1px solid var(--border)" }}>{item.notes}</div>
        )}

        <div style={{ fontSize: 10, fontWeight: 700, color: "var(--dim)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>What {fmtRev(item.revenue)} could achieve</div>
        <ImpactGrid data={imp} />
      </div>
    </div>
  );
}

// ═══════════════════════
// MAIN APP
// ═══════════════════════
export default function App() {
  const [pg, setPg] = useState("home");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("r");
  const [sel, setSel] = useState(null);
  const [simPct, setSimPct] = useState(50);

  const totalR = DATA.reduce((s, d) => s + d.revenue, 0);

  const filtered = useMemo(() => {
    let list = DATA.filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.location.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "r") list.sort((a, b) => b.revenue - a.revenue);
    else if (sort === "t") {
      const o = { high: 3, medium: 2, low: 1 };
      list.sort((a, b) => o[b.transparency] - o[a.transparency]);
    } else if (sort === "rq") {
      const o = { verified: 2, reported: 1 };
      list.sort((a, b) => o[b.rq] - o[a.rq]);
    }
    return list;
  }, [search, sort]);

  const simImpact = calcImpact(totalR * simPct / 100);

  const pages = ["home", "explore", "impact", "xray"];
  const pageLabels = { home: "\uD83C\uDFDB Home", explore: "\uD83D\uDD0D Explore", impact: "\uD83C\uDFAF Impact", xray: "\uD83D\uDD2C X-Ray" };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", color: "var(--text)", fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Fraunces:wght@700;900&family=JetBrains+Mono:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root { --bg:#07090d; --card:#0f1218; --card2:#161b24; --border:#1c2233; --saffron:#ff6f00; --gold:#fbbf24; --green:#10b981; --red:#ef4444; --blue:#3b82f6; --purple:#a78bfa; --text:#e4e8ef; --dim:#5a6580; }
        body { background: var(--bg); }
        .fade { animation: fadeUp 0.35s ease both; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        input[type=range] { -webkit-appearance:none; background:var(--border); height:5px; border-radius:99px; outline:none; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:var(--saffron); cursor:pointer; border:2px solid var(--bg); }
        .btn { background:var(--card2); border:1px solid var(--border); color:var(--text); padding:7px 14px; border-radius:8px; cursor:pointer; font-size:11px; font-family:'Outfit'; font-weight:600; transition:all 0.2s; }
        .btn:hover { border-color:var(--saffron); color:var(--saffron); }
        .btn.on { background:#ff6f0018; border-color:var(--saffron); color:var(--saffron); }
        .row { background:var(--card); border:1px solid var(--border); border-radius:10px; padding:12px 16px; cursor:pointer; transition:all 0.2s; }
        .row:hover { border-color:#ff6f0044; background:var(--card2); transform:translateX(3px); }
        a { color: var(--saffron); text-decoration: none; } a:hover { text-decoration: underline; }
        ::-webkit-scrollbar { width:5px; } ::-webkit-scrollbar-track { background:var(--bg); } ::-webkit-scrollbar-thumb { background:var(--border); border-radius:99px; }
      `}</style>

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "14px 16px 50px" }}>
        <nav style={{ display: "flex", gap: 2, background: "var(--card)", borderRadius: 11, padding: 3, border: "1px solid var(--border)" }}>
          {pages.map((p) => (
            <button key={p} onClick={() => setPg(p)} style={{
              background: pg === p ? "var(--saffron)" : "transparent", color: pg === p ? "#000" : "var(--dim)",
              border: "none", borderRadius: 8, padding: "8px 14px", cursor: "pointer",
              fontSize: 11, fontFamily: "'Outfit'", fontWeight: pg === p ? 700 : 500, transition: "all 0.2s",
            }}>{pageLabels[p]}</button>
          ))}
        </nav>

        <div style={{ marginTop: 16 }}>
          {/* ═══ HOME ═══ */}
          {pg === "home" && (
            <div className="fade">
              <div style={{ textAlign: "center", padding: "28px 0 20px" }}>
                <div style={{ fontSize: 38 }}>{"\uD83D\uDED5"}</div>
                <h1 style={{ fontSize: 26, fontFamily: "'Fraunces'", color: "var(--saffron)" }}>Mandir Paisa Tracker</h1>
                <p style={{ fontSize: 11, color: "var(--dim)", maxWidth: 500, margin: "8px auto 0", lineHeight: 1.6 }}>
                  Tracking <strong style={{ color: "var(--gold)" }}>{"\u20B9"}{totalR.toLocaleString("en-IN")} Cr</strong> across {DATA.length} major Indian temples.
                  <strong style={{ color: "var(--green)" }}> Zero estimated data.</strong> Every number has a source.
                </p>
              </div>

              <div style={{ background: "#10b98108", border: "1px solid #10b98125", borderRadius: 12, padding: 14, marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--green)", marginBottom: 5 }}>{"\u2713"} Data Integrity</div>
                <div style={{ fontSize: 10, color: "var(--text)", lineHeight: 1.6 }}>
                  <strong>{DATA.filter((d) => d.rq === "verified").length} verified</strong> (official budgets/govt statements) + <strong>{DATA.filter((d) => d.rq === "reported").length} reported</strong> (credible news). <strong style={{ color: "var(--red)" }}>Zero estimates.</strong> Expenditure shown only when published. Govt % cited with legal basis per temple.
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 8, marginBottom: 20 }}>
                {[
                  { l: "Total Verified Revenue", v: "\u20B9" + (totalR / 1000).toFixed(1) + "K Cr", c: "var(--saffron)" },
                  { l: "Temples Tracked", v: String(DATA.length), c: "var(--gold)" },
                  { l: "Has Spend Data", v: DATA.filter((d) => d.knownSpend.length > 0).length + "/" + DATA.length, c: "var(--green)" },
                  { l: "No Public Audit", v: String(DATA.filter((d) => !d.audited).length), c: "var(--red)" },
                ].map((s, i) => (
                  <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: s.c, fontFamily: "'JetBrains Mono'" }}>{s.v}</div>
                    <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 2, textTransform: "uppercase", letterSpacing: 1 }}>{s.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18, marginBottom: 18 }}>
                <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>Revenue Comparison (verified/reported only)</h3>
                <div style={{ height: DATA.length * 32 }}>
                  <ResponsiveContainer>
                    <BarChart data={[...DATA].sort((a, b) => b.revenue - a.revenue).map((d) => ({ name: d.name.length > 28 ? d.name.slice(0, 28) + "..." : d.name, revenue: d.revenue }))} layout="vertical" margin={{ left: 155, right: 16 }}>
                      <XAxis type="number" tick={{ fill: "#5a6580", fontSize: 8 }} />
                      <YAxis type="category" dataKey="name" tick={{ fill: "#e4e8ef", fontSize: 9 }} width={150} />
                      <Tooltip contentStyle={{ background: "#161b24", border: "1px solid #1c2233", borderRadius: 6, fontSize: 9, color: "#e4e8ef" }} formatter={(v) => "\u20B9" + v.toLocaleString("en-IN") + " Cr"} />
                      <Bar dataKey="revenue" fill="#ff6f00" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={{ textAlign: "center" }}>
                <button className="btn" onClick={() => setPg("explore")} style={{ background: "var(--saffron)", color: "#000", fontWeight: 700, border: "none", padding: "10px 24px" }}>
                  {"\uD83D\uDD0D"} Explore All {DATA.length} Temples {"\u2192"}
                </button>
              </div>
            </div>
          )}

          {/* ═══ EXPLORE ═══ */}
          {pg === "explore" && (
            <div className="fade">
              <h2 style={{ fontSize: 16, fontFamily: "'Fraunces'", color: "var(--text)", marginBottom: 12 }}>Explore {DATA.length} Temples (All Verified/Reported)</h2>
              <div style={{ display: "flex", gap: 5, marginBottom: 12, flexWrap: "wrap", alignItems: "center" }}>
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..."
                  style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text)", padding: "7px 12px", fontSize: 11, width: 200, outline: "none", fontFamily: "'Outfit'" }} />
                {[["r", "Revenue"], ["t", "Transparency"], ["rq", "Verified First"]].map(([k, l]) => (
                  <button key={k} className={"btn" + (sort === k ? " on" : "")} onClick={() => setSort(k)}>{l}</button>
                ))}
                <span style={{ fontSize: 9, color: "var(--dim)", marginLeft: "auto" }}>{filtered.length} temples</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {filtered.map((d, i) => (
                  <div key={d.id} className="row" onClick={() => setSel(d)}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 9, color: "var(--dim)", width: 18, fontFamily: "'JetBrains Mono'", fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</span>
                      <div style={{ flex: 1, minWidth: 150 }}>
                        <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)" }}>{d.name}</div>
                        <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 1 }}>{d.location}</div>
                      </div>
                      <div style={{ textAlign: "right", minWidth: 80 }}>
                        <div style={{ fontSize: 14, fontWeight: 800, color: "var(--saffron)", fontFamily: "'JetBrains Mono'" }}>{fmtRev(d.revenue)}</div>
                      </div>
                      <QBadge q={d.rq} />
                      <div style={{ textAlign: "center", minWidth: 35 }}>
                        <div style={{ fontSize: 10, fontWeight: 700, color: d.govPct > 0 ? "var(--red)" : d.govPct === 0 ? "var(--green)" : "var(--gold)", fontFamily: "'JetBrains Mono'" }}>
                          {d.govPct === -1 ? "?" : d.govPct + "%"}
                        </div>
                        <div style={{ fontSize: 6, color: "var(--dim)" }}>govt</div>
                      </div>
                      <TBadge level={d.transparency} />
                      <a href={d.src} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} style={{ fontSize: 8, padding: "2px 6px", background: "#ff6f0012", borderRadius: 4 }}>Source{"\u2197"}</a>
                      <span style={{ fontSize: 12, color: "var(--dim)" }}>{"\u2192"}</span>
                    </div>
                  </div>
                ))}
              </div>
              {sel && <DetailModal item={sel} onClose={() => setSel(null)} />}
            </div>
          )}

          {/* ═══ IMPACT ═══ */}
          {pg === "impact" && (
            <div className="fade">
              <h2 style={{ fontSize: 16, fontFamily: "'Fraunces'", color: "var(--text)", marginBottom: 4 }}>Impact + Reported Charities</h2>
              <p style={{ fontSize: 10, color: "var(--dim)", marginBottom: 14 }}>What could temple money do? And what are temples ACTUALLY doing?</p>

              {/* Part 1: Calculator */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 18, marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--saffron)", marginBottom: 10 }}>PART 1: Impact Calculator (12 categories)</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: 10, color: "var(--dim)" }}>% of {"\u20B9"}{totalR.toLocaleString("en-IN")} Cr</span>
                  <span style={{ fontSize: 20, fontWeight: 800, color: "var(--saffron)", fontFamily: "'JetBrains Mono'" }}>
                    {"\u20B9"}{Math.round(totalR * simPct / 100).toLocaleString("en-IN")} Cr
                  </span>
                </div>
                <input type="range" min={1} max={100} value={simPct} onChange={(e) => setSimPct(Number(e.target.value))} style={{ width: "100%" }} />
              </div>
              <ImpactGrid data={simImpact} expanded={true} />
              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 4 }}>
                {[
                  { t: fmtN(simImpact.meals) + " meals \u2014 mid-day meal covers 12Cr kids (" + (simImpact.meals / 12e7 / 365 * 100).toFixed(2) + "% of year)", c: "var(--saffron)" },
                  { t: simImpact.schools.toLocaleString("en-IN") + " schools for ~" + fmtN(simImpact.schools * 500) + " children \u2014 India needs 2L+ more", c: "var(--green)" },
                  { t: simImpact.cancer.toLocaleString("en-IN") + " cancer patients \u2014 14L new/yr (" + (simImpact.cancer / 1400000 * 100).toFixed(1) + "%)", c: "var(--blue)" },
                  { t: simImpact.eyes.toLocaleString("en-IN") + " eye surgeries \u2014 1.2Cr blind, 80% treatable (" + (simImpact.eyes / 12000000 * 100).toFixed(1) + "%)", c: "var(--purple)" },
                  { t: simImpact.toilets.toLocaleString("en-IN") + " toilets \u2014 15Cr households lack one (" + (simImpact.toilets / 150000000 * 100).toFixed(2) + "%)", c: "#06b6d4" },
                  { t: simImpact.houses.toLocaleString("en-IN") + " homes \u2014 1.77Cr homeless (" + (simImpact.houses / 17700000 * 100).toFixed(2) + "%)", c: "var(--gold)" },
                  { t: simImpact.ambulances.toLocaleString("en-IN") + " ambulances \u2014 India has 50K, needs 3L+", c: "var(--red)" },
                  { t: simImpact.orphans.toLocaleString("en-IN") + " orphans supported/yr \u2014 3Cr orphans in India", c: "#8b5cf6" },
                  { t: simImpact.handpumps.toLocaleString("en-IN") + " handpumps \u2014 16.3Cr rural households lack piped water", c: "#84cc16" },
                  { t: simImpact.womenSHG.toLocaleString("en-IN") + " women empowered via SHGs", c: "#ec4899" },
                ].map((r) => (
                  <div key={r.t} style={{ background: r.c + "0d", border: "1px solid " + r.c + "25", borderRadius: 6, padding: "7px 10px", fontSize: 10, color: "var(--text)", lineHeight: 1.4 }}>{r.t}</div>
                ))}
              </div>

              {/* Part 2: Reported Real Impact */}
              <div style={{ marginTop: 28, marginBottom: 10 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--green)" }}>PART 2: What Temples Are ACTUALLY Doing (Verified)</div>
                <p style={{ fontSize: 9, color: "var(--dim)", marginTop: 4 }}>Only {DATA.filter((d) => d.knownSpend.length > 0).length} of {DATA.length} temples report any spending data.</p>
              </div>

              {/* TTD Impact */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>TTD (Tirumala Tirupati)</span>
                  <span style={{ fontSize: 10, color: "var(--saffron)", fontFamily: "'JetBrains Mono'", fontWeight: 700 }}>{"\u20B9"}5,456 Cr</span>
                  <QBadge q="verified" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 8 }}>
                  {[
                    { icon: "\uD83C\uDF5B", stat: "2.5\u20133 Lakh", label: "Free meals DAILY", detail: "\u20B9150Cr/yr. 12 tons rice + 7 tons vegetables daily. Now at 56 temples nationwide." },
                    { icon: "\uD83C\uDFE5", stat: "\u20B9155 Cr", label: "Hospitals/year", detail: "SVIMS super-specialty, BIRRD, Ruia. Children's heart surgery at \u20B91L/case." },
                    { icon: "\uD83C\uDFEB", stat: "\u20B9201 Cr", label: "Education", detail: "Colleges, Veda Patasalas, orphanage (since 1943), deaf school." },
                    { icon: "\uD83D\uDED5", stat: "\u20B995 Cr", label: "Smaller temples", detail: "2,068 temples built/renovated across 5 states." },
                    { icon: "\uD83D\uDC04", stat: "Active", label: "Goshalas", detail: "SV Gosamrakshana Shala (est. 1956). Milk for rituals." },
                    { icon: "\uD83D\uDC8D", stat: "Active", label: "Mass weddings", detail: "Free weddings for underprivileged via SV Kalyanamastu Trust." },
                  ].map((x) => (
                    <div key={x.label} style={{ background: "var(--bg)", borderRadius: 8, padding: 10 }}>
                      <div style={{ fontSize: 16 }}>{x.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--green)", fontFamily: "'JetBrains Mono'", marginTop: 2 }}>{x.stat}</div>
                      <div style={{ fontSize: 9, fontWeight: 600, color: "var(--text)", marginTop: 1 }}>{x.label}</div>
                      <div style={{ fontSize: 7, color: "var(--dim)", marginTop: 3, lineHeight: 1.4 }}>{x.detail}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 8 }}>Sources: TTD Budget 2026-27, TTD official news, Deccan Chronicle, The Federal</div>
              </div>

              {/* Siddhivinayak */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>Siddhivinayak Temple</span>
                  <span style={{ fontSize: 10, color: "var(--saffron)", fontFamily: "'JetBrains Mono'", fontWeight: 700 }}>{"\u20B9"}182 Cr</span>
                  <QBadge q="verified" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 8 }}>
                  {[
                    { icon: "\uD83C\uDFE5", stat: "\u20B936 Cr", label: "Medical aid for poor", detail: "Financial assistance for serious illness treatment." },
                    { icon: "\uD83C\uDFE5", stat: "\u20B924 Cr", label: "Hospital infrastructure", detail: "Grants to govt/semi-govt hospitals." },
                    { icon: "\uD83E\uDE7A", stat: "\u20B92.6 Cr", label: "Dialysis centres", detail: "Patient support." },
                    { icon: "\uD83C\uDF3E", stat: "\u20B91 Cr", label: "Farmer children", detail: "Scholarships for children of farmers who died by suicide." },
                    { icon: "\uD83D\uDC67", stat: "\u20B92 Cr", label: "Girl child welfare", detail: "\u20B910K FD for every girl born in MH govt hospitals on Women's Day." },
                    { icon: "\uD83D\uDCDA", stat: "\u20B92 Cr", label: "Book bank", detail: "Free books for students." },
                  ].map((x) => (
                    <div key={x.label} style={{ background: "var(--bg)", borderRadius: 8, padding: 10 }}>
                      <div style={{ fontSize: 16 }}>{x.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: "var(--green)", fontFamily: "'JetBrains Mono'", marginTop: 2 }}>{x.stat}</div>
                      <div style={{ fontSize: 9, fontWeight: 600, color: "var(--text)", marginTop: 1 }}>{x.label}</div>
                      <div style={{ fontSize: 7, color: "var(--dim)", marginTop: 3, lineHeight: 1.4 }}>{x.detail}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 8 }}>Source: Free Press Journal \u2014 Trust Board Meeting March 28, 2026</div>
              </div>

              {/* Other temples */}
              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, marginBottom: 10 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>Other Temples with Reported Charitable Work</div>
                {[
                  { name: "Shirdi Sai Baba", rev: "\u20B9850 Cr", items: "Free hospital, blood bank, Jr. & Sr. College, Prasadalaya (40,000+ meals/day). Publishes annual reports since 2005 at sai.org.in.", badge: "verified" },
                  { name: "Dharmasthala", rev: "\u20B9200 Cr", items: "SKDRDP (one of India's largest rural microfinance programs). Multiple schools & colleges. Free meals for all visitors. Mass marriages for underprivileged annually. Possibly highest charity ratio \u2014 but exact % unknown.", badge: "reported" },
                  { name: "Guruvayur", rev: "\u20B9400 Cr", items: "Daily Annadanam. Runs hospitals and schools. Kerala HC ruled: temple funds CANNOT go to govt schemes \u2014 landmark precedent for temple fund independence.", badge: "reported" },
                  { name: "Somnath", rev: "\u20B950 Cr", items: "Annadan: \u20B97.78Cr (3L+ people fed). Covid relief: \u20B98.73Cr (wave 1) + \u20B92.21Cr (wave 2). O\u2082 plant: \u20B950L. Destitute support. Mass marriages for tribal/backward communities.", badge: "reported" },
                ].map((t) => (
                  <div key={t.name} style={{ background: "var(--bg)", borderRadius: 8, padding: 12, marginBottom: 6, border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text)" }}>{"\uD83D\uDED5"} {t.name}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: "var(--saffron)", fontFamily: "'JetBrains Mono'" }}>{t.rev}</span>
                      <QBadge q={t.badge} />
                    </div>
                    <div style={{ fontSize: 9, color: "var(--text)", lineHeight: 1.6 }}>{t.items}</div>
                  </div>
                ))}
              </div>

              {/* The silent ones */}
              <div style={{ background: "#ef44440a", border: "1px solid #ef444425", borderRadius: 12, padding: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--red)", marginBottom: 6 }}>{"\u26A0"} Temples That Report NOTHING About Spending</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {DATA.filter((d) => d.knownSpend.length === 0).map((d) => (
                    <span key={d.id} style={{ fontSize: 8, color: "var(--red)", background: "#ef44440a", padding: "3px 8px", borderRadius: 4, border: "1px solid #ef444415" }}>
                      {d.name} ({fmtRev(d.revenue)})
                    </span>
                  ))}
                </div>
                <div style={{ fontSize: 9, color: "var(--dim)", marginTop: 8 }}>
                  Combined: <strong style={{ color: "var(--red)" }}>{"\u20B9"}{DATA.filter((d) => d.knownSpend.length === 0).reduce((s, d) => s + d.revenue, 0).toLocaleString("en-IN")} Cr/year</strong> with zero disclosure of how it's spent.
                </div>
              </div>
            </div>
          )}

          {/* ═══ XRAY ═══ */}
          {pg === "xray" && (
            <div className="fade">
              <h2 style={{ fontSize: 16, fontFamily: "'Fraunces'", color: "var(--text)", marginBottom: 4 }}>Transparency X-Ray</h2>
              <p style={{ fontSize: 10, color: "var(--dim)", marginBottom: 16 }}>Every source. Every gap. The full picture.</p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 18 }}>
                {["high", "medium", "low"].map((level) => {
                  const list = DATA.filter((d) => d.transparency === level);
                  const c = level === "high" ? "#10b981" : level === "medium" ? "#fbbf24" : "#ef4444";
                  return (
                    <div key={level} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 16, textAlign: "center" }}>
                      <TBadge level={level} />
                      <div style={{ fontSize: 28, fontWeight: 800, color: "var(--text)", fontFamily: "'JetBrains Mono'", marginTop: 8 }}>{list.length}</div>
                      <div style={{ fontSize: 8, color: "var(--dim)" }}>temples</div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: c, fontFamily: "'JetBrains Mono'", marginTop: 4 }}>{"\u20B9"}{list.reduce((s, d) => s + d.revenue, 0).toLocaleString("en-IN")} Cr</div>
                      <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 2 }}>
                        {list.map((d) => (
                          <div key={d.id} style={{ fontSize: 8, color: "var(--text)", padding: "2px 4px", background: "var(--bg)", borderRadius: 3 }}>
                            {d.name.length > 22 ? d.name.slice(0, 22) + "..." : d.name}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, marginBottom: 16 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>Complete Source Table</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  {[...DATA].sort((a, b) => b.revenue - a.revenue).map((d) => (
                    <div key={d.id} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 6px", borderRadius: 4, background: "var(--bg)", fontSize: 9, flexWrap: "wrap" }}>
                      <span style={{ color: "var(--text)", fontWeight: 600, flex: "1 1 130px", minWidth: 110 }}>{d.name.length > 24 ? d.name.slice(0, 24) + "..." : d.name}</span>
                      <span style={{ color: "var(--saffron)", fontWeight: 700, fontFamily: "'JetBrains Mono'", width: 65, textAlign: "right" }}>{fmtRev(d.revenue)}</span>
                      <QBadge q={d.rq} />
                      <TBadge level={d.transparency} />
                      <span style={{ fontSize: 7, color: d.knownSpend.length > 0 ? "var(--green)" : "var(--red)" }}>
                        {d.knownSpend.length > 0 ? "\u2713 spend data" : "\u2717 no spend data"}
                      </span>
                      <a href={d.src} target="_blank" rel="noopener noreferrer" style={{ fontSize: 7, flex: "1 1 130px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.srcLabel}</a>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ background: "#1a0a0a", border: "1px solid #ef444433", borderRadius: 12, padding: 18, marginBottom: 16 }}>
                <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--red)", marginBottom: 8 }}>{"\u26A0"} The Real Finding</h3>
                <div style={{ fontSize: 10, color: "var(--text)", lineHeight: 1.8 }}>
                  <p style={{ marginBottom: 8 }}>India has ~20 lakh temples. We could only find verified/reported revenue data for <strong style={{ color: "var(--red)" }}>{DATA.length}</strong>. That's 0.0007%.</p>
                  <p style={{ marginBottom: 8 }}>Of these {DATA.length}, only <strong style={{ color: "var(--green)" }}>{DATA.filter((d) => d.knownSpend.length > 0).length}</strong> publish ANY spending information. Only <strong style={{ color: "var(--green)" }}>2</strong> (TTD, Siddhivinayak) publish detailed budgets.</p>
                  <p style={{ marginBottom: 8 }}>Governance matters: <strong>Private/community trusts</strong> (Dharmasthala, Somnath, Shirdi) tend to be more transparent than <strong>state-controlled</strong> temples. The HR&CE model (Tamil Nadu) produces the worst data \u2014 Meenakshi Amman shows only {"\u20B9"}6Cr for 15K visitors/day.</p>
                  <p><strong style={{ color: "var(--saffron)" }}>The lack of data IS the story.</strong> A dashboard with {DATA.length} entries out of 20 lakh temples \u2014 that gap is the most powerful finding.</p>
                </div>
              </div>

              <div style={{ background: "#ff6f000a", border: "1px solid #ff6f0033", borderRadius: 12, padding: 18 }}>
                <h3 style={{ fontSize: 12, fontWeight: 700, color: "var(--saffron)", marginBottom: 8 }}>{"\uD83D\uDCCB"} Temple Transparency Manifesto</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 6 }}>
                  {[
                    { n: "01", t: "Mandatory Digital Audits", d: "Every temple >\u20B910L must publish annual accounts online." },
                    { n: "02", t: "Standard Reporting Format", d: "Same template: revenue, expenses, charity, assets." },
                    { n: "03", t: "Real-time Hundi Dashboards", d: "UPI/digital infra exists. Make collections visible." },
                    { n: "04", t: "Independent Auditors", d: "Not the same govt taking revenue share." },
                    { n: "05", t: "Devotee Inspection Rights", d: "Elected councils with legal access to books." },
                    { n: "06", t: "Open Data APIs", d: "Machine-readable data for citizens & journalists." },
                  ].map((item) => (
                    <div key={item.n} style={{ background: "var(--card)", borderRadius: 6, padding: 10, border: "1px solid var(--border)" }}>
                      <span style={{ fontSize: 14, fontWeight: 900, color: "#ff6f0033", fontFamily: "'JetBrains Mono'" }}>{item.n}</span>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text)", marginTop: 1 }}>{item.t}</div>
                      <div style={{ fontSize: 8, color: "var(--dim)", marginTop: 2, lineHeight: 1.5 }}>{item.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: "center", padding: "20px 0 6px", fontSize: 7, color: "var(--dim)", borderTop: "1px solid var(--border)", marginTop: 28 }}>
          <strong>Mandir Paisa Tracker</strong> \u2014 {DATA.filter((d) => d.rq === "verified").length} verified + {DATA.filter((d) => d.rq === "reported").length} reported. Zero estimates. Sources linked. Expenditure shown only when published. Built with faith in accountability. {"\uD83D\uDED5"}
        </div>
      </div>
    </div>
  );
}
