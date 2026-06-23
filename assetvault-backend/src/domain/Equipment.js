import Asset from './Asset.js';

/**
 * Equipment — a third concrete Asset (machines, computers, tools).
 */
export default class Equipment extends Asset {
  #warrantyMonths;

  constructor(props) {
    super(props);
    this.#warrantyMonths = props.warrantyMonths ?? 0;
  }

  get warrantyMonths() { return this.#warrantyMonths; }

  getCategory() {
    return 'Equipment';
  }

  // Equipment is heavier to maintain: ~3% of value per year.
  annualMaintenanceCost() {
    return this.purchaseValue * 0.03;
  }
}
