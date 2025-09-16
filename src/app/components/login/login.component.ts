import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService } from '../../servicios/firebase.service';
import { User } from '../../classes/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [CommonModule,  FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  password: string = "";
  email: string = "";
  showMessageError: boolean = false;
  messageError: string = "";
  constructor(private fsv: FirebaseService, private router: Router)
  {

  }

  login()
  {
    let user = new User(this.password, this.email);
    this.fsv.signIn(user).then(respuesta => 
    {

     
        this.password = "";
        this.email = "";
        this.router.navigateByUrl('home');

      
    }
    ).catch(e => {
      this.showMessageError = true;
      this.messageError = "";
      if(e.code == "auth/invalid-email")
      {
        this.messageError = "Verifique el email ingresado."
      }
      else if(e.code == "auth/missing-password")
      {
        this.messageError = "Verifique la contraseña ingresada."
      }
      else if(e.code == "auth/invalid-credential")
      {
        this.messageError = "Verifique las credenciales ingresadas."

      }
      console.log(e.code);
    });
  }


  autocompleteLogin(user: string)
  {
    switch(user)
    {
      case "martin":
        this.email = "martin@gmail.com";
        this.password = "martin";
        break;
      case "pepe":
        this.email = "pepe@gmail.com";
        this.password = "pepesex";
        break;
      case "miguel":
        this.email = "miguel@miguel.com"
        this.password = "miguel";
        break;

    }
  }
  closeMessageError()
  {
    this.showMessageError = !this.showMessageError;
  }
}
