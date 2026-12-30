import { Component, Input } from '@angular/core';
import { AppUser } from '../../models/appUser.model';
import { UserService } from '../../services/user_service';

@Component({
  selector: 'app-app-user-card',
  imports: [],
  templateUrl: './app-user-card.html',
  styleUrl: './app-user-card.css',
})
export class AppUserCard {
  @Input({required: true}) user:AppUser | undefined;

  constructor(private userService: UserService){}

  login(){
    this.userService.login(this.user)
  }
}
