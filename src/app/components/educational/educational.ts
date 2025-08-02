import { Component } from '@angular/core';
import { Product } from '../../services/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-educational',
  standalone: false,
  templateUrl: './educational.html',
  styleUrl: './educational.css'
})
export class Educational {
  constructor(private service:Product,private router:Router){}
    myproducts:any;
    opendetails(pid:any){
      console.log(pid);
      this.router.navigateByUrl(`/user/details/${pid}`)
    }
    ngOnInit(){
        this.service.getProducts().subscribe((data)=>{
          this.myproducts=data;
          console.log(this.myproducts)
        })
    }
}
