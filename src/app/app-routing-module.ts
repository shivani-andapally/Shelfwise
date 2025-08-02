import { NgModule, viewChild } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { View } from './components/view/view';
import { Edit } from './components/edit/edit';
import { Delete } from './components/delete/delete';
import { Logout } from './components/logout/logout';
import { Userhome } from './components/userhome/userhome';
import { Userview } from './components/userview/userview';
import { Dashboard } from './components/dashboard/dashboard';
import { Userdashboard } from './components/userdashboard/userdashboard';
import { Add } from './components/add/add';
import { Fictional } from './components/fictional/fictional';
import { Productdetails } from './productdetails/productdetails';
import { Myorder } from './components/myorder/myorder';
import { Children } from './components/children/children';
import { Religious } from './components/religious/religious';
import { Comics } from './components/comics/comics';
import { Nonfictional } from './components/nonfictional/nonfictional';
import { Educational } from './components/educational/educational';

const routes: Routes = [
  {path:'',component:Login},
  {path:'admin',component:Home,
  children:[
    {path:'',component:Dashboard},
    {path:'add',component:Add},
    {path:'view',component:View},
    {path:'edit',component:Edit},
    {path:'delete',component:Delete},
    {path:'logout',component:Logout},
  ]},
  {path:'user',component:Userhome,
    children:[
      {path:'',component:Userdashboard},
      {path:'fictional',component:Fictional},
      {path:'logout',component:Logout},
      {path:'details/:id',component:Productdetails},
      {path:'myorder',component:Myorder},
      {path:'Children',component:Children},
      {path:'Religious',component:Religious},
      {path:'Comics',component:Comics},
      {path:'Non-fictional',component:Nonfictional},
      {path:'Educational',component:Educational},
      {path:'userview',component:Userview},
    
    ]},
];      

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
