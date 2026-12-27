/* Permit Central Arizona — local prototype behavior.
   SAMPLE rows below are ILLUSTRATIVE ONLY: street numbers redacted, no real
   permit numbers, no real people. Live digests are generated from the real
   city feeds by ../digest/generate_digest.py. */

const SAMPLE_ROWS = {
  fence: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Arizona pool-barrier rules mean a fence is required — and it is rarely sold with the pool. Call the builder today." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "New Valley homes need block walls / view fencing. Get to the builder before the backyard package is set." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Additions tear up side yards and gates. Fence repair/replacement follows completion." }
  ],
  landscaping: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Landscaping and hardscape are rarely contracted at dig stage. This is your job in 30–60 days — open the conversation now." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "The builder sets the front yard; the backyard is the open opportunity." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Yard restoration and irrigation follow completion." }
  ],
  pool: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Backyard is unbuilt. Homeowners plan pools in the first year — be the name they already know." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Remodel budgets often extend outdoors. Ask about the backyard while trades are on site." }
  ],
  roofing: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Names the builder and the address early — get on the builder's roofer list for the phase." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Additions need tie-in roofing now and often expose an aging main roof." },
    { signal: "SOLAR", addr: "90•• W •••••• Rd", what: "Rooftop solar permit issued", why: "Solar installers check roof condition first — be their referral roofer." }
  ],
  solar: [
    { signal: "PANEL UPGRADE", addr: "35•• N •••••• St", what: "Electrical service / panel upgrade permit issued", why: "Panel upgrades are the classic solar-ready signal. This homeowner is investing in the house now." },
    { signal: "NEW ROOF", addr: "71•• E •••••• Dr", what: "Re-roof permit issued", why: "Best solar moment there is: roof is new, warranty clock is clean. Call before another solar company does." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "New-build owners are prime solar buyers in year one." }
  ],
  hvac: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Install today becomes your service contract for a decade." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Remodels sequence directly into HVAC change-outs and additions." }
  ],
  electrical: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Pools pull pumps, lighting, and often panel work behind them." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "EV chargers, hot tubs and workshops follow move-in — be first in the panel." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Kitchen and addition work almost always needs electrical." }
  ],
  plumbing: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Builder relationships start here; service work follows for years." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Kitchen/bath remodels are plumbing jobs wearing a GC hat." }
  ],
  remodel: [
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Names the owner and scope early — adjacent remodel work on the same street follows." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Casitas, patio covers and finish-outs follow new builds." }
  ],
  new_construction: [
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Addition owners are proven spenders in your exact trade area." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Scope often grows mid-project. Be the GC they call." }
  ]
};

const CITY_ZIPS = { Mesa: "85205", Phoenix: "85032", Scottsdale: "85259", Chandler: "85286", Tempe: "85282", Gilbert: "85295", Peoria: "85383", Surprise: "85379", Glendale: "85306", Tucson: "85710" };

function renderSample() {
  const trade = document.getElementById("tradeSelect").value;
  const city = document.getElementById("citySelect").value;
  const rows = SAMPLE_ROWS[trade] || SAMPLE_ROWS.fence;
  const body = document.getElementById("sampleBody");
  body.innerHTML = rows.map(r =>
    `<tr><td class="signal">${r.signal}</td><td>${city} ${CITY_ZIPS[city] || ""}</td><td>${r.addr}</td><td>${r.what}</td><td>${r.why}</td></tr>`
  ).join("");
  document.getElementById("sampleNote").textContent =
    `SAMPLE rows for ${trade.replace("_", " ")} in ${city} — format illustration only. Subscribers receive the real permits issued yesterday, matched to their trades (including adjacent trades) and their cities.`;
}
document.getElementById("tradeSelect").addEventListener("change", renderSample);
document.getElementById("citySelect").addEventListener("change", renderSample);
renderSample();

/* ---- Free sample capture form -------------------------------------------
   Prototype behavior: POST to the local capture server (capture_server.py)
   which appends to sample-requests.json + sample-requests.csv in this
   folder. If the page was opened as a plain file, fall back to localStorage
   and offer a CSV download. Nothing leaves this machine either way. */
const form = document.getElementById("sampleRequestForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  if (!form.checkValidity()) { msg.textContent = "Please complete the required fields (marked *)."; form.reportValidity(); return; }
  const data = Object.fromEntries(new FormData(form).entries());
  data.consent = true;
  data.requested_at = new Date().toISOString();
  data.source = "landing-page-local-prototype";
  try {
    const res = await fetch("/api/sample-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error("server " + res.status);
    msg.textContent = "Request saved locally. (Prototype: no email is sent until the service is activated.)";
    form.reset();
  } catch (err) {
    const key = "pca_sample_requests";
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    existing.push(data);
    localStorage.setItem(key, JSON.stringify(existing));
    msg.innerHTML = "Request saved in this browser (local prototype). " +
      '<a href="#" id="dlCsv">Download all saved requests as CSV</a>';
    document.getElementById("dlCsv").addEventListener("click", (ev) => {
      ev.preventDefault();
      const rows = JSON.parse(localStorage.getItem(key) || "[]");
      const cols = ["requested_at", "name", "company", "trade", "city", "email", "phone", "consent", "source"];
      const csv = [cols.join(",")].concat(rows.map(r => cols.map(c => `"${String(r[c] ?? "").replace(/"/g, '""')}"`).join(","))).join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = "sample-requests.csv";
      a.click();
      URL.revokeObjectURL(a.href);
    });
    form.reset();
  }
});
