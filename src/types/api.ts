// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  count?: number;
}

// User related types
export interface CreateUserRequest {
  name: string;
  email: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
}

// Health check response
export interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  database: 'connected' | 'disconnected';
  uptime: number;
  timestamp: string;
  memory?: NodeJS.MemoryUsage;
  environment?: string;
}

// Error types
export interface ErrorResponse {
  success: false;
  error: string;
  stack?: string;
}
