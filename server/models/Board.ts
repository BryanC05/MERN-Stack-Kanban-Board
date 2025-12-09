import mongoose, { Schema, Document } from 'mongoose';

export interface IBoard extends Document {
  title: string;
  owner: mongoose.Types.ObjectId;
  lists: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const BoardSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  owner: { 
    type: Schema.Types.ObjectId, 
    ref: 'User' 
  },
  lists: [{ 
    type: Schema.Types.ObjectId, 
    ref: 'List' 
  }] 
}, { timestamps: true });

export default mongoose.model<IBoard>('Board', BoardSchema);