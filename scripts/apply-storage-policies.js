#!/usr/bin/env node
/**
 * Sets up the Supabase storage bucket and RLS policies for document uploads.
 *
 * Prerequisites — add to .env.local:
 *   SUPABASE_SERVICE_ROLE_KEY  → Supabase Dashboard → Settings → API → service_role key
 *   SUPABASE_ACCESS_TOKEN      → https://supabase.com/dashboard/account/tokens (optional, for SQL policies)
 *
 * Usage:
 *   node scripts/apply-storage-policies.js
 */

require('dotenv').config({ path: '.env.local' })
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
const accessToken = process.env.SUPABASE_ACCESS_TOKEN

if (!supabaseUrl || !serviceRoleKey) {
  console.error('\n❌ Missing environment variables.\n')
  if (!supabaseUrl) console.error('  NEXT_PUBLIC_SUPABASE_URL not set in .env.local')
  if (!serviceRoleKey) {
    console.error('  SUPABASE_SERVICE_ROLE_KEY not set in .env.local')
    console.error('\nHow to get it:')
    console.error('  1. Go to https://supabase.com/dashboard')
    console.error('  2. Select your project')
    console.error('  3. Settings → API → service_role (secret key)')
    console.error('  4. Add to .env.local: SUPABASE_SERVICE_ROLE_KEY=your_key\n')
  }
  process.exit(1)
}

const projectRef = supabaseUrl.match(/https:\/\/([^.]+)\.supabase\.co/)?.[1]
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
})

const STORAGE_POLICIES_SQL = `
-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Users can upload own documents" ON storage.objects;
DROP POLICY IF EXISTS "Documents are publicly readable" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own documents" ON storage.objects;

-- Allow authenticated users to upload to their own folder
CREATE POLICY "Users can upload own documents"
ON storage.objects FOR INSERT
WITH CHECK (
  bucket_id = 'documents'
  AND auth.role() = 'authenticated'
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow public read access
CREATE POLICY "Documents are publicly readable"
ON storage.objects FOR SELECT
USING (bucket_id = 'documents');

-- Allow users to delete their own files
CREATE POLICY "Users can delete own documents"
ON storage.objects FOR DELETE
USING (
  bucket_id = 'documents'
  AND auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to overwrite their own files (upsert)
CREATE POLICY "Users can update own documents"
ON storage.objects FOR UPDATE
USING (
  bucket_id = 'documents'
  AND auth.uid()::text = (storage.foldername(name))[1]
);
`

async function applyPoliciesViaManagementAPI() {
  if (!accessToken || !projectRef) return false

  console.log('   Trying Supabase Management API...')
  const res = await fetch(`https://api.supabase.com/v1/projects/${projectRef}/database/query`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: STORAGE_POLICIES_SQL }),
  })

  if (!res.ok) {
    const err = await res.text()
    console.log(`   Management API failed (${res.status}): ${err.substring(0, 100)}`)
    return false
  }

  console.log('   ✅ Policies applied via Management API!')
  return true
}

async function run() {
  console.log('\n🔧 Geradoc Storage Setup\n')

  // Step 1: Create bucket
  console.log('Step 1: Creating storage bucket "documents"...')
  const { error: bucketError } = await supabase.storage.createBucket('documents', {
    public: true,
    fileSizeLimit: 52428800,
    allowedMimeTypes: [
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/pdf',
    ],
  })

  if (bucketError && !bucketError.message?.toLowerCase().includes('already exists')) {
    console.error('❌ Bucket creation failed:', bucketError.message)
    process.exit(1)
  }
  console.log(bucketError ? '   Bucket already exists ✓' : '   ✅ Bucket created.')

  // Step 2: Apply storage RLS policies
  console.log('\nStep 2: Applying storage RLS policies...')

  const applied = await applyPoliciesViaManagementAPI()

  if (!applied) {
    console.log('   ⚠️  Could not apply policies automatically.')
    console.log('\n   ╔═══════════════════════════════════════════════════════╗')
    console.log('   ║  Run this SQL manually in Supabase SQL Editor:       ║')
    console.log('   ║  Supabase Dashboard → SQL Editor → New Query         ║')
    console.log('   ║  Paste and run: scripts/setup-storage.sql            ║')
    console.log('   ╚═══════════════════════════════════════════════════════╝')
    console.log('\n   (Optionally add SUPABASE_ACCESS_TOKEN to .env.local for auto-apply)')
  }

  // Step 3: Verify bucket
  console.log('\nStep 3: Verifying setup...')
  const { data: buckets } = await supabase.storage.listBuckets()
  const docsBucket = buckets?.find(b => b.id === 'documents')
  console.log(docsBucket
    ? `   ✅ Bucket "documents" (public: ${docsBucket.public})`
    : '   ⚠️  Bucket not found — manual setup may be needed'
  )

  console.log('\n✅ Setup complete! Restart your dev server: npm run dev\n')
}

run().catch(err => {
  console.error('\n❌ Fatal error:', err.message)
  process.exit(1)
})
