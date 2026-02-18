import mongoose, { Model, Schema } from 'mongoose';
import baseModelSchema from './BaseEntity.js';
import type { IBaseEntity } from './BaseEntity.js';

export interface IBooking extends IBaseEntity {
    bookingID: string;
    userID: string;
    courtID: string;
    startTime: Date;
    endTime: Date;
}

const bookingSchema = new Schema<IBooking>({
    bookingID: { type: String, required: true, unique: true },
    userID: { type: String, required: true },
    courtID: { type: String, required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
});

// Add base fields and methods
bookingSchema.add(baseModelSchema);

// Export the model
const Booking: Model<IBooking> = mongoose.model<IBooking>('Booking', bookingSchema);
export default Booking;