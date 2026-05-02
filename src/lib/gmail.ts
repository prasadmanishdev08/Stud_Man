/**
 * Gmail API Utility
 * This utility handles fetching emails from the Gmail API.
 * Requires GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to be configured in Supabase.
 */

export interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  payload: {
    headers: Array<{ name: string; value: string }>
    body: { data: string }
    parts?: Array<{
        mimeType: string
        body: { data: string }
    }>
  }
  internalDate: string
}

export async function fetchGmailInbox(accessToken: string) {
  try {
    const response = await fetch(
      'https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=20&q=label:INBOX',
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )

    if (!response.ok) {
        throw new Error('Failed to fetch Gmail messages')
    }

    const data = await response.json()
    const messages = data.messages || []

    // Fetch details for each message
    const detailPromises = messages.map((msg: { id: string }) => 
        fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}`, {
            headers: { Authorization: `Bearer ${accessToken}` }
        }).then(res => res.json())
    )

    const detailedMessages = await Promise.all(detailPromises)
    return detailedMessages as GmailMessage[]
  } catch (error) {
    console.error('Error fetching Gmail inbox:', error)
    return []
  }
}

export function transformGmailToMail(gmailMsg: GmailMessage) {
    const headers = gmailMsg.payload.headers
    const getHeader = (name: string) => headers.find(h => h.name.toLowerCase() === name.toLowerCase())?.value || ''
    
    // Parse 'From' header: "Name <email@example.com>"
    const fromRaw = getHeader('From')
    const fromMatch = fromRaw.match(/(.*)<(.*)>/)
    const fromName = fromMatch ? fromMatch[1].trim() : fromRaw.split('@')[0]
    const fromEmail = fromMatch ? fromMatch[2].trim() : fromRaw

    return {
        id: gmailMsg.id,
        from: {
            name: fromName || 'Unknown',
            email: fromEmail
        },
        subject: getHeader('Subject') || '(No Subject)',
        snippet: gmailMsg.snippet,
        date: new Date(parseInt(gmailMsg.internalDate)).toISOString(),
        isRead: !gmailMsg.labelIds.includes('UNREAD'),
        isStarred: gmailMsg.labelIds.includes('STARRED'),
        labels: gmailMsg.labelIds.filter(l => !['INBOX', 'UNREAD', 'STARRED', 'CATEGORY_PERSONAL'].includes(l))
    }
}
