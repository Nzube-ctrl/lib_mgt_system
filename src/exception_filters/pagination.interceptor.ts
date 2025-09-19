import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class PaginationInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const page = Number(request.query.page) || 1;
    const limit = Number(request.query.limit) || 10;

    return next.handle().pipe(
      map((data) => {
        if (Array.isArray(data)) {
          const total = data.length;
          const start = (page - 1) * limit;
          const paginatedData = data.slice(start, start + limit);

          return {
            data: paginatedData,
            meta: {
              total,
              page,
              limit,
              lastPage: Math.ceil(total / limit),
            },
          };
        }
        return data;
      }),
    );
  }
}
