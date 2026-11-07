import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CategoryTotal } from '../../../../core/domain/finance-calculations';
import { BrlPipe } from '../../../../shared/pipes/brl.pipe';
import { LocalPercentPipe } from '../../../../shared/pipes/local-percent.pipe';

/** Expenses by category as a ranked list with thin bars; the largest category leads. */
@Component({
  selector: 'app-expenses-chart',
  imports: [BrlPipe, LocalPercentPipe, TranslocoPipe],
  template: `
    <p class="total">
      <span class="total__value tabular">{{ total() | brl }}</span>
      <span class="total__caption">{{ 'dashboard.expensesByCategory.caption' | transloco }}</span>
    </p>
    <ul class="ranking" role="list">
      @for (item of totals(); track item.category.id; let first = $first) {
        <li class="ranking__item">
          <span class="ranking__dot" [style.background]="item.category.color"></span>
          <span class="ranking__name">{{ item.category.name }}</span>
          <span class="ranking__share tabular">{{ item.share | localPercent }}</span>
          <span class="ranking__value tabular">{{ item.totalCents | brl }}</span>
          <span class="ranking__track" aria-hidden="true">
            <span
              class="ranking__bar"
              [class.ranking__bar--lead]="first"
              [style.width.%]="(item.share / maxShare()) * 100"
            ></span>
          </span>
        </li>
      }
    </ul>
  `,
  styleUrl: './expenses-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExpensesChartComponent {
  /** Sorted from the largest total down (see `expensesByCategory`). */
  readonly totals = input.required<readonly CategoryTotal[]>();

  protected readonly total = computed(() =>
    this.totals().reduce((sum, item) => sum + item.totalCents, 0),
  );
  protected readonly maxShare = computed(() =>
    Math.max(...this.totals().map((item) => item.share), Number.EPSILON),
  );
}
