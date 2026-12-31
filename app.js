/* Permit Central Arizona — Arizona market of Lead Central. */
const SAMPLE_ROWS = {
  fence: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Arizona pool-barrier rules mean a fence is required — and it is rarely sold with the pool. Call the builder today." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "New Valley homes need block walls / view fencing. Get to the builder before the backyard package is set." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Additions tear up side yards and gates. Fence repair or replacement follows completion." }
  ],
  landscaping: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Landscaping and hardscape are rarely contracted at dig stage. Open the conversation now." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "The builder sets the front yard; the backyard is the open opportunity." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Yard restoration and irrigation follow completion." }
  ],
  pool: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Backyard is unbuilt. Homeowners plan pools in year one — be the name they already know." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Remodel budgets often extend outdoors. Ask about the backyard while trades are on site." }
  ],
  roofing: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Names the builder and the address early — get on the builder's roofer list for the phase." },
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Additions need tie-in roofing now and often expose an aging main roof." },
    { signal: "SOLAR", addr: "90•• W •••••• Rd", what: "Rooftop solar permit issued", why: "Solar installers check roof condition first — be their referral roofer." }
  ],
  solar: [
    { signal: "PANEL UPGRADE", addr: "35•• N •••••• St", what: "Electrical service / panel upgrade permit issued", why: "Panel upgrades are a strong solar-ready signal. This homeowner is investing in the home now." },
    { signal: "NEW ROOF", addr: "71•• E •••••• Dr", what: "Re-roof permit issued", why: "Roof is new and ready for solar installation." },
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "New-build owners are prime solar buyers in year one." }
  ],
  hvac: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Early builder outreach puts your company in line for mechanical work and long-term service." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Remodels sequence directly into HVAC change-outs and duct modifications." }
  ],
  electrical: [
    { signal: "POOL", addr: "84•• E •••••• Dr", what: "New residential pool permit issued", why: "Pools pull pumps, lighting, and often electrical panel work behind them." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Remodels trigger circuits, lighting, and service upgrades." }
  ],
  plumbing: [
    { signal: "ADDITION", addr: "61•• N •••••• St", what: "Room addition permit issued", why: "Additions often require supply, drain, and water-heater work." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Kitchen and bath remodels need fixture and rough-in plumbing." }
  ],
  remodel: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Connect with active owners and builders pulling residential permits." },
    { signal: "REMODEL", addr: "47•• E •••••• Ave", what: "Major remodel permit issued", why: "Follow-on finish trades and specialty work open right behind structural permits." }
  ],
  new_construction: [
    { signal: "NEW BUILD", addr: "23•• S •••••• Ln", what: "New single-family home permit issued", why: "Early-stage ground-up permit with address and scope published by the city." }
  ]
};

const CITY_ZIPS = {
  Mesa: "85207", Phoenix: "85016", Scottsdale: "85251", Chandler: "85224",
  Tempe: "85281", Gilbert: "85234", Peoria: "85382", Tucson: "85711"
};

function renderSample() {
  const trade = document.getElementById("tradeSelect").value;
  const city = document.getElementById("citySelect").value;
  const rows = SAMPLE_ROWS[trade] || SAMPLE_ROWS.roofing;
  const zip = CITY_ZIPS[city] || "";
  document.getElementById("sampleBody").innerHTML = rows.map(r =>
    `<tr><td class="signal">${r.signal}</td><td>${city} ${zip}</td><td>${r.addr}</td><td>${r.what}</td><td>${r.why}</td></tr>`
  ).join("");
  document.getElementById("sampleCards").innerHTML = rows.map(r =>
    `<article class="scard"><div class="top"><span>${r.signal}</span><span>${city} ${zip}</span></div><div class="addr">${r.addr}</div><p><strong>${r.what}</strong></p><p>${r.why}</p></article>`
  ).join("");
  document.getElementById("sampleNote").textContent =
    `Illustrative format for ${trade.replace("_", " ")} in ${city}. Subscribers receive real public permits issued yesterday, matched to their trade and territory.`;
}

document.getElementById("tradeSelect").addEventListener("change", renderSample);
document.getElementById("citySelect").addEventListener("change", renderSample);
renderSample();

const SUPABASE_EDGE_ENDPOINT = "https://evrzrolchmycmkrwjcjk.supabase.co/functions/v1/submit-lead";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV2cnpyb2xjaG15Y21rcndqY2prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3NDM1MTMsImV4cCI6MjExNDMxOTUxM30.BrXEqwcxSAEJL_feS0SwY8WAA-1PNkXHbBTXcH8oZr8";

const form = document.getElementById("sampleRequestForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  if (!form.checkValidity()) {
    msg.textContent = "Please complete the required fields (marked *).";
    form.reportValidity();
    return;
  }
  const data = Object.fromEntries(new FormData(form).entries());
  data.consent = true;
  data.requested_at = new Date().toISOString();
  data.source = "permitcentralaz.com";
  data.tags = "permitcentralaz.com, leadcentralaz.com, inquiry, sample-request";

  const dbRecord = {
    request_type: "sample",
    source: "permitcentralaz.com",
    feed: "Permit Central Arizona",
    short_plan: "Permit Central Arizona sample",
    name: data.name || "",
    business: data.company || "",
    email: data.email || "",
    phone: data.phone || "",
    trade: data.trade || "",
    territory: data.city || ""
  };

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  msg.textContent = "Sending your request…";

  try {
    const [w3, sb] = await Promise.all([
      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(r => r.json().catch(() => ({}))).then(o => String(o.success) === "true").catch(() => false),
      fetch(SUPABASE_EDGE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json", "apikey": SUPABASE_ANON_KEY },
        body: JSON.stringify(dbRecord)
      }).then(r => r.json().catch(() => ({}))).then(o => o && o.ok === true).catch(() => false)
    ]);
    if (!w3 && !sb) throw new Error("delivery");
    msg.textContent = "Thanks — your sample request is in. We will reply with yesterday's real permits for your trade and city.";
    form.reset();
  } catch (err) {
    msg.textContent = "We could not confirm your request went through just now. Please try once more in a moment — your details are still in the form.";
  } finally {
    button.disabled = false;
  }
});
