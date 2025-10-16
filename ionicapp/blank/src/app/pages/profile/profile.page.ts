import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements OnInit {
  user: any;

  constructor(private authService: AuthService, private userService: UserService) {}

  ngOnInit() {
    this.authService.getToken().then(token => {
      this.userService.getProfile(token).subscribe((user: any) => {
        this.user = user;
      });
    });
  }
}
