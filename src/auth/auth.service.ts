import {
  BadRequestException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject('SUPABASE_CLIENT') private readonly supabase: any,
    private readonly usersService: UsersService,
  ) {}

  async register(dto: RegisterDto) {
    const { data, error } = await this.supabase.auth.signUp({
      email: dto.email,
      password: dto.password,
      options: {
        data: {
          full_name: `${dto.first_name} ${dto.last_name}`,
        },
      },
    });

    if (error) throw new BadRequestException(error.message);

    const supabaseUser = data.user;

    await this.usersService.findOrCreateUser({
      ...supabaseUser,
      user_metadata: {
        ...supabaseUser.user_metadata,
        first_name: dto.first_name,
        last_name: dto.last_name,
      },
      first_name: dto.first_name,
      last_name: dto.last_name,
    });

    return {
      session: data.session,
      user: supabaseUser,
    };
  }

  async login(dto: LoginDto) {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email: dto.email,
      password: dto.password,
    });

    if (error) throw new UnauthorizedException(error.message);

    return {
      session: data.session,
      user: data.user,
    };
  }
}
