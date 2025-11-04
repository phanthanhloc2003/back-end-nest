export class PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;

  constructor(page: number, limit: number, total: number) {
    this.page = page;
    this.limit = limit;
    this.total = total;
    this.totalPages = Math.ceil(total / limit);
  }
}

export class PaginationResponse<T = any> {
  status: boolean | number;
  message: string;
  data: T[];
  meta: PaginationMeta;

  constructor(
    status: boolean | number,
    message: string,
    data: T[],
    page: number,
    limit: number,
    total: number,
  ) {
    this.status = status;
    this.message = message;
    this.data = data;
    this.meta = new PaginationMeta(page, limit, total);
  }

  static success<T>(
    message: string,
    data: T[],
    page: number,
    limit: number,
    total: number,
  ): PaginationResponse<T> {
    return new PaginationResponse(true, message, data, page, limit, total);
  }
}

