
import { Model } from "mongoose";
import { User } from "./schemas/user.schema";
import { CreateUserDto } from './dto/user.dto';
import { InjectModel } from "@nestjs/mongoose";
import { ConflictException, Injectable } from '@nestjs/common';

@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) { }

    async createUser(CreateUserDto: CreateUserDto) {

        try {
            const newUser = await this.userModel.create({
                email: CreateUserDto.email,
                password: CreateUserDto.password,
                full_name: CreateUserDto.full_name,
            })
            return newUser

        } catch (error) {

            const DUPLICATE_KEY_CODE = 11000
            const err = error as { code: number }

            if (err.code === DUPLICATE_KEY_CODE) {
                throw new ConflictException("Email already exist")
            }

            throw err
        }

    }

    async findUser(email: string) {
        try {
            const user = await this.userModel.findOne({ email })
            return user
        } catch (error) {
            throw error
        }
    }
}
