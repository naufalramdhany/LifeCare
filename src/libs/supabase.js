import 'react-native-url-polyfill/auto';

import AsyncStorage
from '@react-native-async-storage/async-storage';

import { createClient }
from '@supabase/supabase-js';

const supabaseUrl =
  'https://udelkivltpndmximgjxb.supabase.co';

const supabaseAnonKey =
  'sb_publishable_4Qp7wsKWR6aNA0Y2IwiLug_8kbsIpNM';

export const supabase =
  createClient(
    supabaseUrl,
    supabaseAnonKey,
    {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    }
  );