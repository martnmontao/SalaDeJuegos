import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';

import { FirebaseService } from '../../servicios/firebase.service';
import { CommonModule } from '@angular/common';
import { getAuth, signOut } from 'firebase/auth';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent implements OnInit{
  mensajes: any;
  mensaje: string = "";
  user: any;
  usuarioActualId: any;

  constructor(private fsv: FirebaseService, )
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
    setTimeout(() => this.scrollToBottomChat(), 100);
      
    
  
  
  
      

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
  }
