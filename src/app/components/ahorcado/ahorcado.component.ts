import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FirebaseService } from '../../servicios/firebase.service';
import { getAuth } from 'firebase/auth';
import { doc } from 'firebase/firestore';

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
      id : "btn-q"
    },
    {
      tecla : "W",
      id : "btn-w"
    },
    {
      tecla : "E",
      id : "btn-e"
    },
    {
      tecla : "R",
      id : "btn-r"
    },
    {
      tecla : "T",
      id : "btn-t"
    },
    {
      tecla : "Y",
      id : "btn-y"
    },
    {
      tecla : "U",
      id : "btn-u"
    },
    {
      tecla : "I",
      id : "btn-i"
    },
    {
      tecla : "O",
      id : "btn-o"
    },
    {
      tecla : "P",
      id : "btn-p"
    },
    {
      tecla : "A",
      id : "btn-a"
    },
    {
      tecla : "S",
      id : "btn-s"
    },
    {
      tecla : "D",
      id : "btn-d"
    },
    {
      tecla : "F",
      id : "btn-f"
    },
    {
      tecla : "G",
      id : "btn-g"
    },
    {
      tecla : "H",
      id : "btn-h"
    },
    {
      tecla : "J",
      id : "btn-j"
    },
    {
      tecla : "K",
      id : "btn-k"
    },
    {
      tecla : "L",
      id : "btn-l"
    },
    {
      tecla : "Ñ",
      id : "btn-ñ"
    },
    {
      tecla : "Z",
      id : "btn-z"
    },
    {
      tecla : "X",
      id : "btn-x"
    },
    {
      tecla : "C",
      id : "btn-c"
    },
    {
      tecla : "V",
      id : "btn-v"
    },
    {
      tecla : "B",
      id : "btn-b"
    },
    {
      tecla : "N",
      id : "btn-n"
    },
    {
      tecla : "M",
      id : "btn-m"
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


  async jugarAhorcado(letra: string, idTecla:string)
  {
    const btn = document.getElementById(idTecla) as HTMLButtonElement;
    let contadorAciertos = 0;
    let flagError = false;
    
    this.pokemonAdivinar.forEach((element, index) => 
    {
      if(letra == element)
      {
        this.pokemonNoAdivinado[index] = element;
        this.puntaje += 100;   
        btn.disabled = true;
        flagError = true;
      }
    })
    if(!flagError)
    {
      this.contadorFallos++;
    }

    if(this.contadorFallos == 6)
    { 
      this.showIncorrectCheck = true;
      const docUser = await this.fsv.getSpecificDoc("email",this.user.email, 'usuarios');
      const necesitaUpdate = await this.fsv.verifyUpdateRank(this.puntaje, docUser, "puntajeAhorcado");
      let data;
      data = 
      {
        idUser: docUser['id'],
        user: docUser['user'],
        puntuacion: this.puntaje,
        fecha: new Date()
      }
      if(necesitaUpdate)
      {
        
        this.fsv.update('puntajeAhorcado', "idUser",docUser['id'], data);
      }
      else if(necesitaUpdate === false)
      {
        this.fsv.addDataFirebase(data, 'puntajeAhorcado');

      }
        


      setTimeout(() => {
        this.pokemonNoAdivinado = this.pokemonAdivinar.map(() => "");
        this.pokemonAdivinar = this.generarPalabraPokemon();
        console.log(this.pokemonAdivinar)
        this.contadorFallos = 0;
        this.puntaje = 0;
        this.showIncorrectCheck = false;

      }, 2000);
    }
    
    this.pokemonNoAdivinado.forEach(element => 
    {
      if(element != "")
      {
        contadorAciertos++;
      }
    }
    )


    if(contadorAciertos == this.pokemonNoAdivinado.length)
    {

      this.showCorrectCheck = true;
      setTimeout(() => {
        this.pokemonAdivinar = this.generarPalabraPokemon();
        this.pokemonNoAdivinado = this.pokemonAdivinar.map(() => "");
        console.log(this.pokemonAdivinar)
        const buttons = document.getElementsByClassName('btn-teclado') as HTMLCollectionOf<HTMLButtonElement>;
        Array.from(buttons).forEach((btn) => {
        btn.disabled = false;
      this.showCorrectCheck = false;

        });
      }, 2000);
      
    }

  }



}
