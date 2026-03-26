import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl) throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL')
if (!serviceRoleKey) throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY')

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

const bucket = 'documents'
const userId = crypto.randomUUID()
const path = `${userId}/diagnostic-${Date.now()}.pdf`

// Upload a tiny buffer with the correct content type (storage validates mime types).
const content = Buffer.alloc(1)

const { data, error } = await supabase.storage
  .from(bucket)
  .upload(path, content, {
    contentType: 'application/pdf',
    upsert: true,
  })

if (error) {
  console.error(JSON.stringify({ stage: 'upload', message: error.message }, null, 2))
  process.exit(1)
}

const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(path)

console.log(JSON.stringify({ stage: 'ok', path, url: publicUrlData.publicUrl }, null, 2))

