import { Component } from '@angular/core';
import { Order } from '../../services/order';

@Component({
  selector: 'app-myorder',
  standalone: false,
  templateUrl: './myorder.html',
  styleUrl: './myorder.css'
})
export class Myorder {
    constructor(private orderService:Order){}
      products:any;user:any;username:any;
      ngOnInit(){
          this.user=localStorage.getItem("user");
          this.user=JSON.parse(this.user);
          this.username=this.user.username;
          console.log(this.username)
          this.orderService.getOrderByUsername(this.username).subscribe((res)=>{
              this.products=res;
              console.log(this.products)
          })
      }
}
