import bcrypt from "bcrypt"
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/user.dto';

@Injectable()
export class UserService {
   async createUser(CreateUserDto: CreateUserDto) {

        const hashedPassword = await bcrypt.hash(CreateUserDto.password, 10)
        return {
            ...CreateUserDto,
            password: hashedPassword
        }
    }
}
