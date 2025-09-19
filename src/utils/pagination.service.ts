import { Injectable } from '@nestjs/common';
import { PaginatedResult } from './pagination.interface';

@Injectable()
export class PaginationService {
  async paginate<T>(
    repo: any,
    page = 1,
    limit = 10,
    options?: {
      sort?: string;
      order?: 'ASC' | 'DESC';
      filters?: Record<string, any>;
    },
  ): Promise<PaginatedResult<T>> {
    const safeFilters = { ...(options?.filters || {}) };

    //removing keys that are not real entity columns
    delete safeFilters.page;
    delete safeFilters.limit;
    delete safeFilters.sort;
    delete safeFilters.order;

    const [data, total] = await repo.findAndCount({
      where: safeFilters,
      order: options?.sort ? { [options.sort]: options.order || 'ASC' } : {},
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        lastPage: Math.ceil(total / limit),
        sort: options?.sort,
        order: options?.order,
        filters: safeFilters,
      },
    };
  }
}
