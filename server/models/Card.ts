import mongoose, { Schema, Document } from 'mongoose';

export interface ICard extends Document {
  title: string;
  description?: string; 
  priority: 'Low' | 'Medium' | 'High';
  listId: mongoose.Types.ObjectId;
}

const CardSchema: Schema = new Schema({
  title: { 
    type: String, 
    required: true 
  },
  description: { 
    type: String 
  },
  priority: { 
    type: String, 
    enum: ['Low', 'Medium', 'High'], 
    default: 'Low' 
  },
  listId: { 
    type: Schema.Types.ObjectId, 
    ref: 'List' 
  }
});

export default mongoose.model<ICard>('Card', CardSchema);