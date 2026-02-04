import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ProductService {
 private apiurl='https://fakestoreapi.com/products';

  constructor(private http:HttpClient) { }

  httpOptions={
    headers:new HttpHeaders({
      "Content-type":"application/json"
    })
  }

  GetProduect():Observable<any>{
    return this.http.get(this.apiurl)
  }

  AddProduect(data:any):Observable<any>{
    return this.http.post(this.apiurl,data, this.httpOptions)
  }
}
