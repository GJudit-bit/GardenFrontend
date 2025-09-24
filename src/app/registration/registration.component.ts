import { Component } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';
import { LoginRequest } from '../model/login-request';
import { RegisterService } from '../service/register.service';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {

  constructor(private registerService: RegisterService) {}

  title = 'garden';
  registerRequest: LoginRequest = new LoginRequest();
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
       console.log("name: "+formValue.name);
      this.registerRequest.username=formValue.name;
      this.registerRequest.password=formValue.password;

      this.registerService.doRegister(this.registerRequest).subscribe({
        next:(res) =>{
          console.log(res)
        }, error:(err)=>{
          console.log("error"+err)
        }
      })
      console.log(JSON.stringify(this.form.value));
    }
  }

}
