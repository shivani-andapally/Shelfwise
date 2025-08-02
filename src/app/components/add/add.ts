import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../services/product';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add',
  standalone: false,
  templateUrl: './add.html',
  styleUrl: './add.css'
})
export class Add {
  productForm:FormGroup=new FormGroup({});

    constructor(private fb:FormBuilder,private service:Product){
        this.productForm=this.fb.group({
          productId:['',Validators.required],
          productName:['',Validators.required],
          productDescription:['',Validators.required],
          productCategory:['',Validators.required],
          productPrice:['',Validators.required],
          productImage:['',Validators.required]
        })
    }
    result:any;
    submitProduct(){
      console.log(this.productForm.value)
      this.result=   this.service.addProducts(this.productForm.value);
      Swal.fire({
      title: "Book Added Successfully",
      icon: "success",
      draggable: true
    });
    }
}
