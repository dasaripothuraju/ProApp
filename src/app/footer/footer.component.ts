import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  Search:any="";
  name:string="Raju";
  address:string="5-165, Tailam Ramalayam";
  Salary:string="200";

 
  constructor() { }

  ngOnInit(): void {}
  
}
