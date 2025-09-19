import { PaginatedResult } from './pagination.interface';

export async function paginate<T>(
  query: any, // could be a DB model, query builder, etc.
  page: number,
  limit: number,
  fetcher: (query: any, page: number, limit: number) => Promise<[T[], number]>,
): Promise<PaginatedResult<T>> {
  const [data, total] = await fetcher(query, page, limit);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      lastPage: Math.ceil(total / limit),
    },
  };
}

// Here, fetcher is a function you provide for each DB technology (Mongoose, Sequelize, TypeORM).
