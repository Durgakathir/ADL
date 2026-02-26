import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'https://zufoqojqfatzhijbwtfr.supabase.co';
const supabaseKey = 'sb_publishable_PfNbGkDwd1LhDSwPi0gNmQ_9c1rt_PA';

export const supabase = createClient(supabaseUrl, supabaseKey);