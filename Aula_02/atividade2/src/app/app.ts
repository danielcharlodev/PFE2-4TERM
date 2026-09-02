import { Component } from '@angular/core';
import { Cards } from './cards/cards';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Siderbar } from './siderbar/siderbar';

@Component({
  selector: 'app-root',
  imports: [Header, Siderbar, Hero, Cards, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
