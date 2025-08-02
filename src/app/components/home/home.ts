import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  // constructor(private r:Router ){}
  // ngOnInit(){
  //   if (localStorage.getItem("loggedin")){
  //     this.r.navigateByUrl("")
  //   }
  // }
}
