import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Cart } from '../../services/cart';

@Component({
  selector: 'app-userhome',
  standalone: false,
  templateUrl: './userhome.html',
  styleUrl: './userhome.css'
})
export class Userhome {
  // constructor(private r:Router ){}
  // ngOnInit(){
  //   if (localStorage.getItem("loggedin")){
  //     this.r.navigateByUrl("")
  //   }
  // }
  len=0;
  constructor(private cart:Cart){}
  ngDoCheck(){
    this.len=this.cart.getCartLength();
  }
}
