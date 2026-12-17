import './style.css';

const KEY = import.meta.env.VITE_MAPPLS_KEY;
const PROJECT = { name: 'Navakruthi Garden Bay', lat: 12.83011, lng: 77.70095 };

const approvals = [
  ['Building / layout plan', true],
  ['Commencement certificate', true],
  ['Pollution board consent (KSPCB)', true],
  ['Water and sewerage (BWSSB)', true],
  ['Electricity (BESCOM)', true],
  ['Environment clearance (SEIAA Karnataka)', false],
  ['Fire NOC', false],
  ['Height clearance (Airports Authority of India)', false],
];
document.querySelector('#approvals').innerHTML = approvals
  .map(([name, filed]) => `<li>${filed ? '✅' : '⚠️'} ${name} — ${filed ? 'filed on RERA' : 'not found on RERA'}</li>`)
  .join('');

let client = null;

async function initMap() {
  if (!KEY) {
    document.querySelector('#map-fallback').hidden = false;
    return;
  }
  try {
    const [{ MapplsMap }, sdk] = await Promise.all([
      import('@mapplsworld/maps-gl'),
      import('@mapplsworld/sdk'),
    ]);
    await import('@mapplsworld/maps-gl/style.css').catch(() => {});
    client = new sdk.MapplsClient({ apiKey: KEY });
    new MapplsMap(document.querySelector('#map'), {
      apiKey: KEY,
      center: { lat: PROJECT.lat, lng: PROJECT.lng },
      zoom: 15,
      pitch: 45,
    });
  } catch (err) {
    console.error('Mappls init failed', err);
    const fb = document.querySelector('#map-fallback');
    fb.hidden = false;
    fb.querySelector('h2').textContent = 'Map failed to load — check the console';
  }
}

document.querySelector('#search-btn').addEventListener('click', async () => {
  const q = document.querySelector('#search').value.trim();
  const list = document.querySelector('#results');
  if (!q) return;
  if (!client) {
    list.innerHTML = '<li>Add your Mappls key first (see .env.example).</li>';
    return;
  }
  list.innerHTML = '<li>Searching…</li>';
  try {
    const res = await client.search.text({ q, near: { lat: PROJECT.lat, lng: PROJECT.lng }, limit: 8 });
    const items = res?.items ?? [];
    list.innerHTML = (Array.isArray(items) ? items : [])
      .slice(0, 8)
      .map((i) => `<li>${i.name ?? i.title ?? JSON.stringify(i)}</li>`)
      .join('') || '<li>No results.</li>';
  } catch (err) {
    console.error(err);
    list.innerHTML = '<li>Search failed — see console. The SDK method shape may differ in beta.</li>';
  }
});

document.querySelector('#lead-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  // Prototype only: leads are kept in localStorage. Wire this to your CRM/WhatsApp later.
  const leads = JSON.parse(localStorage.getItem('leads') || '[]');
  leads.push({ ...data, project: PROJECT.name, at: new Date().toISOString() });
  localStorage.setItem('leads', JSON.stringify(leads));
  document.querySelector('#lead-msg').textContent = `Thanks ${data.name} — site visit request saved locally (prototype).`;
  e.target.reset();
});

initMap();
