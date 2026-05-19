import { ROLE } from '../user.types';
import { HydratedDocument } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type userDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
    @Prop()
    full_name!: string;

    @Prop({ required: true, unique: true })
    email!: string;

    @Prop({ required: true })
    password!: string;

    @Prop({ default: ROLE.STUDENT })
    role!: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
