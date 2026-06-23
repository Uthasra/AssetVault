/**
 * IAssetRepository — the abstract "port" for storing and loading assets.
 *
 * This is the heart of the DEPENDENCY INVERSION PRINCIPLE (DIP):
 * high-level code (AssetService) depends on THIS abstraction, not on MongoDB.
 * Concrete stores (Mongo, in-memory, a future SQL one) implement it.
 * Swap the implementation and the service never notices.
 */
export default class IAssetRepository {
  async add(asset) {
    throw new Error('add(asset) not implemented.');
  }

  async findAll() {
    throw new Error('findAll() not implemented.');
  }

  async findById(id) {
    throw new Error('findById(id) not implemented.');
  }
}
