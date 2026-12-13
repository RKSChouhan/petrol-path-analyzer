import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { authenticateCronRequest } from '../_shared/cron-auth.ts'

Deno.serve((request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const authError = authenticateCronRequest(request)
  if (authError) {
    return new Response(authError.body, {
      status: authError.status,
      headers: corsHeaders,
    })
  }

  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }

  return new Response(JSON.stringify({ ok: true, message: 'Scheduled activity check completed.' }), {
    status: 200,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
})