import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/user/dto/user.dto';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {
        this.authService = authService
    }

    @Post("/register")
    UserRegisterController(@Body() UserRegisterDto: CreateUserDto) {
        return this.authService.registerUser(UserRegisterDto)
    }
}
