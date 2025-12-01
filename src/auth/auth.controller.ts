import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { ILoginPayload, IRegisterPayload } from './auth.types';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() body: IRegisterPayload) {
    return this.authService.register(body);
  }

  @Post('login')
  async login(@Body() body: ILoginPayload) {
    return this.authService.login(body);
  }
}
