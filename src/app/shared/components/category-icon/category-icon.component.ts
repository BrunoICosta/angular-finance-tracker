import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/** Round badge with the category icon and a dot in its color. Decorative: pair it with a text label. */
@Component({
  selector: 'app-category-icon',
  imports: [MatIconModule],
  template: `<mat-icon aria-hidden="true">{{ icon() }}</mat-icon>`,
  host: {
    '[style.--category-color]': 'color()',
    '[style.width.px]': 'size()',
    '[style.height.px]': 'size()',
  },
  styles: `
    :host {
      position: relative;
      display: inline-grid;
      flex: none;
      place-items: center;
      border-radius: 50%;
      color: var(--mat-sys-on-surface-variant);
      background: var(--mat-sys-surface-container);
    }
    /* The category color lives in a small dot, so lists stay calm. */
    :host::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--category-color);
      box-shadow: 0 0 0 2px var(--app-card);
    }
    mat-icon {
      width: 20px;
      height: 20px;
      font-size: 20px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoryIconComponent {
  readonly icon = input.required<string>();
  readonly color = input.required<string>();
  readonly size = input(36);
}
