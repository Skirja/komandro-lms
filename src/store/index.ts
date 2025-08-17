import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import { apiClient } from '@/lib/utils/api-client'

// Restore token on init
if (typeof window !== 'undefined') {
  const token = localStorage.getItem('auth_token')
  if (token) apiClient.setAuthToken(token)
}

export const useStore = create()(
  devtools(
    persist(
      (...a) => ({
        // Store slices will be added here
      }),
      {
        name: 'app-store',
        partialize: (state) => ({ 
          // Add persistent state properties here
        }),
      }
    )
  )
)