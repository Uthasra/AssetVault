import { Router } from 'express';
import AssetFactory from '../domain/AssetFactory.js';

/**
 * Routes are deliberately THIN (SRP again). Their only job is to translate
 * HTTP <-> service calls. No business logic lives here. The service is passed
 * in (dependency injection) rather than imported, so routes don't decide which
 * concrete service they get.
 */
export default function createAssetRoutes(service) {
  const router = Router();

  router.get('/types', (req, res) => {
    res.json(AssetFactory.supportedTypes());
  });

  router.get('/', async (req, res) => {
    try {
      res.json(await service.listAssets());
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const { type, ...props } = req.body;
      const created = await service.registerAsset(type, props);
      res.status(201).json(created);
    } catch (err) {
      // Validation errors from the domain layer surface as 400s.
      res.status(400).json({ error: err.message });
    }
  });

  return router;
}
