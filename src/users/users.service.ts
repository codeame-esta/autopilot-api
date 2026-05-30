import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(@Inject('SUPABASE_CLIENT') private readonly supabase: any) {}
  async findOrCreateUser(supabaseUser: any) {
    const email = supabaseUser.email;

    const { data: existing } = await this.supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (existing) return existing;

    const { data: newUser, error } = await this.supabase
      .from('users')
      .insert([
        {
          email,
          first_name:
            supabaseUser.first_name ||
            supabaseUser.user_metadata?.first_name ||
            supabaseUser.user_metadata?.full_name ||
            '',
          last_name:
            supabaseUser.last_name ||
            supabaseUser.user_metadata?.last_name ||
            '',
          profile_picture: supabaseUser.user_metadata?.avatar_url || '',
          password: null,
        },
      ])
      .select()
      .single();

    if (error) throw error;

    return newUser;
  }
}
