import { ThisReceiver } from '@angular/compiler';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
private sessiondata: any=null;
  constructor() { }

  setSession(data:any){
  this.sessiondata=data;
  }
   getSession(){
    return this.sessiondata;
   }
   ClearSession(){
    this.sessiondata=null;
   }

}
