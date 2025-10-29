import { Component } from '@angular/core';
import { LinkButton } from "../link-button/link-button";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [LinkButton, RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

}
