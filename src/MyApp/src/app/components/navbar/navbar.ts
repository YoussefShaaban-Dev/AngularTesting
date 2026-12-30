import { Component } from '@angular/core';
import { UserService } from '../../services/user_service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor(private userService:UserService){}
  get user(){
    return this.userService.CurrentUser;
  }
  get isLoggedIn(){
    return this.userService.IsLogedIn;
  }
  logout(){
    this.userService.logout()
  }
}
