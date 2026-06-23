import Asset from './Asset.js';

/**
 * RealEstate — a concrete Asset.
 *
 * INHERITANCE: `extends Asset` means it gets id/name/value/age machinery for
 * free and only adds what is special about property (address, area).
 *
 * POLYMORPHISM: it provides its OWN getCategory() and annualMaintenanceCost().
 * Callers use the same method names on any Asset and get type-specific results.
 *
 * LISKOV SUBSTITUTION (LSP): anywhere the code expects an Asset, a RealEstate
 * works without surprises — it returns a real category and a real number,
 * never throws unexpectedly, never weakens the contract.
 */
export default class RealEstate extends Asset {
  #address;
  #squareMeters;

  constructor(props) {
    super(props); // run Asset's validation + setup first
    if (typeof props.squareMeters !== 'number' || props.squareMeters <= 0) {
      throw new Error('squareMeters must be a positive number.');
    }
    this.#address = props.address ?? '';
    this.#squareMeters = props.squareMeters;
  }

  get address() { return this.#address; }
  get squareMeters() { return this.#squareMeters; }

  getCategory() {
    return 'Real Estate';
  }

  // Property upkeep: ~1% of value per year plus a per-square-meter cost.
  annualMaintenanceCost() {
    return this.purchaseValue * 0.01 + this.#squareMeters * 2;
  }
}
