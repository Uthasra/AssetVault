/**
 * Asset — the abstract base class for every kind of asset.
 *
 * Demonstrates two OOP "properties":
 *
 *  1) ENCAPSULATION
 *     The raw fields (#id, #name, #purchaseValue, #purchaseDate) are *private*
 *     (the `#` syntax). Outside code cannot reach in and set a negative price or
 *     an empty name. The only way in is through the constructor and setters,
 *     which VALIDATE the data first. The object protects its own invariants.
 *
 *  2) ABSTRACTION
 *     This class defines *what* every asset can do (getCategory,
 *     annualMaintenanceCost) without saying *how*. Those methods throw here on
 *     purpose — they are "abstract". Each concrete subclass fills in the how.
 *     The rest of the app talks to "an Asset" and never needs the details.
 */
export default class Asset {
  #id;
  #name;
  #purchaseValue;
  #purchaseDate;

  constructor({ id = null, name, purchaseValue, purchaseDate }) {
    // Stop anyone from doing `new Asset(...)` directly — it is abstract.
    if (new.target === Asset) {
      throw new Error('Asset is abstract and cannot be instantiated directly.');
    }

    // Validation lives in ONE place. Bad data can never enter the object.
    if (typeof name !== 'string' || name.trim() === '') {
      throw new Error('Asset name is required.');
    }
    if (typeof purchaseValue !== 'number' || purchaseValue < 0) {
      throw new Error('purchaseValue must be a number >= 0.');
    }

    this.#id = id;
    this.#name = name.trim();
    this.#purchaseValue = purchaseValue;
    this.#purchaseDate = new Date(purchaseDate);
  }

  // Read-only access from outside (getters, no public fields).
  get id() { return this.#id; }
  get name() { return this.#name; }
  get purchaseValue() { return this.#purchaseValue; }
  get purchaseDate() { return this.#purchaseDate; }

  // A controlled way to change value — still validated.
  set purchaseValue(value) {
    if (typeof value !== 'number' || value < 0) {
      throw new Error('purchaseValue must be a number >= 0.');
    }
    this.#purchaseValue = value;
  }

  // A repository assigns the database id exactly once, after saving.
  // Still encapsulated: you cannot overwrite an existing id.
  assignId(id) {
    if (this.#id !== null) {
      throw new Error('id is already set and cannot be changed.');
    }
    this.#id = id;
  }

  // Shared behaviour every asset inherits for free.
  getAgeInYears() {
    const ms = Date.now() - this.#purchaseDate.getTime();
    return ms / (1000 * 60 * 60 * 24 * 365.25);
  }

  // ----- Abstract methods: subclasses MUST override these -----
  getCategory() {
    throw new Error('getCategory() must be implemented by a subclass.');
  }

  annualMaintenanceCost() {
    throw new Error('annualMaintenanceCost() must be implemented by a subclass.');
  }

  // A "template method": it uses the polymorphic pieces above without
  // knowing which concrete subclass it is working with.
  summary() {
    return {
      id: this.id,
      name: this.name,
      category: this.getCategory(),
      purchaseValue: this.purchaseValue,
      purchaseDate: this.purchaseDate.toISOString().slice(0, 10),
      ageYears: Number(this.getAgeInYears().toFixed(2)),
      annualMaintenance: Number(this.annualMaintenanceCost().toFixed(2)),
    };
  }
}
