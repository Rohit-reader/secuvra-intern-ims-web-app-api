
import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class GlobalErrorInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        return next.handle().pipe(
            catchError((error) => {
                const request = context.switchToHttp().getRequest();
                console.error('--- ERROR DETECTED ---');
                console.error('URL:', request.url);
                console.error('METHOD:', request.method);
                console.error('ERROR:', error);

                if (error instanceof HttpException) {
                    return throwError(() => error);
                }

                return throwError(() => new HttpException('Internal server error', HttpStatus.INTERNAL_SERVER_ERROR));
            }),
        );
    }
}
