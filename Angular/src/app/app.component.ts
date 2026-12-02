import { Component, ChangeDetectionStrategy, computed, signal } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import type { DxButtonTypes } from 'devextreme-angular/ui/button';

@Component({
    selector: 'app-root',
    imports: [DxButtonModule],
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'Angular';

  counter = signal(0);

  buttonText = computed(() => `Click count: ${this.counter()}`);

  onClick(_e: DxButtonTypes.ClickEvent): void {
    this.counter.update((value) => value + 1);
  }
}
