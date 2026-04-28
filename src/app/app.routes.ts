import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Register } from './register/register';
import { Note } from './note/note';
import { About } from './about/about';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'register', component: Register },
  { path: 'note', component: Note },
  { path: 'about', component: About },
];

