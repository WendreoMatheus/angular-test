import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, of } from 'rxjs';

// [C2] INTENTIONAL: Swallows all HTTP errors silently, returns null
// Downstream code receives null and may crash or behave unexpectedly
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      console.log('HTTP Error:', error.status);
      // INTENTIONAL: silently swallows error and returns null
      return of(null as any);
    })
  );
};
