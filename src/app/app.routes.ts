import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { HomeComponent } from './components/home/home.component';
import { AhorcadoComponent } from './components/ahorcado/ahorcado.component';
import { MayorMenorComponent } from './components/mayor-menor/mayor-menor.component';
import { PreguntadosComponent } from './components/preguntados/preguntados.component';
import { FlappyBirdComponent } from './components/flappy-bird/flappy-bird.component';
import { FormularioComponent } from './components/formulario/formulario.component';
import { ChatComponent } from './components/chat/chat.component';
import { RankingComponent } from './components/ranking/ranking.component';
import { QuiensoyComponent } from './components/quiensoy/quiensoy.component';
export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full' 
    },
    {
      path: 'login',
      component: LoginComponent
    },
    {
      path: 'register',
      component: RegisterComponent
    },
    {
      path: 'home',
      component: HomeComponent,
      children: [
      { path: 'ahorcado', component: AhorcadoComponent },
      { path: 'mayormenor', component: MayorMenorComponent },
      { path: 'preguntados', component: PreguntadosComponent },
      { path: 'flappyBird', component: FlappyBirdComponent },
      { path: 'formulario', component: FormularioComponent },
      { path: 'chat', component: ChatComponent },
      { path: 'ranking', component: RankingComponent },
      { path: 'quiensoy', component: QuiensoyComponent },
    ]
  },
];
