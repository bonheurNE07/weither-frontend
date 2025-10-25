import { useQuery } from '@tanstack/react-query'

export function useSensors() {
  return useQuery({
    queryKey: ['sensors'],
    queryFn: async () => {
      const res = await fetch('/api/sensors')
      if (!res.ok) throw new Error('Failed to fetch sensors data')
      console.log(res)
      return res.json()
    },
  })
}