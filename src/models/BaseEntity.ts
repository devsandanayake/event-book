import mongoose, { Document, Schema } from 'mongoose';

export interface IBaseEntity extends Document {
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  toCleanObject(): any;
}

const baseModelSchema = new Schema<IBaseEntity>(
  {
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toObject: {
      virtuals: true,
      transform(_doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.deletedAt;
        return ret;
      },
    },
    toJSON: {
      virtuals: true,
      transform(_doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        delete ret.deletedAt;
        return ret;
      },
    },
  }
);

// Add a properly typed instance method
baseModelSchema.methods['toCleanObject'] = function (this: Document & { toObject: () => any }) {
  return this.toObject();
};

export default baseModelSchema;