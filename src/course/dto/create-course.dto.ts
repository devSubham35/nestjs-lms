import { IsNotEmpty, IsNumber } from "class-validator"

export class CreateCourseDto {
    @IsNotEmpty()
    title!: string

    @IsNotEmpty()
    description!: string

    @IsNotEmpty()
    level!: string

    @IsNumber()
    @IsNotEmpty()
    price!: number
}
