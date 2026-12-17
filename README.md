# Property Explorer (Mappls World prototype)

A 3D property/project explorer prototype for builders and brokers, built on the
Mappls World developer platform. Demo project: Navakruthi Garden Bay, Andapura,
Bengaluru (12.83011, 77.70095).

## Run it

```bash
npm install
cp .env.example .env   # paste your Mappls publishable key (mpk_...) as VITE_MAPPLS_KEY
npm run dev            # http://localhost:5173
```

Your publishable key is restricted to localhost + Mappls developer/playground
sites on the free plan, so local dev works out of the box. Before deploying,
add your production origin (and iOS bundle ID if needed) in the key's
Restrictions at https://developers.mappls.world/console

Free-plan limits: 60 requests/min per key (1,200/min tiles/fonts/sprites),
50,000 requests/month per project.

## What's in the prototype

- Mappls 3D map centred on the project (falls back to a setup message with no key)
- Commute & neighbourhood card (metro, Electronic City, ORR, railway)
- Nearby search via the Mappls SDK (beta method shapes may need adjusting —
  see `src/main.js`)
- RERA approvals checklist (5 filed / 3 not found for Garden Bay)
- Site-visit lead form (prototype: saves to localStorage; wire to CRM/WhatsApp)

## Next steps

1. Verify the SDK constructor/method signatures against
   https://developers.mappls.world/ docs (beta APIs may differ).
2. Add routing/ETA calls for the commute card instead of static estimates.
3. Add time-of-day / weather scene controls from the immersive SDK.
4. Replace localStorage leads with a backend + WhatsApp notification.
5. Make the project data-driven (JSON per project) so builders can be onboarded
   by config, then sell setup + monthly hosting/lead fees.
