// Houdt het Supabase-project actief (gratis plan pauzeert bij te weinig activiteit).
// Wordt dagelijks aangeroepen door de cron in vercel.json.
// Bewust vast ingesteld: de Vercel-koppeling zet zelf SUPABASE_* variabelen voor een ander project.
const SUPABASE_URL = 'https://vdhxrahfehpqsihjjooa.supabase.co';
// Publishable key: staat ook al openbaar in index.html, geen geheim.
const SUPABASE_KEY = 'sb_publishable_l_LpADjv2mH_Sugmc0TdBg_BwHvUhnq';

const TABELLEN = ['gebruiker_instellingen', 'tickets', 'taken', 'tijdregistraties'];

module.exports = async function handler(req, res) {
  const resultaten = [];
  for (const tabel of TABELLEN) {
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/${tabel}?select=*&limit=1`, {
        headers: { apikey: SUPABASE_KEY }
      });
      resultaten.push({ tabel, status: r.status });
    } catch (e) {
      resultaten.push({ tabel, fout: String(e.message || e) });
    }
  }
  const gelukt = resultaten.some(r => r.status && r.status < 500);
  res.status(gelukt ? 200 : 500).json({ tijdstip: new Date().toISOString(), resultaten });
}
