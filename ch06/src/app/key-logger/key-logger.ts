import { Component, viewChild, signal, ElementRef, afterNextRender } from '@angular/core';
import { fromEvent, map, filter } from 'rxjs';

@Component({
  selector: 'app-key-logger',
  imports: [],
  templateUrl: './key-logger.html',
  styleUrl: './key-logger.scss',
})
export class KeyLogger {
  input = viewChild<ElementRef>('keyCtrl');
  keys = signal('');

  constructor() {
    afterNextRender(() => {
      const el = this.input()!.nativeElement;
      const logger$ = fromEvent<KeyboardEvent>(el, 'keyup');
      
      logger$.pipe(
        map(e => e.key.charCodeAt(0)),
        filter(code => (
          code > 31 && (code < 48 || code > 57)
        ) === false)
      ).subscribe(val => this.keys.update(k =>
        k += String.fromCharCode(val))
      );
    });
  }
}
