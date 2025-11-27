import { Component, inject, signal } from '@angular/core';
import { BlogService } from './blog.service';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {

  blogService = inject(BlogService);
  publicaciones = signal<any>([]);
  // lista_publicaciones:any[] =[]; 

  constructor(){
    this.blogService.funObtenerPublicaciones().subscribe(
      (res: any) => {
        this.publicaciones.set(res);
      },
      (error) => {

      }
    );
  }

}
