# UPSA HydraMax redesign concept

React 18 + Vite, plain modern CSS, no UI framework.

    npm install
    npm run dev      # local dev server
    npm run build    # one self-contained dist/index.html

- `src/data.js` holds every product fact, price, FAQ and timeline entry. Fields named `toConfirm` are gaps or contradictions on the live site.
- `src/pages/` has Home, Science, Story, Shop and Product. `src/App.jsx` has routing, nav, cart drawer and footer.
- Pack shots load from the store's Shopify CDN. If they can't load, `Tube` in `src/ui.jsx` draws a stand-in.
- Checkout is a stub: wire the cart to the Shopify Storefront API or cart permalinks.

## Assets from the "Échange" Drive folder
That folder holds UPSA's European HydraFizz master files. Only brand-neutral material is used:
- `src/assets/bg/`: pack-free crops of the studio sweeps from the HydraFizz product key visuals (0. GLOBAL MASTER / IMAGERY / Range Page and 0. EDITABLE IMAGE FILES / Product KV).
- `src/assets/icons/`: the UPSA pictograms (Hydrafizz_Pictos.ai) with the French labels removed, used as CSS masks so they take any colour.
No HydraFizz packaging, names or ingredient text is used. Product accents were re-sampled from the backdrops; check them against the HydraMax packs.
