import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, model } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  
  http = inject(HttpClient);

  async preguntarIA(mensaje: string){

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer TOKEN_OPENAI'
    });

    const body = {
      model: 'gpt-4.1',
      messages: [
        { role: 'system', content: 'Actua como parte de equipo de ventas de equipos de computación. responde en menos de 10 palabras' },
        { role: 'user', content: mensaje }
      ]
    }

    return this.http.post('https://api.openai.com/v1/chat/completions', body, {headers});
    // return resp.choices[0].message.content;
  }

}
