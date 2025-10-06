import { Component } from '@angular/core';

@Component({
  selector: 'app-mini-an',
  templateUrl: './mini-an.component.html',
  styleUrls: ['./mini-an.component.css'],
})
export class MiniAnComponent {
  /*name: string = 'Pavi';
  changeName() {
    this.name = 'Mythili';
  }*/
  mainMenuItems: string[] = [
    'Home',
    'Products',
    'Sale',
    'New Arrival',
    'Concat',
    'Services',
  ];
}
