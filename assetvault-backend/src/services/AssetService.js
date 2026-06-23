import AssetFactory from '../domain/AssetFactory.js';

/**
 * AssetService — the application's use-cases (register an asset, list assets).
 *
 * SINGLE RESPONSIBILITY (SRP)
 *   This class has exactly one job: orchestrate the steps of a use-case.
 *   It does NOT know how to talk to a database (that's the repository).
 *   It does NOT know depreciation maths (that's the strategy).
 *   It does NOT know how to send messages (that's the notifier).
 *   Each of those has its own single reason to change.
 *
 * DEPENDENCY INVERSION (DIP)
 *   Notice the constructor: it receives its collaborators (repository,
 *   depreciation, notifier) from OUTSIDE. It never does `new MongoRepository()`
 *   itself. It depends on abstractions and lets the caller (server.js, the
 *   "composition root") decide the concrete classes. That is why we can swap
 *   Mongo for in-memory, or straight-line for declining-balance, with zero
 *   edits to this file.
 */
export default class AssetService {
  constructor({ repository, depreciation, notifier }) {
    this.repository = repository;     // an IAssetRepository
    this.depreciation = depreciation; // a DepreciationStrategy
    this.notifier = notifier;         // anything with send(message)
  }

  async registerAsset(type, props) {
    // The domain object validates itself on construction (encapsulation).
    const asset = AssetFactory.create(type, props);
    const saved = await this.repository.add(asset);
    await this.notifier.send(`New asset registered: ${saved.name}`);
    return this.#toView(saved);
  }

  async listAssets() {
    const assets = await this.repository.findAll();
    return assets.map((a) => this.#toView(a));
  }

  // Combine the asset's own summary with the strategy-computed current value.
  #toView(asset) {
    return {
      ...asset.summary(),
      depreciationMethod: this.depreciation.name,
      currentValue: Number(this.depreciation.currentValue(asset).toFixed(2)),
    };
  }
}
