const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

async function checkTable() {
    const { data, error } = await supabase
        .from('notes')
        .select('id')
        .limit(1);

    if (error) {
        console.error('Error fetching from notes table:', error);
        if (error.code === '42P01') {
            console.log('--- RELATION DOES NOT EXIST: The notes table is missing! ---');
        }
    } else {
        console.log('Notes table exists and is accessible.');
        console.log('Sample data:', data);
    }
}

checkTable();
