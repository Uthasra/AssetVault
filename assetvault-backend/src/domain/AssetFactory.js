import RealEstate from './RealEstate.js';
import Vehicle from './Vehicle.js';
import Equipment from './Equipment.js';

/**
 * AssetFactory — one place that knows how to turn a `type` string + plain data
 * into the correct Asset subclass object.
 *
 * Why a factory? The database stores plain documents ({ type: 'vehicle', ... }).
 * When we read them back we must rebuild real objects with real methods. Doing
 * that in one place keeps the rest of the code clean, and the `registry` makes
 * it OPEN/CLOSED: register a new type here, nothing else changes.
 */
const registry = {
  real_estate: RealEstate,
  vehicle: Vehicle,
  equipment: Equipment,
};

export default class AssetFactory {
  static create(type, props) {
    const AssetClass = registry[type];
    if (!AssetClass) {
      throw new Error(`Unknown asset type: "${type}".`);
    }
    return new AssetClass(props);
  }

  static supportedTypes() {
    return Object.keys(registry);
  }
}
