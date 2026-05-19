import bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt";
import { UserLoginDto } from "./dto/auth.dto";
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/user.dto';
import { ConflictException, Injectable } from '@nestjs/common';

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

    async loginUser(UserLoginDto: UserLoginDto) {

        const user = await this.userService.findUser(UserLoginDto.email)

        if(!user){
            throw new ConflictException("User not found")
        }
        
        const isPasswordMatched = await bcrypt.compare(UserLoginDto.password, user.password)
        
        if(!isPasswordMatched){
            throw new ConflictException("Invalid credentials")
        }

        const payload = { sub: user._id, role: user.role }
        const token = await this.jwtService.signAsync(payload)

        return {
            data: { access_token: token, role: user.role },
            success: true,
            ststus_code: 200,
            message: "Logged in successfully",
        }
    }
}
