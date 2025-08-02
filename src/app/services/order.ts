import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Order {
    order:any[]=[]
    placeorder(obj:any){
      
      this.order.push(obj);
      //console.table(this.order)

      return "order placed successfully"
    }
    getAllOrders(){
      console.log(this.order)
      return of(this.order);
    }
    getOrderByUsername(uname:any){
      console.log(uname)
      console.log(this.order)
      return of(this.order.filter(e=>e.username==uname));
    }
}
