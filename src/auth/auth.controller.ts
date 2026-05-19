import { AuthService } from './auth.service';
import { UserRegisterDto } from './authTypes.dto';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {
        this.authService = authService
    }

    @Post("/register")
    UserRegisterController(@Body() UserRegisterDto: UserRegisterDto) {
        return this.authService.registerUser(UserRegisterDto)
    }
}
