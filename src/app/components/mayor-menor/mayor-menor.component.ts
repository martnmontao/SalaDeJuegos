import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FirebaseService } from '../../servicios/firebase.service';
import { getAuth } from 'firebase/auth';
@Component({
  selector: 'app-mayor-menor',
  imports: [CommonModule],
  templateUrl: './mayor-menor.component.html',
  styleUrl: './mayor-menor.component.css'
})
export class MayorMenorComponent  implements OnInit{

  puntaje: number = 0;
  cartaNueva: any;
  cartaVieja: any;
  imgDetras: string = "images/parteAtrasCarta.png";
  showImagenCartaNueva: boolean = false;
  contadorVidas: number = 3;
  vidas: string =  "❤️❤️❤️";
  user: any;
  showCorrectCheck: boolean = false;
  showIncorrectCheck: boolean = false;


  constructor(private fsv: FirebaseService)
  {}


  ngOnInit(): void {
    const auth = getAuth();
    this.user = auth.currentUser;
    this.cartaVieja = this.cartasList[Math.floor(Math.random() * this.cartasList.length)];
    this.verificarRepetida();
  }


  cartasList = [
    {
      valor: 1,
      simbolo: "A",
      imgFrente: "/images/corazon.png"
    },
    {
      valor: 2,
      simbolo: "2",
      imgFrente: "/images/corazon.png"
    },
    {
      valor: 3,
      simbolo: "3",
      imgFrente: "/images/picas.png"
    },
    {
      valor: 4,
      simbolo: "A4",
      imgFrente: "/images/picas.png"
    },
    {
      valor: 5,
      simbolo: "5",
      imgFrente: "/images/trebol.png"
    },
    {
      valor: 6,
      simbolo: "6",
      imgFrente: "/images/trebol.png"
    },
    {
      valor: 7,
      simbolo: "7",
      imgFrente: "/images/diamante.png"
    },
    {
      valor: 8,
      simbolo: "8",
      imgFrente: "/images/diamante.png"
    },
    {
      valor: 9,
      simbolo: "9",
      imgFrente: "/images/picas.png"
    },
    {
      valor: 10,
      simbolo: "10",
      imgFrente: "/images/picas.png"
    }
  ]
  



  async jugarMayorMenor(eleccion: string)
  {
      
   
      if(eleccion == ">")
      {
        if(this.cartaNueva.valor > this.cartaVieja.valor)
        {

          this.puntaje++;
        }
        else
        {
          this.contadorVidas--;
        }
      }
      else
      {
        if(this.cartaNueva.valor < this.cartaVieja.valor)
          {
            
            this.showCorrectCheck = true;
            this.puntaje++;
          
        }
        else
        {
          this.contadorVidas--;
        }
      }
  


      this.showImagenCartaNueva = true;
      setTimeout(() => {
        this.showImagenCartaNueva = false
      }, 2000);
      setTimeout(() => {
        this.showCorrectCheck = false;
        this.cartaVieja = this.cartaNueva;
        this.verificarRepetida();
      }, 2000);

      
      switch(this.contadorVidas)
      {

        case 2:
          this.vidas = "❤️❤️";
          this.showIncorrectCheck = true;
          
          break;
        case 1:
          this.vidas = "❤️";
          this.showIncorrectCheck = true;
          
          break;
        case 0:
          this.vidas = "";
          this.showIncorrectCheck = true;
          setTimeout(() => {
            this.vidas = "❤️❤️❤️"
            this.contadorVidas = 3;
            this.showIncorrectCheck = false;
          }, 2000);

          const docUser = await this.fsv.getSpecificDoc("email",this.user.email, 'usuarios');
          const necesitaUpdate = await this.fsv.verifyUpdateRank(this.puntaje, docUser, "puntajeMayorMenor");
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
            
            this.fsv.update('puntajeMayorMenor', "idUser",docUser['id'], data);
          }
          else if(necesitaUpdate === false)
          {
            this.fsv.addDataFirebase(data, 'puntajeMayorMenor');

          }
          this.puntaje = 0;
          break;

        }
        if(this.showIncorrectCheck)
        {
          setTimeout(() => {
            this.showIncorrectCheck = false;
          }, 2000);
        }



  }

  verificarRepetida()
  {
     
      this.cartaNueva = this.cartasList[Math.floor(Math.random() * this.cartasList.length)];
    
      while(this.cartaNueva.valor == this.cartaVieja.valor)
      {
        this.cartaNueva = this.cartasList[Math.floor(Math.random() * this.cartasList.length)];
      }

  }




}
