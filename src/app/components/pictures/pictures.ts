import { Component } from '@angular/core';

@Component({
  selector: 'app-pictures',
  standalone: false,
  templateUrl: './pictures.html',
  styleUrl: './pictures.css',
})
export class Pictures {

  images: string[] = [
    '/pictures/roletta.png',
    '/pictures/napellenző.png',
    '/pictures/szunyoghalo.png',
    '/pictures/reluxa.png'
  ];

  currentIndex: number = 0;

  prevImage() {
    this.currentIndex = (this.currentIndex === 0) ? this.images.length - 1 : this.currentIndex - 1;
  }

  nextImage() {
    this.currentIndex = (this.currentIndex === this.images.length - 1) ? 0 : this.currentIndex + 1;
  }

}
