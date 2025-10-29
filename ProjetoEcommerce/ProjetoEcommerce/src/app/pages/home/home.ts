import { Component } from '@angular/core';
import { Body } from "../../shared/body/body";
import { Header } from "../../shared/header/header";

@Component({
  selector: 'app-home',
  imports: [Body, Header],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {

}
