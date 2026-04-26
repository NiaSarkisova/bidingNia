import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('bidingNia');
  images: string[] = [
    'https://i.pinimg.com/736x/45/8f/5f/458f5f1103eb577eb7359249ec8bd859.jpg',
    'https://media.tenor.com/WQ89Bk3B8WYAAAAM/cat.gif',
    'https://i.pinimg.com/236x/d8/4a/03/d84a038e83453a02cfda68bc1d59845e.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlO81hIKOBXbs41kjHgRxILR1ivzKVfHPLjg&s',
    'https://i.pinimg.com/736x/57/26/e3/5726e3cfece911eb3704b6ad7a6f6451.jpg'
  ];

  currentIndex: number = 0;

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
