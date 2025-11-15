import express from 'express';
import createItem from '../controllers/Items/createItem.js';
import { validateJWT } from '../middleware/validateToken.js';
import getAllItems from '../controllers/Items/getAllItems.js';
import getItemById from '../controllers/Items/getItemById.js';
import updateItem from '../controllers/Items/updateItem.js';
import deleteItem from '../controllers/Items/deleteItem.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Accept up to 5 images under field name 'img'
router.post('/newItem', validateJWT, upload.array('img', 5), createItem);

router.get('/:id', getItemById);
router.get('/', getAllItems);
router.put('/update/:id', validateJWT, updateItem);
router.delete('/delete/:id', deleteItem);

export default router;
