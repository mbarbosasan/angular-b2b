import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const reqClone = req.clone({
    setHeaders: {
      'Authorization': 'Bearer ey1726317263718623'
    }
  });
  return next(reqClone);
};