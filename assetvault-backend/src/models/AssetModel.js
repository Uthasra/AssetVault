import mongoose from 'mongoose';

/**
 * AssetModel — the Mongoose schema. This is a PERSISTENCE detail.
 *
 * Important separation of concerns: this schema is a dumb data shape. It has no
 * business rules. All the rules (validation, maintenance maths, depreciation)
 * live in the domain classes. The DB just stores fields. `meta` holds the
 * subclass-specific fields (squareMeters, mileageKm, warrantyMonths, ...).
 */
const assetSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // 'real_estate' | 'vehicle' | 'equipment'
    name: { type: String, required: true },
    purchaseValue: { type: Number, required: true },
    purchaseDate: { type: Date, required: true },
    meta: { type: Object, default: {} },
  },
  { timestamps: true }
);

export default mongoose.model('Asset', assetSchema);
