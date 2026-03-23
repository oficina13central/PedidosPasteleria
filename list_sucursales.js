const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://kmzsxrhfkppnyxukwygf.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImttenN4cmhma3Bwbnl4dWt3eWdmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDEwNzM3MiwiZXhwIjoyMDg5NjgzMzcyfQ.rUMtlqNTA8Z-nyYcp5TzlyLo1Rvy_0JSbboEUhWQ1pg';

const supabase = createClient(supabaseUrl, supabaseKey);

async function listSucursales() {
  const { data, error } = await supabase.from('sucursales').select('*');
  if (error) {
    console.error("Error:", error.message);
  } else {
    console.log(JSON.stringify(data, null, 2));
  }
}

listSucursales();
