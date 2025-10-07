import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FirebaseService } from '../../servicios/firebase.service';
import { getAuth } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ahorcado',
  imports: [CommonModule],
  templateUrl: './ahorcado.component.html',
  styleUrl: './ahorcado.component.css'
})
export class AhorcadoComponent implements OnInit{
  teclasList = 
  [
    {
      tecla : "Q",
      id : "btn-q", 
      disabled: false
    },
    {
      tecla : "W",
      id : "btn-w", 
      disabled: false
    },
    {
      tecla : "E",
      id : "btn-e", 
      disabled: false
    },
    {
      tecla : "R",
      id : "btn-r", 
      disabled: false
    },
    {
      tecla : "T",
      id : "btn-t", 
      disabled: false
    },
    {
      tecla : "Y",
      id : "btn-y", 
      disabled: false
    },
    {
      tecla : "U",
      id : "btn-u", 
      disabled: false
    },
    {
      tecla : "I",
      id : "btn-i", 
      disabled: false
    },
    {
      tecla : "O",
      id : "btn-o", 
      disabled: false
    },
    {
      tecla : "P",
      id : "btn-p", 
      disabled: false
    },
    {
      tecla : "A",
      id : "btn-a", 
      disabled: false
    },
    {
      tecla : "S",
      id : "btn-s", 
      disabled: false
    },
    {
      tecla : "D",
      id : "btn-d", 
      disabled: false
    },
    {
      tecla : "F",
      id : "btn-f", 
      disabled: false
    },
    {
      tecla : "G",
      id : "btn-g", 
      disabled: false
    },
    {
      tecla : "H",
      id : "btn-h", 
      disabled: false
    },
    {
      tecla : "J",
      id : "btn-j", 
      disabled: false
    },
    {
      tecla : "K",
      id : "btn-k", 
      disabled: false
    },
    {
      tecla : "L",
      id : "btn-l", 
      disabled: false
    },
    {
      tecla : "Ñ",
      id : "btn-ñ", 
      disabled: false
    },
    {
      tecla : "Z",
      id : "btn-z", 
      disabled: false
    },
    {
      tecla : "X",
      id : "btn-x", 
      disabled: false
    },
    {
      tecla : "C",
      id : "btn-c", 
      disabled: false
    },
    {
      tecla : "V",
      id : "btn-v", 
      disabled: false
    },
    {
      tecla : "B",
      id : "btn-b", 
      disabled: false
    },
    {
      tecla : "N",
      id : "btn-n", 
      disabled: false
    },
    {
      tecla : "M",
      id : "btn-m", 
      disabled: false
    }
  ]
  
  pokemonAdivinar: string[];
  pokemonNoAdivinado : string[];
  puntaje:number = 0;
  contadorFallos:number = 0;
  user: any;
  showKeyBoard:boolean = false;
  showCorrectCheck: boolean = false;
  showIncorrectCheck: boolean = false;
  
  constructor(private fsv: FirebaseService)
  {
  }
  
  ngOnInit()
  {
    const auth = getAuth();
    this.user = auth.currentUser;
    this.pokemonAdivinar = this.generarPalabraPokemon();
    this.pokemonNoAdivinado = this.pokemonAdivinar.map(() => "");
    console.log(this.pokemonAdivinar);
  }

pokemons = [
  { id: 1, name: "BULBASAUR" },
  { id: 2, name: "IVYSAUR" },
  { id: 3, name: "VENUSAUR" },
  { id: 4, name: "CHARMANDER" },
  { id: 5, name: "CHARMELEON" },
  { id: 6, name: "CHARIZARD" },
  { id: 7, name: "SQUIRTLE" },
  { id: 8, name: "WARTORTLE" },
  { id: 9, name: "BLASTOISE" },
  { id: 10, name: "CATERPIE" },
  { id: 11, name: "METAPOD" },
  { id: 12, name: "BUTTERFREE" },
  { id: 13, name: "WEEDLE" },
  { id: 14, name: "KAKUNA" },
  { id: 15, name: "BEEDRILL" },
  { id: 16, name: "PIDGEY" },
  { id: 17, name: "PIDGEOTTO" },
  { id: 18, name: "PIDGEOT" },
  { id: 19, name: "RATTATA" },
  { id: 20, name: "RATICATE" }
];
  
 

  generarPalabraPokemon()
  {
      const randomIndex = Math.floor(Math.random() * this.pokemons.length);
      const randomPokemon = this.pokemons[randomIndex];
      return randomPokemon.name.split("");
  }


async jugarAhorcado(tecla) {
  const btn = document.getElementById(tecla.id) as HTMLButtonElement;
  let contadorAciertos = 0;
  let flagError = false;

  this.pokemonAdivinar.forEach((element, index) => {
    if (tecla.tecla == element) {
      this.pokemonNoAdivinado[index] = element;
      this.puntaje += 100;   
      flagError = true;
    }
  });


  btn.disabled = true;


  if (!flagError) {
    this.contadorFallos++;
  }


  if (this.contadorFallos == 6) { 
    this.showIncorrectCheck = true;

    const docUser = await this.fsv.getSpecificDoc("email", this.user.email, 'usuarios');
    const necesitaUpdate = await this.fsv.verifyUpdateRank(this.puntaje, docUser, "puntajeAhorcado");

    let data = {
      idUser: docUser['id'],
      user: docUser['user'],
      puntuacion: this.puntaje,
      fecha: new Date()
    };

    if (necesitaUpdate) {
      this.fsv.update('puntajeAhorcado', "idUser", docUser['id'], data);
    } else if (necesitaUpdate === false) {
      this.fsv.addDataFirebase(data, 'puntajeAhorcado');
    }

    setTimeout(() => {
      this.pokemonNoAdivinado = this.pokemonAdivinar.map(() => "");
      this.pokemonAdivinar = this.generarPalabraPokemon();
      console.log(this.pokemonAdivinar);
      this.contadorFallos = 0;
      this.puntaje = 0;
      this.showIncorrectCheck = false;


      const buttons = document.getElementsByClassName('btn-teclado') as HTMLCollectionOf<HTMLButtonElement>;
      Array.from(buttons).forEach((btn) => btn.disabled = false);

    }, 2000);
  }
  

  this.pokemonNoAdivinado.forEach(element => {
    if (element != "") {
      contadorAciertos++;
    }
  });

  if (contadorAciertos == this.pokemonNoAdivinado.length) {
    this.showCorrectCheck = true;

    setTimeout(() => {
      this.pokemonAdivinar = this.generarPalabraPokemon();
      this.pokemonNoAdivinado = this.pokemonAdivinar.map(() => "");
      console.log(this.pokemonAdivinar);

 
      const buttons = document.getElementsByClassName('btn-teclado') as HTMLCollectionOf<HTMLButtonElement>;
      Array.from(buttons).forEach((btn) => btn.disabled = false);

      this.showCorrectCheck = false;
    }, 2000);
  }
}


}
