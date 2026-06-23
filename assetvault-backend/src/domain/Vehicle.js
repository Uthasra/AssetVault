import Asset from './Asset.js';

/**
 * Vehicle — another concrete Asset.
 * Same Asset contract, different internals (mileage) and different maths.
 */
export default class Vehicle extends Asset {
  #mileageKm;

  constructor(props) {
    super(props);
    if (typeof props.mileageKm !== 'number' || props.mileageKm < 0) {
      throw new Error('mileageKm must be a number >= 0.');
    }
    this.#mileageKm = props.mileageKm;
  }

  get mileageKm() { return this.#mileageKm; }

  getCategory() {
    return 'Vehicle';
  }

  // A flat service cost plus wear that scales with distance driven.
  annualMaintenanceCost() {
    return 500 + this.#mileageKm * 0.05;
  }
}
