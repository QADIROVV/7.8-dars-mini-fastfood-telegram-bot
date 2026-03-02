import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  user: number;

  @Prop({ required: true, type: Types.ObjectId, ref: 'Product' })
  product: Types.ObjectId;
}

export const OrderSchema = SchemaFactory.createForClass(Order);