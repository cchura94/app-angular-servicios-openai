import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Blog } from './blog/blog';
import { Chat } from './chat/chat';

export const routes: Routes = [
    { path: '', component: Inicio },
    { path: 'blog', component: Blog },
    { path: 'chat', component: Chat }
];
