import { Router } from 'express';
import * as contactController from '../controllers/contactController.js';

const router = Router();

router.param('id', (req, res, next, id) => {
  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }

  next();
});

router.get('/', contactController.list);
router.post('/', contactController.create);
router.patch('/:id', contactController.update);
router.delete('/:id', contactController.remove);

export default router;
