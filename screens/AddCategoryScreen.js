import React from 'react';
import { Screen, Card, Field, T, Chips, Button } from './ScreenKit';
export default function AddCategoryScreen({
  go,
  page
}) {
  const edit = page === 'editCategory';
  return <Screen title={edit ? 'Edit Category' : 'Add Category'} go={go}><Card><Field label="Category Name" placeholder="e.g. Healthcare" initial={edit ? 'Food' : ''} /><Field label="Monthly Budget" placeholder="Enter amount" initial={edit ? '20000' : ''} type="number" /><T bold>Choose an icon</T><Chips items={['☕', '▣', '♧', '⌂', '♡', '▤', '▧', '☆', '⌁', '▸', '＋', '…']} initial={11} /></Card><Button onPress={() => go('budgets')}>Save Category</Button></Screen>;
}
