import createMiddleware from 'next-intl/middleware'
import { routing } from './lib/routing'

export default createMiddleware(routing)

export const config = {
  // Match all paths except admin, api, and static files
  matcher: ['/((?!admin|api|_next|_vercel|.*\\..*).*)'],
}
