import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoadingService } from 'src/app/common/service/loading.service';

export class AuthInterceptor implements HttpInterceptor {
  constructor(private readonly loadingService: LoadingService) {}
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      tap(() => {
        setTimeout(() => {
          this.loadingService.isLoading.next(true);
        }, 100);
      })
    );
  }
}
