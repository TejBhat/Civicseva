// Standard wrapper every backend response comes in
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

// For paginated list endpoints
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  message: string;
  meta: {
    total: number;
    page: number;
    limit: number;
    hasNextPage: boolean;
  };
}

// Shape of an API error
export interface ApiError {
  success: false;
  message: string;
  statusCode: number;
  errors?: Record<string, string>;
}