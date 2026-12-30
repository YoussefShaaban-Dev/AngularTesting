import { Component } from '@angular/core';
import { UserService } from '../../services/user_service';
import { AppUserCard } from '../app-user-card/app-user-card';

@Component({
  selector: 'app-users',
  imports: [AppUserCard],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users {
  constructor(private userService:UserService){}

  get users() {
    return this.userService.getUsers();
  }
}
