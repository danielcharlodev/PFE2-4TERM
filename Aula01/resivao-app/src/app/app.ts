import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Carousel } from './carousel/carousel';
import { Card } from './card/card';
import { Footer } from './footer/footer';

@Component({
  imports: [RouterOutlet, Carousel ,Card, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('resivao-app');
}
