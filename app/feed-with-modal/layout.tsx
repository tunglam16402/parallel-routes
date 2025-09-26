import Link from "next/link"

export default function FeedLayout({
  children,
  modal,
}: {
  children: React.ReactNode
  modal: React.ReactNode
}) {
  return (
    <div className="min-h-screen">
      <header className="p-4 bg-gray-800 text-white">
        <div className="container mx-auto flex justify-between">
          <Link href="/feed-with-modal" className="font-bold text-lg">
            My Feed
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-4 relative">
        {children}
        {modal} 
      </main>
    </div>
  )
}
