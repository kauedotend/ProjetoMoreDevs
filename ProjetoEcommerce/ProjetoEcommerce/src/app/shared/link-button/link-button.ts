import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-link-button',
  imports: [RouterLink],
  templateUrl: './link-button.html',
  styleUrl: './link-button.scss'
})
export class LinkButton {

  @Input()
  public route!: string;

  @Input()
  public name!: string;

}

