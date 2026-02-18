import mongoose, { Document, Model, Schema } from 'mongoose';
import baseModelSchema from './BaseEntity.js';
import type { IBaseEntity } from './BaseEntity.js';

export interface ICourt extends IBaseEntity {
    courtID: string;
    courtName: string;
    location: string;
    courtType: string;
    courtSize: string;
}

const courtSchema = new Schema<ICourt>({
  courtID: { type: String, required: true, unique: true },  
  courtName: { type: String, required: true },
  location: { type: String, required: true },
  courtType: { type: String, required: true },
  courtSize: { type: String, required: true },
});

// Add base fields and methods
courtSchema.add(baseModelSchema);

// Export the model
const Court: Model<ICourt> = mongoose.model<ICourt>('Court', courtSchema);
export default Court;