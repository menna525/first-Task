import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-model',
  imports: [],
  templateUrl: './model.html',
  styleUrl: './model.css',
})
export class Model {
selectedImg: string = '';
isLightboxOpen: boolean = false;

openLightbox(imgUrl: string) {
  this.selectedImg = imgUrl;
  this.isLightboxOpen = true;
}

closeLightbox() {
  this.isLightboxOpen = false;
}

}

