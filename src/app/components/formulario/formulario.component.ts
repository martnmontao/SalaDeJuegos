import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FirebaseService } from '../../servicios/firebase.service';
import { Router } from '@angular/router';
import { getAuth, signOut } from 'firebase/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {
  formError = "";
  formulario!: FormGroup;
  showForm: boolean = false;
  showFormError: boolean = false;
  user: any;
  usuarioActualId: any;

   constructor(private fsv: FirebaseService, private router: Router, private fb: FormBuilder )
  {
    
  }

   ngOnInit(): void 
  {

    

    
  this.formulario = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    edad: ['', [Validators.required, Validators.min(18), Validators.max(99)]],
    telefono: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]*$/), 
        Validators.maxLength(9)        
      ]
    ],
    juegoFavorito: ['', Validators.required],
    juegosConocidos: this.fb.group({
      preguntados: [false],
      ahorcado: [false],
      mayorMenor: [false],
      flappyBird: [false]
    }),
    otroJuego: ['']
    });



    this.user = getAuth().currentUser;
    this.fsv.getSpecificDoc("email",this.user.email, 'usuarios').then(respuesta=>
    {
   
      this.usuarioActualId = respuesta['id'];
    }
    );


    
   
  }
    sendForm() {
  if (this.formulario.valid) {
    
    
    const data = {
      ...this.formulario.value,
      emailUsuario: this.user.email 
      };

      console.log(data);
    this.fsv.addDataFirebase(data, "respuestasFormulario");
    this.showFormError = true;
    this.formError = "¡Muchas gracias por utilizar nuestra aplicación!";
    this.formulario.reset();

  } else {
    this.formulario.markAllAsTouched();

    const errores: string[] = [];

    Object.keys(this.formulario.controls).forEach(campo => {
      const control = this.formulario.get(campo);
      if (control && control.invalid) {
        if (campo === 'nombre') errores.push('El nombre es obligatorio.');
        if (campo === 'apellido') errores.push('El apellido es obligatorio.');
        if (campo === 'edad') {
          if (control.errors?.['required']) errores.push('La edad es obligatoria.');
          if (control.errors?.['min'] || control.errors?.['max']) errores.push('La edad debe estar entre 18 y 99.');
        }
        if (campo === 'telefono') {
          if (control.errors?.['required']) errores.push('El teléfono es obligatorio.');
          if (control.errors?.['pattern']) errores.push('El teléfono solo puede contener números.');
          if (control.errors?.['maxlength']) errores.push('El teléfono debe tener como máximo 9 caracteres.');
        }
        if (campo === 'juegoFavorito') errores.push('Seleccioná tu juego favorito.');
      }
    });
    this.showFormError = true;

    console.log(errores)
    this.formError = errores.join(' ');
  }
}

showFormErrorContainer()
{
  this.showFormError = !this.showForm;
  this.formError = "";

}

}
