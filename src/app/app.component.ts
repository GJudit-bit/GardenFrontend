import { Component } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, Validators } from '@angular/forms';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'garden';
  form : FormGroup = new FormGroup({
    name: new FormControl('',
      [Validators.required, Validators.minLength(8),
        Validators.maxLength(30)
      ]
    ),
    password: new FormControl('',
      [Validators.required,
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/),
        Validators.minLength(8)
      ]
    )
  });



  get name(){ return this.form.get('name')};
  get password(){ return this.form.get('password')};


  submit(signupForm : FormGroupDirective) : void {
    if(signupForm.valid){
      console.log(JSON.stringify(this.form.value));
    }

  }
}
