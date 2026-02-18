import mongoose, { Document, Model, Schema, type Number } from 'mongoose';
import baseModelSchema from './BaseEntity.js';
import type { IBaseEntity } from './BaseEntity.js';

export interface IUser extends IBaseEntity {
  username: string;
  firstName: string;
  lastName: string;
  phoneNumber: Number;
  email: string;
}

const userSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phoneNumber: { type: Number, required: true },
  email: { type: String, required: true, unique: true },
});

// Add base fields and methods
userSchema.add(baseModelSchema);

// Export the model
const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);
export default User;