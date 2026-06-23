import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import 'dotenv/config';

import AssetService from './services/AssetService.js';
import MongoAssetRepository from './repositories/MongoAssetRepository.js';
import InMemoryAssetRepository from './repositories/InMemoryAssetRepository.js';
import StraightLineDepreciation from './strategies/StraightLineDepreciation.js';
import DecliningBalanceDepreciation from './strategies/DecliningBalanceDepreciation.js';
import { EmailNotifier, NullNotifier } from './notifications/notifiers.js';
import createAssetRoutes from './routes/assetRoutes.js';

/**
 * server.js is the COMPOSITION ROOT.
 *
 * This is the one place in the whole app that is allowed to know about
 * concrete classes. It picks the implementations and wires them together,
 * then hands them to the service. Everything below the service depends only
 * on abstractions. This is what makes DIP practical.
 *
 * Flip STORE=memory in your .env to run with no database at all.
 */
async function buildRepository() {
  if (process.env.STORE === 'memory') {
    console.log('Using in-memory store (no database).');
    return new InMemoryAssetRepository();
  }
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/assetvault';
  await mongoose.connect(uri);
  console.log('Connected to MongoDB.');
  return new MongoAssetRepository();
}

function buildDepreciationStrategy() {
  // Choose the policy by config — adding a new one never touches the service.
  if (process.env.DEPRECIATION === 'declining') {
    return new DecliningBalanceDepreciation({ rate: 0.2 });
  }
  return new StraightLineDepreciation({ usefulLifeYears: 10 });
}

async function start() {
  const repository = await buildRepository();
  const depreciation = buildDepreciationStrategy();
  const notifier = process.env.NOTIFY_EMAIL
    ? new EmailNotifier(process.env.NOTIFY_EMAIL)
    : new NullNotifier();

  // Inject everything. The service has no idea what concretions it got.
  const service = new AssetService({ repository, depreciation, notifier });

  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api/assets', createAssetRoutes(service));
  app.get('/api/health', (req, res) => res.json({ ok: true }));

  const port = process.env.PORT || 4000;
  app.listen(port, () => console.log(`API running on http://localhost:${port}`));
}

start().catch((err) => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});
