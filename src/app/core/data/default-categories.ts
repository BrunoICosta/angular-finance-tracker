import { AppLang } from '../i18n/language';
import { Category } from '../models';
import { demoLabel } from './demo-labels';

/** Starter categories. Stable ids keep demo data and CSV round-trips predictable. */
export const DEFAULT_CATEGORIES: readonly Category[] = [
  { id: 'cat-salary', name: 'Salário', type: 'income', color: '#3f9a63', icon: 'payments' },
  { id: 'cat-freelance', name: 'Freelance', type: 'income', color: '#3f86a8', icon: 'work' },
  {
    id: 'cat-investments',
    name: 'Investimentos',
    type: 'income',
    color: '#6b7fb8',
    icon: 'trending_up',
  },
  {
    id: 'cat-other-income',
    name: 'Outras receitas',
    type: 'income',
    color: '#7a8a94',
    icon: 'savings',
  },
  { id: 'cat-housing', name: 'Moradia', type: 'expense', color: '#5b6b9a', icon: 'home' },
  { id: 'cat-food', name: 'Alimentação', type: 'expense', color: '#c8743a', icon: 'restaurant' },
  {
    id: 'cat-transport',
    name: 'Transporte',
    type: 'expense',
    color: '#3f7cc0',
    icon: 'directions_car',
  },
  { id: 'cat-health', name: 'Saúde', type: 'expense', color: '#c4577a', icon: 'favorite' },
  { id: 'cat-leisure', name: 'Lazer', type: 'expense', color: '#2f9a8f', icon: 'sports_esports' },
  { id: 'cat-education', name: 'Educação', type: 'expense', color: '#b8912e', icon: 'school' },
  {
    id: 'cat-subscriptions',
    name: 'Assinaturas',
    type: 'expense',
    color: '#8a6bb8',
    icon: 'subscriptions',
  },
  { id: 'cat-shopping', name: 'Compras', type: 'expense', color: '#b85450', icon: 'shopping_bag' },
  {
    id: 'cat-other-expense',
    name: 'Outras despesas',
    type: 'expense',
    color: '#8a8f98',
    icon: 'more_horiz',
  },
];

/** Default categories with names in the given language. */
export function defaultCategories(lang: AppLang = 'pt-BR'): Category[] {
  return DEFAULT_CATEGORIES.map((category) => ({
    ...category,
    name: demoLabel(category.name, lang),
  }));
}
