import { Injectable } from '@nestjs/common';
import { UserRegisterDto } from './authTypes.dto';

@Injectable()
export class AuthService {
    registerUser(UserRegisterDto: UserRegisterDto){

        /// 1. check user already exist or not
        /// 2. hash the password
        /// 3. Save into DB
        /// 4. generate jwt token
        /// 5. Send token into response

        return { 
            success: true,
            ststus_code: 201,
            data: UserRegisterDto,
            message: "User registered",
         }
    }
}
