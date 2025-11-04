export class ApiResponse<T = any> {
  status: boolean | number;
  message: string;
  data?: T;

  constructor(status: boolean | number, message: string, data?: T) {
    this.status = status;
    this.message = message;
    this.data = data;
  }

  static success<T>(message: string, data?: T): ApiResponse<T> {
    return new ApiResponse(true, message, data);
  }

  static error(message: string, status: number = 400): ApiResponse {
    return new ApiResponse(status, message);
  }

  static created<T>(message: string, data?: T): ApiResponse<T> {
    return new ApiResponse(201, message, data);
  }
}

