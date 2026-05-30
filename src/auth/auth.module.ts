import { Module } from '@nestjs/common';
import { SupabaseAuthGuard } from './guards/supabase-auth.guard';
import { SupabaseModule } from 'src/supabase/supabase.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [SupabaseModule, UsersModule],
  providers: [SupabaseAuthGuard, AuthService],
  controllers: [AuthController],
  exports: [SupabaseAuthGuard],
})
export class AuthModule {}
