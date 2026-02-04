import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { Console } from 'console';

@Component({
  selector: 'app-emp-list',
  templateUrl: './emp-list.component.html',
  styleUrls: ['./emp-list.component.css']
})
export class EmpListComponent implements OnInit {
  data: any[] = [];
  AllProduct:any[] = [];
  router: any;
  Search:any='';

  constructor(private ProdSer: ProductService) { }

  ngOnInit(): void {
    this.GetDataProd();
  }

  GetDataProd(){
    return this.ProdSer.GetProduect().subscribe(
      response => {
        this.data = response;
        this.AllProduct=response;
      },
      error => {
        console.error('Error fetching data:', error);
      }
      );
  }

  FillterProducts(){
    this.data=this.AllProduct.filter(
      (p)=>{
        return p.title.includes(this.Search)
      }
    )
  }
}
