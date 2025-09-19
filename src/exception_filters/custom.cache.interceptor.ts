import { CacheInterceptor } from '@nestjs/cache-manager';
import { Injectable, ExecutionContext } from '@nestjs/common';

@Injectable()
export class CustomCacheInterceptor extends CacheInterceptor {
  protected trackBy(context: ExecutionContext): string | undefined {
    const request = context.switchToHttp().getRequest();
    const defaultKey = `${request.method}-${request.url}`;
    if (request.user?.id) {
      return `user:${request.user.id}:${defaultKey}`;
    }
    if (request.query.category) {
      return `category:${request.query.category}:${defaultKey}`;
    }
    return defaultKey;
  }
}
