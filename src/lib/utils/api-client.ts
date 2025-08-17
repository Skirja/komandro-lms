interface FetchOptions extends RequestInit {
  params?: Record<string, string>
  timeout?: number
}

class APIClient {
  private baseURL = process.env.NEXT_PUBLIC_API_URL || '/api'
  private token: string | null = null

  setAuthToken(token: string | null) {
    this.token = token
  }

  private async request<T>(
    endpoint: string, 
    options: FetchOptions = {}
  ): Promise<T> {
    const { params, timeout = 30000, ...init } = options
    
    const url = new URL(`${this.baseURL}${endpoint}`)
    if (params) {
      Object.entries(params).forEach(([k, v]) => 
        url.searchParams.append(k, v)
      )
    }

    const controller = new AbortController()
    const id = setTimeout(() => controller.abort(), timeout)

    try {
      const response = await fetch(url.toString(), {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(this.token && { Authorization: `Bearer ${this.token}` }),
          ...init.headers,
        },
        signal: controller.signal,
      })

      clearTimeout(id)
      
      const data = await response.json()
      if (!response.ok) throw { status: response.status, data }
      
      return data
    } catch (error) {
      clearTimeout(id)
      throw error
    }
  }

  get<T>(endpoint: string, options?: FetchOptions) {
    return this.request<T>(endpoint, { ...options, method: 'GET' })
  }

  post<T>(endpoint: string, body?: any, options?: FetchOptions) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    })
  }

  put<T>(endpoint: string, body?: any, options?: FetchOptions) {
    return this.request<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(body),
    })
  }

  delete<T>(endpoint: string, options?: FetchOptions) {
    return this.request<T>(endpoint, { ...options, method: 'DELETE' })
  }
}

export const apiClient = new APIClient()