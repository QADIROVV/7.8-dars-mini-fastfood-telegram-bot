import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema()
export class User {
  @Prop({ required: true, unique: true })
  telegramId: number;

  @Prop()
  name: string;

  @Prop()
  phone: string;

  @Prop({ type: Object })
  location: { lat: number; lng: number };
}

export const UserSchema = SchemaFactory.createForClass(User);