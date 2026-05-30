import { createClient } from '@supabase/supabase-js';
import { ConfigService } from '@nestjs/config';

export const SupabaseProvider = {
  provide: 'SUPABASE_CLIENT',
  useFactory: (configService: ConfigService) => {
    return createClient(
      configService.get<string>('SUPABASE_URL')!,
      configService.get<string>('SUPABASE_SECRET_KEY')!,
    );
  },
  inject: [ConfigService],
};
