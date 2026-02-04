import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { PassThrough } from 'stream';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-emp-add',
  templateUrl: './emp-add.component.html',
  styleUrls: ['./emp-add.component.css']
})
export class EmpAddComponent implements OnInit {

data: any[] = [];
router: any;
postForm:FormGroup;
  
constructor(private fb: FormBuilder,private ProdSer:ProductService) {
  this.postForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(5)]],
    content: ['', [Validators.required, Validators.maxLength(500)]],
  });
}

onSubmit() {
  if (this.postForm.valid) {
    console.log('Form Submitted', this.postForm.value);
  } else {
    console.log('Form is invalid');
  }
}

  ngOnInit(): void {
    
  }
 addItem(data:any){
    
    this.ProdSer.AddProduect(data).subscribe(
      (result)=>{
        console.log(result);
        this.clear(data);
      }
    );
}
clear(data:any){
  this.clear(this.data)
}
}
