import { Injectable, inject } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from '@angular/fire/auth';
import { Firestore, collection, addDoc, query, where, getDocs ,updateDoc, onSnapshot } from '@angular/fire/firestore'; 

import { User } from '../classes/user';


@Injectable({
  providedIn: 'root'
})
export class FirebaseService {

  private auth: Auth = inject(Auth);
  private firestore: Firestore = inject(Firestore); 

  signIn(user: User) 
  {
    return signInWithEmailAndPassword(this.auth, user.email, user.password);
  }

  signUp(user: User) 
  {
    return createUserWithEmailAndPassword(this.auth, user.email, user.password);
  }

  addDataFirebase(data: any, col: string) 
  {
    const dataRef = collection(this.firestore, col);
    return addDoc(dataRef, data);
  }


  async getSpecificDoc(key: string, value: string, col: string)
  {
    const usuariosRef = collection(this.firestore, col);
    const q = query(usuariosRef, where(key, "==", value));
    const querySnapshot = await getDocs(q);

    if (!querySnapshot.empty) 
    {
      const doc = querySnapshot.docs[0];  
      const data = { id: doc.id, ...doc.data() };
     
      
      return data; 
    }
    

    return null;
  }


  async update(collectionName: string, field: string, value: string, data: any) {
  const colRef = collection(this.firestore, collectionName);
  const q = query(colRef, where(field, "==", value));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    console.log("No se encontró ningún documento que coincida.");
    return;
  }

  const docRef = querySnapshot.docs[0].ref;

  await updateDoc(docRef, data);
}

  async verifyUpdateRank(puntaje: number, userDoc, path:string)
  {
    const rankDoc = await this.getSpecificDoc("idUser", userDoc['id'], path);
    console.log("DOC USUARIO:",userDoc)
    console.log("DOC RANK:",rankDoc)

    if(rankDoc != null){
      console.log("ENTRO ES DISTINTO A NULL")
      if(puntaje > rankDoc['puntuacion'])
      {
        return true;
      }
      else
      {
      console.log("ENTRO ES MENOR EL PUNTAJE")

        return null;
      }

    }

    return false;
  } 


  async getAllDocuments(col: string) 
  {
    const colRef = collection(this.firestore, col); 
    const snapshot = await getDocs(colRef);        
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })); 
  }

  subscribeToCollection(col: string, callback: (data: any[]) => void) 
  {
    const colRef = collection(this.firestore, col);

    return onSnapshot(colRef, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(docs);
    });
  }


  
  orderListMessages(listMessages)
  {
    let listOrder = [];
    listMessages.forEach(element => {
      element.fecha = this.timestampToDate(element.fecha);
      listOrder.push(element);
    });

    listOrder.sort((a, b) => a.fecha - b.fecha); 
    
    return listOrder;
  }
  
  timestampToDate(timestamp: { seconds: number, nanoseconds: number }): Date {
    return new Date(timestamp.seconds * 1000);  
  }
}