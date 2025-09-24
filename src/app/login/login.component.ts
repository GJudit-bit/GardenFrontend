import { Component } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { LoginService } from '../service/login.service';
import { LoginRequest } from '../model/login-request';
import { Router } from '@angular/router';


@Component({
  selector: '', //app-login
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private loginService: LoginService) {}

  title = 'garden';
  router: Router= new Router();
  loginRequest: LoginRequest = new LoginRequest();
  form : FormGroup = new FormGroup({
    name: new FormControl('',
      [Validators.required, Validators.minLength(8),
        Validators.maxLength(30)
      ]
    ),
    password: new FormControl('',
      [Validators.required,
     //   Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
        Validators.minLength(8)
      ]
    )
  });



  get name(){ return this.form.get('name')};
  get password(){ return this.form.get('password')};


  submit(signupForm : FormGroupDirective) : void {

    if(signupForm.valid){
       const formValue=signupForm.value;
      this.loginRequest.username=formValue.name;
      this.loginRequest.password=formValue.password;

      this.loginService.doLogin(this.loginRequest).subscribe({
        next:(res) =>{
          console.log("token"+res.token)
          const jwtToken: string = res.token as string;
          localStorage.setItem('jwt_token', jwtToken);
          this.router.navigate(['/menu']);
        }, error:(err)=>{
          console.log("error"+err)
        }
      })
      console.log(JSON.stringify(this.form.value));
    }

}
}
