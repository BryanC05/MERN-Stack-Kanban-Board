import mongoose, { Schema, Document } from 'mongoose';

export interface IList extends Document {
  title: string;
  boardId: mongoose.Types.ObjectId;
  cards: mongoose.Types.ObjectId[];
}

const ListSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  boardId: { 
    type: Schema.Types.ObjectId, 
    ref: 'Board' 
  },
  cards: [{ 
    type: Schema.Types.ObjectId, 
    ref: 'Card' 
  }]
});

export default mongoose.model<IList>('List', ListSchema);