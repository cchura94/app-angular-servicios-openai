import { Component, inject, signal } from '@angular/core';
import { ChatService } from './chat.service';
import { NgClass } from "../../../node_modules/@angular/common/types/_common_module-chunk";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {

  mensaje: string = "";
  mensajes = signal<{emisor: string, mensaje: string}[]>([])

  chatService = inject(ChatService);


  async funEnviar(){

    const datosMsg = this.mensajes();
    this.mensajes.set([...datosMsg, {emisor: "user", mensaje: this.mensaje}])

    const respuesta = await (await this.chatService.preguntarIA(this.mensaje)).subscribe(
      (resp: any) => {
    
        // this.mensajes().push({emisor: "ia", mensaje: resp.choices[0].message.content});
        // const msgs = [{emisor: "ia", mensaje: resp.choices[0].message.content}]; 
        this.mensajes.set([...this.mensajes(), {emisor: "ia", mensaje: resp.choices[0].message.content}]);
      }
    )
  }

}
