import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose';
import {Types} from 'mongoose'
@Schema({ timestamps: true })
export class Todo {
  @Prop({ required: true })
  title: string;

  @Prop({ 
    required: true, 
    enum: ['low', 'high'], 
    default: 'low' 
  })
  priority: string;

  @Prop({ type: Date, required: true })
  proposedCompletionDate: Date;

  @Prop({ default: false })
  complete: boolean;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  Owner: Types.ObjectId;
}

export type TodoDocument = Todo & Document
export const TodoSchema = SchemaFactory.createForClass(Todo)