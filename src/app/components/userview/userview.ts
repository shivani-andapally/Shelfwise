import { Component } from '@angular/core';
import { Order } from '../../services/order';
import { Cart } from '../../services/cart';
import Swal from 'sweetalert2'

@Component({
  selector: 'app-userview',
  standalone: false,
  templateUrl: './userview.html',
  styleUrl: './userview.css'
})
export class Userview {
    constructor(private cart:Cart){}

  products:any[]=[]
  cost=0;
  ngOnInit(){
    this.cart.getCartItems().subscribe((res)=>
    this.products=res
    )
    for(let p of this.products){
      this.cost+=parseInt(p.productPrice);
    }
  }

  result:any;
  pro:any;
  deleteProduct(pid:any){
    this.pro=this.products.find(e=>e.productId==pid)
    this.cost-=parseInt(this.pro.productPrice)
    this.result=this.cart.removeItem(pid);
    Swal.fire({
  title: "Item Removed",
  icon: "success",
  draggable: true
});


}    
}
