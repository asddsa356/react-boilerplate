/** Generic API response wrapper — matches typical REST API patterns */
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

/** Paginated response for list endpoints */
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    perPage: number;
    lastPage: number;
  };
}

/** Standard API error shape */
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}
