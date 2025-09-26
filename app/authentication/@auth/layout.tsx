import Link from 'next/link'
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav>
        <Link href="/authentication/login">Login</Link>
        <Link href="/authentication/register">Register</Link>
      </nav>
      <div className='bg-red'>{children}</div>
    </>
  )
}