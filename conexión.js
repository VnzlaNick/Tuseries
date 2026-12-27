import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://eddiusukjqbvzlzuxhja.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_th_Hmh4WBIhcnYs6VBeOBQ_TKE-JHJ3';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  }
);
