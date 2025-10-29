import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Home } from "./pages/home/home";
import { Header } from "./shared/header/header";
import { Body } from "./shared/body/body";
import { register } from 'swiper/element/bundle';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home, Header, Body],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ProjetoEcommerce');

  constructor(){
    register();
  }
}
