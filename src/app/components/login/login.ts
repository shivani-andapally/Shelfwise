import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
    loginForm:FormGroup = new FormGroup({})

    constructor(private fb:FormBuilder,private router:Router){
      this.loginForm = this.fb.group({
        Username:['',Validators.required],
        Password:['',Validators.required]
      })
    }
    reqpwd:any;
    checklogin(){
      if(this.loginForm.value.Username=="admin" && this.loginForm.value.Password=="12345"){
        localStorage.setItem("admin",JSON.stringify(this.loginForm.value));
        this.router.navigateByUrl("/admin")
      }
      else {
        this.reqpwd=this.loginForm.value.Username.slice(0,3)+"123";
        if(this.reqpwd==this.loginForm.value.Password){
          localStorage.setItem("User",JSON.stringify(this.loginForm.value));
          this.router.navigateByUrl("/user")
        }
      }
    }
}
