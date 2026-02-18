import mongoose, { Document, Model, Schema, type Number } from 'mongoose';
import baseModelSchema from './BaseEntity.js';
import type { IBaseEntity } from './BaseEntity.js';

export interface IEvent extends IBaseEntity {
   eventID: string;
   title: string;
   description: string;
   date: Date;
   location: string;
   organizerID: string;
   username: string;
}

const eventSchema = new Schema<IEvent>({
   
});

// Add base fields and methods
eventSchema.add(baseModelSchema);

// Export the model
const Event: Model<IEvent> = mongoose.model<IEvent>('Event', eventSchema);
export default Event;