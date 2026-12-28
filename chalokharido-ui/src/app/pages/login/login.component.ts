import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-login',
  imports: [ FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email='';
  authService=inject(AuthService);
  password='';
  login()
  {
    this.authService.login(this.email,this.password).subscribe(
      {
        next:res=>console.log(res),
       error: error=>console.log(error)
      }
    );

  }
}
