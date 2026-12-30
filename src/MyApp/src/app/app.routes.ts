import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Users } from './components/users/users';
import { Contact } from './components/contact/contact';
import { Counter } from './components/counter/counter';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'users', component: Users },
  { path: 'contact', component: Contact },
  { path: 'counter', component: Counter },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];
