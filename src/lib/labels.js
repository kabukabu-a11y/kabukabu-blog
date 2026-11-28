export const CATEGORY_LABEL = {
  guide: 'ガイド',
  review: 'ガジェットレビュー',
};
export const TYPE_LABEL = {
  guide: 'ガイド',
  review: 'レビュー',
  log: '実験ログ',
};
export function fmtDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
