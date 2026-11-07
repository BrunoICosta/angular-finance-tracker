import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { BrlPipe } from '../../../../shared/pipes/brl.pipe';

export type SummaryTone = 'balance' | 'income' | 'expense';

@Component({
  selector: 'app-summary-card',
  imports: [BrlPipe],
  template: `
    <span class="card__label">{{ label() }}</span>
    <p class="card__value tabular" [class.card__value--negative]="valueCents() < 0">
      {{ valueCents() | brl }}
    </p>
    @if (hint()) {
      <p class="card__hint">{{ hint() }}</p>
    }
  `,
  host: { '[class]': '"card card--" + tone()' },
  styleUrl: './summary-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SummaryCardComponent {
  readonly label = input.required<string>();
  readonly valueCents = input.required<number>();
  readonly tone = input<SummaryTone>('balance');
  readonly hint = input<string>();
}
