import IAssetRepository from './IAssetRepository.js';

/**
 * InMemoryAssetRepository — keeps assets in a plain array.
 *
 * Two jobs:
 *  - Lets you run the whole app with NO database (great for learning/tests).
 *  - Proves DIP + LSP: it is a drop-in replacement for the Mongo repository.
 *    The service works identically with either one.
 */
export default class InMemoryAssetRepository extends IAssetRepository {
  #items = [];
  #seq = 1;

  async add(asset) {
    const id = String(this.#seq++);
    asset.assignId(id);          // give the saved object its id
    this.#items.push(asset);
    return asset;                // always return a domain Asset
  }

  async findAll() {
    return [...this.#items];
  }

  async findById(id) {
    return this.#items.find((a) => a.id === id) ?? null;
  }
}
