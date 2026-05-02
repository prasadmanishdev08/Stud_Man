const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkSchema() {
    const { data, error } = await supabase
        .from('social_profiles')
        .select('*')
        .limit(1);

    if (error) {
        console.error('Error fetching from social_profiles:', error);
    } else {
        console.log('Columns in social_profiles:', Object.keys(data[0] || {}));

        // Explicitly check for is_public
        const { data: colData, error: colError } = await supabase.rpc('get_table_columns', { table_name: 'social_profiles' });
        // Since I don't have rpc get_table_columns usually, I'll just try to select is_public
        const { error: publicError } = await supabase.from('social_profiles').select('is_public').limit(1);
        if (publicError) {
            console.log('is_public column MISSING');
        } else {
            console.log('is_public column EXISTS');
        }
    }
}

checkSchema();
