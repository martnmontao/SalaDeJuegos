import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Platform } from '@ionic/angular';
import { FirebaseService } from '../../servicios/firebase.service';
import { getAuth } from 'firebase/auth';
@Component({
  selector: 'app-flappy-bird',
  imports: [CommonModule],
  templateUrl: './flappy-bird.component.html',
  styleUrl: './flappy-bird.component.css'
})
export class FlappyBirdComponent implements OnInit{

  gameStarted = false;
  gameOver = false;
  score = 0;
  song = new Audio("/aud/backgroundSound.mp3");
  playSong = false;
  imagenMusic = "/images/volumeOn.png";
  bird_height: number = 38;
  bird_width: number = 43;
  bird_position: number = 300;
  bird_interval!: ReturnType<typeof setInterval>;
  obstacle_interval!: ReturnType<typeof setInterval>;
  container_height!: number;
  container_width!: number
  obstacle_gap: number = 200;
  obstacle_height: number = 0;
  obstacle_width: number = 52;
  obstacle_position: number = this.container_width;
  user: any;

  constructor(private platform: Platform, private fsv: FirebaseService)
  {
    
  }



  ngOnInit(): void {
    this.setContainerSize();
    this.bird_interval = setInterval(this.addGravity.bind(this), 24);
    this.obstacle_interval = setInterval(this.moveObstacle.bind(this), 24);
    const auth = getAuth();
    this.user = auth.currentUser;
  }


  setContainerSize()
  {
    this.container_height = this.platform.height();
    this.container_width = this.platform.width() < 576 ? this.platform.width() : 576
  }

  addGravity()
  {
    let gravity = 7.5;
    if(this.gameStarted)
    {
      this.bird_position += gravity;
    }
  }

  jump()
  {
    if(this.gameStarted)
    {
      if(this.bird_position < this.bird_height)
      {
        this.bird_position = 0;
      }
 
      else
      {
        this.bird_position -= 100;      
      }
    }
  }

  startGame()
  {
    this.gameStarted = true;
    this.gameOver = false;
    this.score = 0;
    
  }


  moveObstacle()
  {
    let speed: number = 6;
    
      if(this.gameStarted && this.obstacle_position >= -this.obstacle_width + 60)
      {
        this.obstacle_position -= speed;
      }
      else
      {
        this.resetObstaclePosition();
        if(this.gameStarted)
        {
          this.score++;
        }
      }
      this.checkCollision();
    
  }

  resetObstaclePosition()
  {
    this.obstacle_position = this.container_width;
    this.obstacle_height = Math.floor(Math.random() * (this.container_height - this.obstacle_gap));
  }


  async saveScore()
  {
    const docUser = await this.fsv.getSpecificDoc("email",this.user.email, 'usuarios');
    const necesitaUpdate = await this.fsv.verifyUpdateRank(this.score, docUser, "puntajeFlappyBird");
    let data;
    data = 
    {
      idUser: docUser['id'],
      user: docUser['user'],
      puntuacion: this.score,
      fecha: new Date()
    }
    if(necesitaUpdate)
    {
      
      this.fsv.update('puntajeFlappyBird', "idUser",docUser['id'], data);
    }
    else if(necesitaUpdate === false)
    {
      this.fsv.addDataFirebase(data, 'puntajeFlappyBird');

    }
  }


  setGameOver()
  {
   
    this.gameStarted = false;
    this.gameOver = true;
    this.bird_position = 300;
    this.saveScore();
  }


  checkCollision()
  {
    let top_obstacle_collision = this.bird_position >= 0 && this.bird_position < this.obstacle_height;
    let bottom_obstacle_collision = this.bird_position >= this.container_height - (this.container_height - this.obstacle_gap - this.obstacle_height) - this.bird_height;

    let floor_collision = (this.bird_position + 40) >= this.container_height;
    if(floor_collision)
    {
      this.setGameOver();
    }

    if(this.obstacle_position >= this.obstacle_width && this.obstacle_position <= this.obstacle_width + 80 && (top_obstacle_collision || bottom_obstacle_collision)) 
    {
      this.setGameOver();
    }
  }


  startSong()
  {
    this.playSong = !this.playSong;
    if(this.playSong)
    {
      this.imagenMusic = "/images/volumeOff.png"
      this.song.play()
      this.song.loop = true;
    }
    else
    {
      this.imagenMusic = "/images/volumeOn.png";

      this.song.pause();
    }
  }

}
