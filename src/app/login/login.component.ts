import { Component, OnInit } from '@angular/core';
import { SessionService } from '../session.service';
import { Router, RouterLink } from '@angular/router';
import { log } from 'console';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  session: any = {
    User: "",
    Password: ""
  };
    
  constructor(private sessionservice:SessionService, private router: Router) { }

  ngOnInit(): void {
  }
  
  login(session:any){
    this.sessionservice.setSession(session);
      this.session=this.sessionservice.getSession();
    if (!this.session.User && !this.session.Password) {
      console.log('Login failed!'); // Handle login failure
    } else {
      this.router.navigate(['/EmpList']); // Redirect to home component
    }
  }

  logout(){
    this.sessionservice.ClearSession();
    this.session=null;
  }
}
