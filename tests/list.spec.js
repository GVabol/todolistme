import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
// atsitiktinai sugeneruoti sarasai
import { randomLists } from '../helpers/test.data';

test.describe('list section tests', () => {
  // puslapio inicijavimas
  let app;

  test.beforeEach(async ({ page }) => {
    app = new HomePage(page);
    await app.open();
  });
  
  test('add new list', async () => {
    await app.listSection.addList(randomLists.list1, randomLists.list2, randomLists.list3);
    await app.listSection.addList(randomLists.list1, randomLists.list2, randomLists.list3, randomLists.list4);
    // assertions
    await app.listSection.checkList(randomLists.list1, randomLists.list2, randomLists.list3, randomLists.list4);
  });

  const defaultList1 = "Example template";
  const defaultList2 = "Today's Tasks";

  test('select a list', async () => {
    await app.listSection.selectList(defaultList1);
    await app.listSection.addList(defaultList1);
    // assertions
    await app.listSection.checkSelectedList(defaultList1);
  });

  test('update a list', async () => {
    await app.listSection.editList([[defaultList1, randomLists.list1], [defaultList2, randomLists.list2]]);
    await app.listSection.addList(randomLists.list3);
    await app.listSection.checkList(randomLists.list1, randomLists.list2, randomLists.list3);
  });

  test('delete a list', async() => {
    await app.listSection.addList(randomLists.list1, randomLists.list2, randomLists.list3, randomLists.list4);
    await app.listSection.deleteList(randomLists.list1, randomLists.list2, randomLists.list3);
    // assertions
    await app.listSection.checkDeletedList(randomLists.list1, randomLists.list2, randomLists.list3);
  });
});