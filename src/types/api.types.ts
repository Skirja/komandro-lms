// Common API response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: {
    message: string
  }
}

export interface ApiError {
  status: number
  data: {
    success: false
    error: {
      message: string
    }
  }
}