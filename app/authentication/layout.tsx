'use client'

import { useSelectedLayoutSegment } from 'next/navigation'
import Link from 'next/link'

export default function RootLayout({
  children,
  auth,
  
}: {
  children: React.ReactNode
  auth: React.ReactNode
}) {
  const authSegment = useSelectedLayoutSegment('auth')

  console.log('segment :>> ', authSegment);

  return (
    <div>
        <header className="flex gap-4 mb-4">
          <Link href="/authentication">Home</Link>
          <Link href="/authentication/login">Login</Link>
          <Link href="/authentication/register">Register</Link>
        </header>

        <div className="mb-4">
          <strong>Active Auth Segment:</strong>
          <span className="text-blue-600">{authSegment ?? 'None'}</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="border p-4">
            <h2>Main Content</h2>
            {children}
          </div>

          <div className="border p-4">
            <h2>Auth Slot</h2>
            {auth}
          </div>
        </div>
    </div>
  )
}
