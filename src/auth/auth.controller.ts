import { Body, Controller,Post, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from 'src/DTO/registerUser.dto';
import { UserLoginDto } from 'src/DTO/user.login.dto';

// http:localhost:3000/api/auth
@Controller('auth')
export class AuthController {
    constructor(private authService:AuthService){}

    @Post('register')
    registration(@Body(ValidationPipe) regDTO:RegisterUserDto){
        return this.authService.registerUser(regDTO);
    }

    @Post('Login')
    signin(@Body(ValidationPipe) loginDTO:UserLoginDto){
        return this.authService.loginUser(loginDTO);
    }
}
