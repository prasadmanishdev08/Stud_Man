const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSocials() {
    const { data, error } = await supabase
        .from('social_profiles')
        .select('*');

    if (error) {
        console.error('Error fetching socials:', error);
    } else {
        console.log('Social profiles in database:');
        console.log(JSON.stringify(data, null, 2));
    }
}

checkSocials();
