import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { AhorcadoComponent } from '../ahorcado/ahorcado.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { getAuth, signOut } from 'firebase/auth';
import { FirebaseService } from '../../servicios/firebase.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MayorMenorComponent } from '../mayor-menor/mayor-menor.component';
import { PreguntadosComponent } from '../preguntados/preguntados.component';
import { FlappyBirdComponent } from '../flappy-bird/flappy-bird.component';
import { Score } from '../../interfaces/score.interface';
import { Router } from '@angular/router';
import { QuiensoyComponent } from '../quiensoy/quiensoy.component';
@Component({
  selector: 'app-home',
  imports: [QuiensoyComponent,ReactiveFormsModule, AhorcadoComponent, FormsModule, CommonModule, MayorMenorComponent, PreguntadosComponent, FlappyBirdComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  showAhorcado: boolean = false;
  showMayorMenor: boolean = false;
  showPreguntados: boolean = false;
  showFlappyBird: boolean = false;
  showGamesOptions : boolean = true;
  showChat: boolean = false;
  showRank: boolean = false;
  showOptions: boolean = false;
  showOptionsRanking: boolean = false;
  showForm: boolean = false;
  showFormError: boolean = false;
  showAboutMe: boolean = false;
  rankList : Score[] = [];
  optionsRank = "OPCIONES";
  

  formError = "";
  formulario!: FormGroup;
  mensaje: string = "";
  user: any;
  mensajes: any;
  usuarioActualId: any;
  constructor(private fsv: FirebaseService, private router: Router, private fb: FormBuilder )
  {
    
  }
  
 

  ngAfterViewChecked() {
    
  }

  ngOnInit(): void 
  {

    setTimeout(() => this.scrollToBottomChat(), 100);

    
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
    
    this.fsv.subscribeToCollection('mensajes', (docs) => {
      this.mensajes = this.fsv.orderListMessages(docs);
       setTimeout(() => this.scrollToBottomChat(), 100);
    });
  }

   @ViewChild('chatContainer') chatContainer!: ElementRef;

  scrollToBottomChat() {
    try {
      this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
    } catch (err) {
      console.error('Error al hacer scroll:', err);
    }
  }
  selectGame(game: string)
  {
    this.showAhorcado = false;
    this.showMayorMenor = false;
    this.showPreguntados = false;
    this.showFlappyBird = false;

    switch(game)
    {
      case "ahorcado":
        this.showAhorcado = true;
        break;
      case "mayormenor":
        this.showMayorMenor = true;
        break;
      case "preguntados":
        this.showPreguntados = true;
        break
      case "flappyBird":
        this.showFlappyBird = true;
        break;
    }
  }

  scrollToBottom(): void 
  {
    setTimeout(() => 
    {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
      });

    },10)
    

  
  }
 
  async sendMessage()
  {


    const docUser = await this.fsv.getSpecificDoc("email",this.user.email, 'usuarios');
    let data = 
    {
      mensaje: this.mensaje,
      userId: docUser['id'],
      user: docUser['user'],
      fecha: new Date()
    }
    this.mensaje = "";
    this.fsv.addDataFirebase(data, 'mensajes');
    this.scrollToBottomChat();
  }

  showContainer(container: string)
  {
    
    

    switch(container)
    {
      case "chat":
        this.showChat = !this.showChat;
        this.showOptions = false;
        this.showRank = false;
        this.showForm = false;
        this.showAboutMe = false;

        break;
      case "rank":
        this.optionsRank = "OPCIONES";
        this.rankList = [];
        this.showRank = !this.showRank;
        this.showChat = false;
        this.showOptions = false;
        this.showForm = false;
        this.showAboutMe = false;

        break;
      case "options":
        this.showOptions = !this.showOptions;
        break;
      case "form":
        this.showForm = !this.showForm;
        this.showRank = false;
        this.showChat = false;
        this.showAboutMe = false;
        break;
      case "quienSoy":
        this.showAboutMe = !this.showAboutMe;
        this.showRank = false;
        this.showChat = false;
        this.showForm = false;
        break;
    }
    if(!this.showChat && !this.showRank && !this.showForm && !this.showAboutMe)
    {
      this.showGamesOptions = true;
    } 
    else
    {
      
      this.showGamesOptions = false;
    }
  }

  toggleRankingOptions() 
  {
    this.showOptionsRanking = !this.showOptionsRanking;
  }
  
  


  prepareRankList(col: string)
  {
    switch(col)
    {
      case "puntajeAhorcado":
        this.optionsRank = "EL AHORCADO";
        break;
      case "puntajeMayorMenor":
        this.optionsRank = "MAYOR O MENOR";
        break;
      case "puntajePreguntados":
        this.optionsRank = "PREGUNTADOS";
        break;
      case "puntajeFlappyBird":
        this.optionsRank = "FLAPPY BIRD";
        break;
    }

    
    this.fsv.getAllDocuments(col).then((respuesta: Score[]) => {
    this.rankList = respuesta.map(score => ({
      ...score,
      fecha: new Date(score.fecha.seconds * 1000) 
    })).sort((a, b) => b.puntuacion - a.puntuacion);
   
  });
  }

  logOut()
  {
    const auth = getAuth();
    signOut(auth).then(() => {
      this.router.navigateByUrl('login');
      console.log('Usuario deslogueado');
    }).catch((error) => {
      console.error('Error al cerrar sesión:', error);
    });
  }



  sendForm() {
  if (this.formulario.valid) {
    
    
    const data = {
      ...this.formulario.value,
      emailUsuario: this.user.email 
      };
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


    this.formError = errores.join(' ');
  }
}

showFormErrorContainer()
{
  this.showFormError = !this.showForm;
  this.formError = "";

}




}
