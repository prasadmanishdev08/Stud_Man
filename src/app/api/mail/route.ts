import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'
import { fetchGmailInbox, transformGmailToMail } from '@/lib/gmail'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    if (sessionError || !session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // provider_token is available if user signed in with Google
    const providerToken = session.provider_token

    if (!providerToken) {
      return NextResponse.json({ 
        error: 'Missing Google Provider Token',
        message: 'Please link your Google account to sync mails.' 
      }, { status: 400 })
    }

    const gmailMessages = await fetchGmailInbox(providerToken)
    const transformedMails = gmailMessages.map(transformGmailToMail)

    return NextResponse.json({ mails: transformedMails })
  } catch (error) {
    console.error('Mail API Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
