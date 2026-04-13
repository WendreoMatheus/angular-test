import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, tap } from 'rxjs';

// Simple HTTP cache
const cache = new Map<string, HttpResponse<unknown>>();

export const cacheInterceptor: HttpInterceptorFn = (req, next) => {
  // Only cache GET requests
  if (req.method !== 'GET') {
    // INTENTIONAL: Does NOT invalidate cache on POST/PUT/DELETE
    return next(req);
  }

  const cached = cache.get(req.urlWithParams);
  if (cached) {
    // INTENTIONAL: No TTL -- cached forever until page reload
    return of(cached.clone());
  }

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        cache.set(req.urlWithParams, event.clone());
      }
    })
  );
};
