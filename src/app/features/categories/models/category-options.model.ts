export interface ColorOption {
  readonly value: string;
  /** Translation key. */
  readonly label: string;
}

/** Palette offered in the category form. Mid-tone colors that read well on light and dark. */
export const CATEGORY_COLORS: readonly ColorOption[] = [
  { value: '#6b7fb8', label: 'categories.colors.violet' },
  { value: '#8a6bb8', label: 'categories.colors.purple' },
  { value: '#c4577a', label: 'categories.colors.pink' },
  { value: '#b85450', label: 'categories.colors.red' },
  { value: '#c8743a', label: 'categories.colors.orange' },
  { value: '#b8912e', label: 'categories.colors.mustard' },
  { value: '#3f9a63', label: 'categories.colors.green' },
  { value: '#2f9a8f', label: 'categories.colors.teal' },
  { value: '#3f86a8', label: 'categories.colors.petrol' },
  { value: '#3f7cc0', label: 'categories.colors.blue' },
  { value: '#5b6b9a', label: 'categories.colors.slate' },
  { value: '#8a8f98', label: 'categories.colors.gray' },
];

export interface IconOption {
  readonly name: string;
  readonly label: string;
}

/** Material Symbols available for categories; `label` is the translation key of its name. */
export const CATEGORY_ICONS: readonly IconOption[] = [
  { name: 'payments', label: 'categories.icons.payments' },
  { name: 'work', label: 'categories.icons.work' },
  { name: 'trending_up', label: 'categories.icons.trending_up' },
  { name: 'savings', label: 'categories.icons.savings' },
  { name: 'card_giftcard', label: 'categories.icons.card_giftcard' },
  { name: 'home', label: 'categories.icons.home' },
  { name: 'restaurant', label: 'categories.icons.restaurant' },
  { name: 'shopping_cart', label: 'categories.icons.shopping_cart' },
  { name: 'directions_car', label: 'categories.icons.directions_car' },
  { name: 'directions_bus', label: 'categories.icons.directions_bus' },
  { name: 'local_gas_station', label: 'categories.icons.local_gas_station' },
  { name: 'favorite', label: 'categories.icons.favorite' },
  { name: 'medication', label: 'categories.icons.medication' },
  { name: 'fitness_center', label: 'categories.icons.fitness_center' },
  { name: 'sports_esports', label: 'categories.icons.sports_esports' },
  { name: 'movie', label: 'categories.icons.movie' },
  { name: 'flight', label: 'categories.icons.flight' },
  { name: 'school', label: 'categories.icons.school' },
  { name: 'menu_book', label: 'categories.icons.menu_book' },
  { name: 'subscriptions', label: 'categories.icons.subscriptions' },
  { name: 'wifi', label: 'categories.icons.wifi' },
  { name: 'bolt', label: 'categories.icons.bolt' },
  { name: 'water_drop', label: 'categories.icons.water_drop' },
  { name: 'shopping_bag', label: 'categories.icons.shopping_bag' },
  { name: 'checkroom', label: 'categories.icons.checkroom' },
  { name: 'pets', label: 'categories.icons.pets' },
  { name: 'child_care', label: 'categories.icons.child_care' },
  { name: 'receipt_long', label: 'categories.icons.receipt_long' },
  { name: 'account_balance', label: 'categories.icons.account_balance' },
  { name: 'more_horiz', label: 'categories.icons.more_horiz' },
];
