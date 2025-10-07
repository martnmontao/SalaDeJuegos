import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Score } from '../../interfaces/score.interface';
import { FirebaseService } from '../../servicios/firebase.service';

@Component({
  selector: 'app-ranking',
  imports: [CommonModule],
  templateUrl: './ranking.component.html',
  styleUrl: './ranking.component.css'
})
export class RankingComponent {

  optionsRank: string = "OPCIONES";
  rankList : Score[] = [];
  showOptionsRanking: boolean = false;
  constructor(private fsv: FirebaseService)
  {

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

  toggleRankingOptions() 
  {
    this.showOptionsRanking = !this.showOptionsRanking;
  }
}
