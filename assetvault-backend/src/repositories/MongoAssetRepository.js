import IAssetRepository from './IAssetRepository.js';
import AssetModel from '../models/AssetModel.js';
import AssetFactory from '../domain/AssetFactory.js';

/**
 * MongoAssetRepository — the real database implementation of IAssetRepository.
 *
 * It does two translations:
 *   domain Asset  ->  plain document   (when saving)
 *   plain document -> domain Asset      (when loading, via AssetFactory)
 *
 * The service that uses this has no idea Mongo exists. That is DIP: the detail
 * (Mongo) depends on the abstraction (IAssetRepository), not the other way round.
 */
export default class MongoAssetRepository extends IAssetRepository {
  #toDocument(asset) {
    // Pull subclass-specific fields into `meta`.
    const meta = {};
    if (asset.squareMeters !== undefined) meta.squareMeters = asset.squareMeters;
    if (asset.address !== undefined) meta.address = asset.address;
    if (asset.mileageKm !== undefined) meta.mileageKm = asset.mileageKm;
    if (asset.warrantyMonths !== undefined) meta.warrantyMonths = asset.warrantyMonths;

    return {
      type: this.#typeOf(asset),
      name: asset.name,
      purchaseValue: asset.purchaseValue,
      purchaseDate: asset.purchaseDate,
      meta,
    };
  }

  #typeOf(asset) {
    const map = {
      'Real Estate': 'real_estate',
      Vehicle: 'vehicle',
      Equipment: 'equipment',
    };
    return map[asset.getCategory()];
  }

  #toDomain(doc) {
    const asset = AssetFactory.create(doc.type, {
      name: doc.name,
      purchaseValue: doc.purchaseValue,
      purchaseDate: doc.purchaseDate,
      ...doc.meta,
    });
    asset.assignId(doc._id.toString());
    return asset;
  }

  async add(asset) {
    const doc = await AssetModel.create(this.#toDocument(asset));
    return this.#toDomain(doc);
  }

  async findAll() {
    const docs = await AssetModel.find().sort({ createdAt: -1 });
    return docs.map((d) => this.#toDomain(d));
  }

  async findById(id) {
    const doc = await AssetModel.findById(id);
    return doc ? this.#toDomain(doc) : null;
  }
}
