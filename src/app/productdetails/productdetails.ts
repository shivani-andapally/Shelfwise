import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../services/product';
import { Cart } from '../services/cart';
import { Order } from '../services/order';
import Swal from 'sweetalert2'

@Component({
  selector: 'app-productdetails',
  standalone: false,
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css'
})
export class Productdetails {
  constructor(private bs: ActivatedRoute, private service: Product, private   Cart: Cart,private order:Order) {

  }
  pid: any; object: any;
  result: any;
  addNow() {
    this.result=this.Cart.addtocart(this.object)
    Swal.fire({
  title: "Added to Cart",
  icon: "success",
  draggable: true
});
  }
  product: any;
  selectproduct(obj: any) {
    this.product = obj;
  }
  user: any; username: any;
  address: any; phone: any;
  productobj: any;
  ordernow() {

    this.productobj = {
      productId: this.product.productId,
      productName: this.product.productName,
      productPrice: this.product.productPrice,
      productImage: this.product.productImage,
      orderedDate:new Date(),
      username: this.username,
      address: this.address,
      phone: this.phone
    }
    this.result =this.order.placeorder(this.productobj);
    console.log(this.result);
    Swal.fire({
  title: "Order Successful",
  icon: "success",
  draggable: true
});


  }
  ngOnInit() {

    if (localStorage.getItem("user") != null) {
      this.user = localStorage.getItem("user");
      this.user = JSON.parse(this.user);
      this.username = this.user.username;
    }


    this.pid = this.bs.snapshot.paramMap.get("id");
    console.log("coming from details " + this.pid);
    this.object = this.service.getProductById(this.pid);
  }
}
