export async function pause(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

export function checkUserRole(): 'admin' | 'user' | null {
  const random = Math.random()
  if (random > 0.6) return 'admin'
  if (random > 0.3) return 'user'
  return null
}