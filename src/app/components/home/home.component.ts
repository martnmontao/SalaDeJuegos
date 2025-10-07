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

import { Router, RouterModule } from '@angular/router';
import { QuiensoyComponent } from '../quiensoy/quiensoy.component';
import { FormularioComponent } from '../formulario/formulario.component';

@Component({
  selector: 'app-home',
  imports: [FormularioComponent,QuiensoyComponent,ReactiveFormsModule, AhorcadoComponent, FormsModule, CommonModule, MayorMenorComponent, PreguntadosComponent, FlappyBirdComponent, RouterModule ],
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

  showAboutMe: boolean = false;
 
  


  user: any;

  usuarioActualId: any;
  constructor(private fsv: FirebaseService, private router: Router, private fb: FormBuilder )
  {
    
  }
  
 


  ngOnInit(): void 
  {

    this.user = getAuth().currentUser;
    this.fsv.getSpecificDoc("email",this.user.email, 'usuarios').then(respuesta=>
    {
   
      this.usuarioActualId = respuesta['id'];
    }
    );
    
 
  }

   @ViewChild('chatContainer') chatContainer!: ElementRef;

 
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

      this.router.navigate(['home', game]);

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
        this.showRank = !this.showRank;
        this.showChat = false;
        this.showOptions = false;
        this.showForm = false;
        this.showAboutMe = false;

        break;
      case "options":
        this.showOptions = !this.showOptions;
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







}
