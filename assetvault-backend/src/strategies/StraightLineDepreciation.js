import DepreciationStrategy from './DepreciationStrategy.js';

/**
 * Straight-line: the asset loses an equal amount of value every year until it
 * reaches its salvage value.
 */
export default class StraightLineDepreciation extends DepreciationStrategy {
  constructor({ usefulLifeYears = 10, salvageValue = 0 } = {}) {
    super();
    this.usefulLifeYears = usefulLifeYears;
    this.salvageValue = salvageValue;
  }

  currentValue(asset) {
    const annualLoss =
      (asset.purchaseValue - this.salvageValue) / this.usefulLifeYears;
    const value = asset.purchaseValue - annualLoss * asset.getAgeInYears();
    return Math.max(this.salvageValue, value);
  }
}
