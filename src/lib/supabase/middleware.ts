import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with users being randomly logged out.

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
     // User is logged in, check if verified
     // Note: email_confirmed_at checks if the email is verified.
     // However, for OAuth it might be different. usually it's set.
     // If you want to FORCE verification:
     const isVerified = user.email_confirmed_at || user.app_metadata.provider !== 'email' 
     
     if (!isVerified && !request.nextUrl.pathname.startsWith('/verify-email') && !request.nextUrl.pathname.startsWith('/auth')) {
         const url = request.nextUrl.clone()
         url.pathname = '/verify-email'
         return NextResponse.redirect(url)
     }
  }

  if (
    !user &&
    !request.nextUrl.pathname.startsWith('/login') &&
    !request.nextUrl.pathname.startsWith('/auth') &&
    !request.nextUrl.pathname.startsWith('/verify-email') && // Allow access to verification page
    request.nextUrl.pathname !== '/'
  ) {
    // no user, potentially redirect to login
    // for now we allow public access to root, but you might want to protect /dashboard
    if (request.nextUrl.pathname.startsWith('/dashboard')) {
       const url = request.nextUrl.clone()
       url.pathname = '/login'
       return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
