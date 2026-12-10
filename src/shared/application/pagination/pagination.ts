export interface PageRequest {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  empty: boolean;
  firstElement: boolean;
  lastElement: boolean;
  pageNumber: number;
  total: number;
  totalPages: number;
}

export function toPaginatedResult<T>(params: {
  data: T[];
  total: number;
  page: number;
  limit: number;
}): PaginatedResult<T> {
  const { data, total, page, limit } = params;

  return {
    data,
    total,
    empty: !data.length,
    firstElement: page == 0,
    pageNumber: Math.floor(page / limit) + 1,
    lastElement: total <= page + limit,
    totalPages: Math.ceil(total / limit),
  };
}

export function mapPaginatedResult<T, R>(
  result: PaginatedResult<T>,
  mapper: (item: T) => R,
): PaginatedResult<R> {
  return { ...result, data: result.data.map(mapper) };
}
