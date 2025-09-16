import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { getAuth } from 'firebase/auth';
import { FirebaseService } from '../../servicios/firebase.service';

@Component({
  selector: 'app-preguntados',
  imports: [CommonModule],
  templateUrl: './preguntados.component.html',
  styleUrl: './preguntados.component.css'
})
export class PreguntadosComponent implements OnInit{


  
  pokemonListApi: any[];
  pokemonList = [];
  pokemonAdivinar:{ name: string, img: string } = { name: '', img: '' };
  pokemonRandom1:{ name: string, img: string } = { name: '', img: '' };
  pokemonRandom2: { name: string, img: string } = { name: '', img: '' };
  listPokemonesAdivinar = [];
  puntaje = 0;
  contadorFallos = 3;
  vidas = "❤️❤️❤️"
  user: any;
  showSpinner: boolean = false;
  constructor(private fsv: FirebaseService){
  
  }


  
  listApiGenerate = async () => {
    const peticionGet = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000&offset=0");

    const dataPokemon = await peticionGet.json();
    this.pokemonListApi = dataPokemon.results;
    
  }

  getImgPokemon = async (path:string) => {
    const peticionGet = await fetch(path);

    const dataPokemon = await peticionGet.json();

    let data = {
      name : dataPokemon.name,
      img: dataPokemon.sprites.other["official-artwork"].front_default,
    }


    this.pokemonList.push(data);

    
  }

  async ngOnInit() 
  {
    this.showSpinner = true;

    const auth = getAuth();
    this.user = auth.currentUser;
    await this.listApiGenerate();

  
    await Promise.all(
      this.pokemonListApi.map(pokemon => this.getImgPokemon(pokemon.url))
    );

    await this.generarPokemones();
    setTimeout(() => {
      this.showSpinner = false;
      
    }, 1000);
    
  }



  async generarPokemones()
  {
      this.listPokemonesAdivinar.length = 0;
      this.pokemonAdivinar = this.pokemonList[Math.floor(Math.random() * this.pokemonList.length)];
      this.pokemonRandom1 = this.pokemonList[Math.floor(Math.random() * this.pokemonList.length)];
      this.pokemonRandom2 = this.pokemonList[Math.floor(Math.random() * this.pokemonList.length)];

      while(this.pokemonRandom1.name == this.pokemonAdivinar.name )
      {
        this.pokemonRandom1 = this.pokemonList[Math.floor(Math.random() * this.pokemonList.length)];
      }

      while((this.pokemonRandom2.name == this.pokemonAdivinar.name) || (this.pokemonRandom2.name == this.pokemonRandom1.name) )
      {
        this.pokemonRandom2 = this.pokemonList[Math.floor(Math.random() * this.pokemonList.length)];
      }
      
      this.listPokemonesAdivinar.push(this.pokemonAdivinar);
      this.listPokemonesAdivinar.push(this.pokemonRandom1);
      this.listPokemonesAdivinar.push(this.pokemonRandom2 );
      this.listPokemonesAdivinar.sort(() => Math.random() - 0.5);
  }


  async jugarPreguntados(pokemonNombre: string)
  {
    if(pokemonNombre == this.pokemonAdivinar.name)
    {
      this.puntaje += 100;
      this.generarPokemones();
    }
    else
    {
      this.contadorFallos--;
      switch(this.contadorFallos)
      {
        case 3:
          this.vidas = "❤️❤️❤️";
          break;
        case 2:
          this.vidas = "❤️❤️";
          break;
        case 1:
          this.vidas = "❤️";
          break;
        case 0:
          
          const docUser = await this.fsv.getSpecificDoc("email",this.user.email, 'usuarios');
          const necesitaUpdate = await this.fsv.verifyUpdateRank(this.puntaje, docUser, "puntajePreguntados");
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
            
            this.fsv.update('puntajePreguntados', "idUser",docUser['id'], data);
          }
          else if(necesitaUpdate === false)
          {
            this.fsv.addDataFirebase(data, 'puntajePreguntados');

          }

          this.vidas = "";
          this.generarPokemones();
          this.vidas = "❤️❤️❤️";
          this.contadorFallos = 3;
          this.puntaje = 0;
        break;
      
      }
    }

  }



}
