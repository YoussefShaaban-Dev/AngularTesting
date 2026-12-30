import { Injectable } from '@angular/core';
import { AppUser } from '../models/appUser.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private currentUser: AppUser | undefined = undefined;
  isLogedIn: Boolean = false;
  private users: AppUser[] = [
    new AppUser(28, 'Youssef', 'youssef@gmail.com'),
    new AppUser(22, 'Amira', 'amira@gmail.com'),
    new AppUser(-0.4, 'Mazen', 'mazen@gmail.com'),
  ];
  getUsers(): AppUser[] {
    return this.users;
  }

  get CurrentUser() {
    return this.currentUser;
  }

  get IsLogedIn() {
    return this.isLogedIn;
  }

  login(user: AppUser | undefined) {
    this.currentUser = user;
    this.isLogedIn = this.currentUser != undefined;
  }

  logout() {
    this.currentUser = undefined;
    this.isLogedIn = false;
  }
}
