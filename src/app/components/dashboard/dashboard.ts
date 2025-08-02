import { Component } from '@angular/core';
import { Product } from '../../services/product';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  constructor(private l:Product){}
  len=0;
    ngDoCheck(){
      this.len=this.l.getproductLength();
    }
}
