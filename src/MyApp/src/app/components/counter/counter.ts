import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count = signal(0);

  increase() {
    this.count.update((value) => value + 1);
  }

  decrease(){
    this.count.update((value)=> value - 1);
  }

  reset(){
    this.count.set(0);
  }
}
