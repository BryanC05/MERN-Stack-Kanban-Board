import { Request, Response } from 'express';
import Board from '../models/Board.ts';
import List from '../models/List.ts';
import Card from '../models/Card.ts';

export const createBoard = async (req: Request, res: Response) => {
  try {
    const { title, ownerId } = req.body;
    const newBoard = await Board.create({ title, owner: ownerId, lists: [] });
    res.status(201).json(newBoard);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getBoard = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const board = await Board.findById(id).populate({
      path: 'lists',
      populate: {
        path: 'cards',
        model: 'Card'
      }
    });

    if (!board) {
      res.status(404).json({ message: 'Board not found' });
      return;
    }

    res.json(board);
  } catch (error: any) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

export const createList = async (req: Request, res: Response) => {
  try {
    const { title, boardId } = req.body;

    const newList = await List.create({
      title,
      boardId,
      cards: []
    });

    await Board.findByIdAndUpdate(boardId, {
      $push: { lists: newList._id } 
    });

    res.status(201).json(newList);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createCard = async (req: Request, res: Response) => {
  try {
    const { title, listId, boardId } = req.body;

    const newCard = await Card.create({
      title,
      listId,
      priority: 'Low'
    });

    await List.findByIdAndUpdate(listId, {
      $push: { cards: newCard._id }
    });

    res.status(201).json(newCard);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateListOrder = async (req: Request, res: Response) => {
  try {
    const { listId } = req.params;
    const { cardIds } = req.body;

    await List.findByIdAndUpdate(listId, { cards: cardIds });

    res.status(200).json({ message: 'Order updated' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCard = async (req: Request, res: Response) => {
  try {
    const { listId, cardId } = req.params;
    await Card.findByIdAndDelete(cardId);
    await List.findByIdAndUpdate(listId, {
      $pull: { cards: cardId } 
    });

    res.status(200).json({ message: 'Card deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteList = async (req: Request, res: Response) => {
  try {
    const { boardId, listId } = req.params;
    await List.findByIdAndDelete(listId);
    await Board.findByIdAndUpdate(boardId, {
      $pull: { lists: listId }
    });
    await Card.deleteMany({ listId: listId });

    res.status(200).json({ message: 'List deleted' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

