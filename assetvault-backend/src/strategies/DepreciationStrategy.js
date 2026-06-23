/**
 * DepreciationStrategy — an abstract "policy" for how an asset loses value.
 *
 * This is the seam that makes OPEN/CLOSED possible. The service that uses a
 * strategy is CLOSED for modification (you never edit it) but the system is
 * OPEN for extension (you add a new strategy class to change behaviour).
 */
export default class DepreciationStrategy {
  // Given an asset, return its current (depreciated) value.
  currentValue(asset) {
    throw new Error('currentValue(asset) must be implemented by a subclass.');
  }

  get name() {
    return this.constructor.name;
  }
}
