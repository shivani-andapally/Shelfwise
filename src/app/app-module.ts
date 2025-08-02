import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './components/login/login';
import { Home } from './components/home/home';
import { View } from './components/view/view';
import { Edit } from './components/edit/edit';
import { Delete } from './components/delete/delete';
import { Logout } from './components/logout/logout';
import { Userview } from './components/userview/userview';
import { Userhome } from './components/userhome/userhome';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Dashboard } from './components/dashboard/dashboard';
import { Userdashboard } from './components/userdashboard/userdashboard';
import { Add } from './components/add/add';
import { Fictional } from './components/fictional/fictional';
import { Nonfictional } from './components/nonfictional/nonfictional';
import { Educational } from './components/educational/educational';
import { Children } from './components/children/children';
import { Religious } from './components/religious/religious';
import { Comics } from './components/comics/comics';
import { Productdetails } from './productdetails/productdetails';
import { Myorder } from './components/myorder/myorder';

@NgModule({
  declarations: [
    App,
    Login,
    Home,
    View,
    Edit,
    Delete,
    Logout,
    Userview,
    Userhome,
    Dashboard,
    Userdashboard,
    Add,
    Fictional,
    Nonfictional,
    Educational,
    Children,
    Religious,
    Comics,
    Productdetails,
    Myorder
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
