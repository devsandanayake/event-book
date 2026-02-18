import mongoose, { Document, Model, Schema } from 'mongoose';
import baseModelSchema from './BaseEntity.js';
import type { IBaseEntity } from './BaseEntity.js';

export interface IUser extends IBaseEntity {
  name: string;
  email: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
});

// Add base fields and methods
userSchema.add(baseModelSchema);

// Export the model
const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);
export default User;