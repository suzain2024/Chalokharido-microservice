import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms'
import { Router } from '@angular/router';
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
  errorMessage='';
  router=inject(Router);
  login()
  {
    this.authService.login(this.email,this.password).subscribe(
      {
        next:res=>
          {
            localStorage.setItem('token',res.token);
             this.router.navigate(['/products']);
          },
       error: error=>
        {
          this.errorMessage='Invalid email or password!!'
          console.log(error)
        }
      }
    );

  }
}
