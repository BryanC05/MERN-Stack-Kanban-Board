import { createBoard, getBoard, createList, createCard, updateListOrder, deleteCard, deleteList } from '../controllers/boardController.js';
import express from 'express';

const router = express.Router();

router.post('/', createBoard);
router.get('/:id', getBoard);
router.put('/lists/:listId/cards', updateListOrder);

router.post('/:id/lists', createList);
router.post('/:listId/cards', createCard);
router.delete('/:listId/cards/:cardId', deleteCard);
router.delete('/:boardId/lists/:listId', deleteList);

export default router;