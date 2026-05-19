import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/auth.dto';
import { CreateUserDto } from 'src/user/dto/user.dto';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    constructor(
        private readonly authService: AuthService
    ) {}

    /// Register the user
    @Post("/register")
    UserRegisterController(@Body() UserRegisterDto: CreateUserDto) {
        return this.authService.registerUser(UserRegisterDto)
    }

    /// login the user
    @Post("/login")
    UserLoginController(@Body() UserLoginDto: UserLoginDto){
        return this.authService.loginUser(UserLoginDto)
    }
}
