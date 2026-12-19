
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://begqgoksngqvoforgowe.supabase.co';

const SUPABASE_KEY = 'sb_publishable_L__6PTi9hdoxdK46FAid0A_EXBV82Je';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log('TRICKS PLAY - Cliente Supabase inicializado');
