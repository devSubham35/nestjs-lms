import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/user.dto';

@Injectable()
export class AuthService {

    constructor(private readonly userService: UserService){
        this.userService = userService
    }

    async registerUser(UserRegisterDto: CreateUserDto){

        /// 1. check user already exist or not
        /// 2. hash the password
        /// 3. Save into DB
        /// 4. generate jwt token
        /// 5. Send token into response

        const res = await this.userService.createUser(UserRegisterDto)

        return { 
            data: res,
            success: true,
            ststus_code: 201,
            message: "User registered",
         }
    }
}
