/**
 * demo.js — run the whole domain layer with NO database and NO web server.
 *
 *   node src/examples/demo.js
 *
 * This is the fastest way to SEE the OOP + SOLID concepts working.
 */
import AssetService from '../services/AssetService.js';
import InMemoryAssetRepository from '../repositories/InMemoryAssetRepository.js';
import StraightLineDepreciation from '../strategies/StraightLineDepreciation.js';
import DecliningBalanceDepreciation from '../strategies/DecliningBalanceDepreciation.js';
import { EmailNotifier } from '../notifications/notifiers.js';
import Asset from '../domain/Asset.js';

async function main() {
  // ---- DIP in one place: we choose the concrete pieces here and inject them.
  const service = new AssetService({
    repository: new InMemoryAssetRepository(),
    depreciation: new StraightLineDepreciation({ usefulLifeYears: 10 }),
    notifier: new EmailNotifier('owner@example.com'),
  });

  // ---- Register a few different asset TYPES through the same API.
  await service.registerAsset('real_estate', {
    name: 'Downtown Office',
    purchaseValue: 500000,
    purchaseDate: '2020-01-01',
    address: '12 Main St',
    squareMeters: 220,
  });
  await service.registerAsset('vehicle', {
    name: 'Delivery Van',
    purchaseValue: 40000,
    purchaseDate: '2022-06-15',
    mileageKm: 60000,
  });
  await service.registerAsset('equipment', {
    name: 'CNC Machine',
    purchaseValue: 80000,
    purchaseDate: '2021-03-10',
    warrantyMonths: 24,
  });

  // ---- POLYMORPHISM: one loop, three different types, type-specific results.
  console.log('\n=== Asset register (straight-line depreciation) ===');
  console.table(await service.listAssets());

  // ---- OCP + DIP: swap the depreciation policy WITHOUT touching any class.
  const service2 = new AssetService({
    repository: service.repository, // reuse the same stored data
    depreciation: new DecliningBalanceDepreciation({ rate: 0.25 }),
    notifier: new EmailNotifier('owner@example.com'),
  });
  console.log('\n=== Same assets (declining-balance depreciation) ===');
  console.table(await service2.listAssets());

  // ---- ENCAPSULATION: the object refuses invalid data.
  console.log('\n=== Encapsulation guard ===');
  try {
    await service.registerAsset('vehicle', {
      name: 'Broken',
      purchaseValue: -100, // not allowed
      purchaseDate: '2023-01-01',
      mileageKm: 1000,
    });
  } catch (err) {
    console.log('Rejected as expected:', err.message);
  }

  // ---- ABSTRACTION: you cannot instantiate the abstract base directly.
  try {
    // eslint-disable-next-line no-new
    new Asset({ name: 'x', purchaseValue: 1, purchaseDate: '2020-01-01' });
  } catch (err) {
    console.log('Abstract base blocked:', err.message);
  }
}

main();
