import { Component, computed, input, output, signal } from '@angular/core';

@Component({
  selector: 'counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  title = input.required<string>();

  countChanged = output<number>();

  count = signal(0);

  doubleCount = computed(() => this.count() * 2);

  users = signal(['Juan', 'Pepe', 'Toro']);

  increment() {
    this.count.update((value) => value + 1);
    this.countChanged.emit(this.count());
  }

  decrement() {
    this.count.update((value) => value - 1);
    this.countChanged.emit(this.count());
  }
}
