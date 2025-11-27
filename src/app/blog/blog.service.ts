import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BlogService {

  http = inject(HttpClient);

  funObtenerPublicaciones(){
    return this.http.get("https://dev.to/api/articles");
  }
}
