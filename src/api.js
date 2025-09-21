import { createClient } from '@supabase/supabase-js'

// Replace with your Supabase project info
const supabaseUrl = 'https://kifdcifcfoozlndneoej.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtpZmRjaWZjZm9vemxuZG5lb2VqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg0NDQ0NTEsImV4cCI6MjA3NDAyMDQ1MX0.2BLPlqbGbdSh1eAUrO1A46N8amr0FHcV_X_urJV05zM' // use service role or anon key if you want client side
export const supabase = createClient(supabaseUrl, supabaseKey)
