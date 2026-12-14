import mongoose, { Schema, Types } from "mongoose";
import { ITask, TASK_CATEGORIES } from "../types";

export interface ITaskDocument extends Omit<ITask, 'userId'> {
    _id: Types.ObjectId;
    userId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
    deletedAt?: Date | null;
}

const TaskSchema = new Schema<ITaskDocument>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        trim: true
    },
    dueDate: {
        type: Date
    },
    category: {
        type: String,
        enum: TASK_CATEGORIES,
        required: true
    },
    completed: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    },
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, { timestamps: true });

TaskSchema.index({ userId: 1, deletedAt: 1, createdAt: -1 });

const Task = mongoose.model<ITaskDocument>('Task', TaskSchema);

export default Task;