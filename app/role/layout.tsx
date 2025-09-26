import { checkUserRole } from "@/lib/utils"

export default function DashboardLayout({
  admin,
  user,
}: {
  admin: React.ReactNode
  user: React.ReactNode
}) {
  const role = checkUserRole()

  console.log('role :>> ', role);

  if (role === 'admin') return <>{admin}</>
  if (role === 'user') return <>{user}</>

  return <div className="p-4 text-red-600">Access Denied</div>
}
