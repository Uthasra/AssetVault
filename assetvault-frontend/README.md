# AssetVault — Frontend (React + Vite)

The user interface: an asset register where you add assets and see each one's
depreciated current value. Talks to the separate `assetvault-backend` API.

```
frontend/
├── index.html            Vite entry (#root)
├── package.json          React 18 + Vite
├── vite.config.js        dev server + /api proxy to the backend
└── src/
    ├── main.jsx          mounts <App />
    ├── App.jsx           composed small components (AddAssetForm, AssetTable)
    └── styles.css        theme
```

## Run

The backend must be running first (default `http://localhost:4000`).

```bash
npm install
npm run dev            # http://localhost:5173
```

`vite.config.js` proxies any `/api/*` request to `http://localhost:4000`, so
there is no CORS setup. If your backend runs elsewhere, change the proxy target
there.

## How it relates to the OOP lesson
React favours **composition over inheritance**. `App.jsx` builds the page by
*composing* small single-responsibility components (`AddAssetForm`, `AssetTable`)
rather than subclassing — the same design wisdom OOP teaches, applied in the UI.
Each component's props are a narrow contract, an Interface-Segregation-flavoured
idea.

## Build for production
```bash
npm run build          # outputs to dist/
npm run preview        # serve the production build locally
```

## Run without the backend (optional)
To demo the UI standalone, replace the two `fetch` calls in `src/App.jsx` with
hardcoded sample data. The layout and form behaviour will still work; only the
live current-value calculation needs the API.
