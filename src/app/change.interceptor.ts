import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductService } from './services/product.service';

@Injectable()
export class ChangeInterceptor implements HttpInterceptor {

  constructor(private http:ProductService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let modifiedReq = request.clone({
      
    });
    console.log('Intercepted request:', modifiedReq);
    return next.handle(modifiedReq);
  }
}
