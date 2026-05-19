import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { UserLoginDto } from './dto/auth.dto';
import { CreateUserDto } from 'src/user/dto/user.dto';
import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {

    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService
    ) { }

    /// Register the user
    @Post("/register")
    UserRegisterController(@Body() UserRegisterDto: CreateUserDto) {
        return this.authService.registerUser(UserRegisterDto)
    }

    /// Login the user
    @Post("/login")
    UserLoginController(@Body() UserLoginDto: UserLoginDto) {
        return this.authService.loginUser(UserLoginDto)
    }

    /// get protected user profile data
    @UseGuards(AuthGuard)
    @Get("/profile")
    async GetProfileController(@Request() req) {

        const userId = req.user.sub
        const user = this.userService.getUserProfile(userId)

        return user
    }
}
