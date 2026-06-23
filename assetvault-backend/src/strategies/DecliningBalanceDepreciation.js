import DepreciationStrategy from './DepreciationStrategy.js';

/**
 * Declining-balance: the asset loses a fixed PERCENTAGE of its remaining value
 * each year (fast at first, then slower).
 *
 * Note what we did NOT touch to add this: not the service, not the Asset
 * classes, not the other strategy. We only ADDED a file. That is the
 * Open/Closed Principle in action.
 */
export default class DecliningBalanceDepreciation extends DepreciationStrategy {
  constructor({ rate = 0.2 } = {}) {
    super();
    this.rate = rate; // e.g. 0.2 = loses 20% of remaining value per year
  }

  currentValue(asset) {
    return asset.purchaseValue * Math.pow(1 - this.rate, asset.getAgeInYears());
  }
}
