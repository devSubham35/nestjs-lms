import { HydratedDocument } from 'mongoose';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type courseDocument = HydratedDocument<Course>;

@Schema({ timestamps: true })
export class Course {
    @Prop({ required: true })
    title!: string;

    @Prop({ required: true })
    description!: string;

    @Prop()
    level!: string;

    @Prop({ required: true, default: 0 })
    price!: number;

    @Prop({ default: false })
    isDeleted!: boolean;
}

export const CourseSchema = SchemaFactory.createForClass(Course);
