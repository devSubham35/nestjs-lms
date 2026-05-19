import bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt";
import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/user.dto';

@Injectable()
export class AuthService {

    constructor(
        private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ) { }

    async registerUser(CreateUserDto: CreateUserDto) {

        const hashedPassword = await bcrypt.hash(CreateUserDto.password, 10)

        const res = await this.userService.createUser({
            ...CreateUserDto,
            password: hashedPassword
        })

        const payload = { sub: res._id }
        const token = await this.jwtService.signAsync(payload)

        return {
            data: { access_token: token },
            success: true,
            ststus_code: 201,
            message: "User registered successfully",
        }
    }
}
