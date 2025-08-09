import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface StandardResponse<T> {
  status: 'success';
  message: string | null;
  data: T;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StandardResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<StandardResponse<T>> {
    return next.handle().pipe(
      map((data: any) => {
        const message = typeof data === 'object' && data?.message ? data.message : null;
        const payload = typeof data === 'object' && data?.data !== undefined ? data.data : data;
        return { status: 'success', message, data: payload };
      }),
    );
  }
}


