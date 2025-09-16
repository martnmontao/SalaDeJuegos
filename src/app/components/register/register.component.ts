import { Component } from '@angular/core';
import { FirebaseService } from '../../servicios/firebase.service';
import { User } from '../../classes/user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  imports: [CommonModule,  FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  
  email: string = "";
  password: string = "";
  user: string = "";
  showMessageError: boolean = false;
  messageError: string = "";
  constructor(private fsv: FirebaseService, private router: Router)
  {
    
  }

  register()
  {
    let user = new User(this.password, this.email);
    this.fsv.signUp(user).then(respuesta => 
    {
      
      let data = 
      {
        user: this.user,
        email: this.email,
        password: this.password
      }
      this.email = "";
      this.password = "";
      this.user = "";
      this.fsv.addDataFirebase(data, 'usuarios');
      this.router.navigateByUrl('home');
    }
    ).catch(e => 
    {
      this.showMessageError = true;
      this.messageError = "";
      if(e.code == "auth/invalid-email")
      {
        this.messageError = "Verifique las credenciales ingresadas.";
      }
      else if(e.code == "auth/email-already-in-use")
      {
        this.messageError = "El email ingresado ya está en uso.";

      }
      else if(e.code == "auth/missing-password")
      {
        this.messageError = "Ingrese una contraseña válida.";
      }
      else if(e.code == "auth/weak-password")
      {
        this.messageError = "La contraseña debe tener más de 5 carácteres.";

      }
      
    }
    );
  }


  closeMessageError()
  {
    this.showMessageError = !this.showMessageError;
  }
}
