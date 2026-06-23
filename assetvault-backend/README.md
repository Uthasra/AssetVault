# AssetVault — Backend (Node.js + Express + MongoDB)

The API and the **OOP + SOLID** core. This is where every concept lives. Pairs
with the separate `assetvault-frontend` package, but also runs on its own.

```
backend/
└── src/
    ├── domain/
    │   ├── Asset.js              abstract base — Encapsulation, Abstraction
    │   ├── RealEstate.js         Inheritance, Polymorphism, LSP
    │   ├── Vehicle.js            Inheritance, Polymorphism, LSP
    │   ├── Equipment.js          Inheritance, Polymorphism, LSP
    │   └── AssetFactory.js       one place to build objects (OCP-friendly)
    ├── strategies/
    │   ├── DepreciationStrategy.js        abstract policy (OCP / DIP)
    │   ├── StraightLineDepreciation.js
    │   └── DecliningBalanceDepreciation.js
    ├── repositories/
    │   ├── IAssetRepository.js            the storage "port" (DIP)
    │   ├── InMemoryAssetRepository.js     swap-in, no DB needed
    │   └── MongoAssetRepository.js        the MongoDB adapter
    ├── notifications/notifiers.js         small contracts (ISP)
    ├── services/AssetService.js           use-cases (SRP, DIP)
    ├── models/AssetModel.js               Mongoose schema (persistence only)
    ├── routes/assetRoutes.js              thin HTTP layer (SRP)
    ├── examples/demo.js                   run the concepts with no DB/server
    └── server.js                          composition root (wires DIP)
```

## Concept map

**OOP properties**
- **Encapsulation** — `domain/Asset.js`: private `#` fields, validated on the way in.
- **Abstraction** — `domain/Asset.js`: abstract methods + base class can't be instantiated.
- **Inheritance** — `RealEstate.js`, `Vehicle.js`, `Equipment.js`: `extends Asset`.
- **Polymorphism** — `services/AssetService.js`: same call, type-specific behaviour.

**SOLID**
- **S** Single Responsibility — service / repository / strategy / routes each have one job.
- **O** Open/Closed — `strategies/`: add a policy by adding a file, editing nothing.
- **L** Liskov Substitution — any `Asset` subclass and either repository is a drop-in.
- **I** Interface Segregation — `notifications/notifiers.js`: one tiny `send(message)`.
- **D** Dependency Inversion — `services/AssetService.js` + `server.js` composition root.

## Run

### Fastest — concepts only, no database
```bash
npm install
npm run demo
```

### Full API
```bash
npm install
cp .env.example .env
# set STORE=memory in .env to skip MongoDB entirely
npm start            # http://localhost:4000
```

## API
| Method | Path               | Purpose                         |
|--------|--------------------|---------------------------------|
| GET    | `/api/health`      | health check                    |
| GET    | `/api/assets`      | list assets (with current value)|
| GET    | `/api/assets/types`| supported asset types           |
| POST   | `/api/assets`      | register an asset               |

POST body example:
```json
{
  "type": "vehicle",
  "name": "Delivery Van",
  "purchaseValue": 40000,
  "purchaseDate": "2022-06-15",
  "mileageKm": 60000
}
```

## Try the SOLID wiring
In `.env`, change `DEPRECIATION=straight` to `DEPRECIATION=declining` and
restart. Every current value changes and you edited **no class** — Open/Closed
and Dependency Inversion together.
