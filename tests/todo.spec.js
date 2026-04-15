import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
// atsitiktinai sugeneruotos uzduotys
import { randomTasks } from '../helpers/test.data';

test.describe('to do section tests', () => {
  // puslapio inicijavimas
  let app;

  test.beforeEach(async ({ page }) => {
    app = new HomePage(page);
    await app.open();
  });

  test('add task', async () => {
    await app.toDoSection.addTask(randomTasks.task1);
    await app.toDoSection.addTask(randomTasks.task1);
    await app.toDoSection.addTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
    // assertions
    await app.toDoSection.checkTask(randomTasks.task1);
    await app.toDoSection.checkTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
  });

  test('edit task', async () => {
    await app.toDoSection.addTask(randomTasks.task1);
    await app.toDoSection.addTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
    await app.toDoSection.editTask([[randomTasks.task1, randomTasks.task3]]);
    await app.toDoSection.editTask([[randomTasks.task2, randomTasks.task4], [randomTasks.task3, randomTasks.task1], 
      [randomTasks.task4, randomTasks.task2]]);
    // assertions
    await app.toDoSection.checkTask(randomTasks.task1, randomTasks.task2, randomTasks.task3, randomTasks.task4);
  });

  test('remove task', async () => {
    await app.toDoSection.addTask(randomTasks.task1);
    await app.toDoSection.addTask(randomTasks.task1);
    await app.toDoSection.addTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
    await app.toDoSection.deleteTask(randomTasks.task1);
    await app.toDoSection.deleteTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
    // assertions
    await app.toDoSection.checkTask(randomTasks.task1);
    await app.toDoSection.checkDeletedTask(randomTasks.task2, randomTasks.task3, randomTasks.task4);
  });

  const defaultTask1 = "All done. Tick all the items off then hit the trash icon below.";
  const defaultTask2 = "Howdy. Let's get you up and running.";
  const defaultTask3 = "All changes are saved locally, automatically.";

  test('add tasks to completed tasks list', async () => {
    await app.toDoSection.completeTask(defaultTask1);
    await app.toDoSection.completeTask(defaultTask2, defaultTask3);
    // assertions
    await app.toDoSection.checkCompletedTask(defaultTask1, defaultTask2, defaultTask3);
  });

  test('remove tasks from completed tasks list', async () => {
    await app.toDoSection.completeTask(defaultTask1);
    await app.toDoSection.completeTask(defaultTask2, defaultTask3);
    await app.toDoSection.uncompleteTask(defaultTask1, defaultTask2, defaultTask3);
    // assertions
    await app.toDoSection.checkTask(defaultTask1, defaultTask2, defaultTask3);
  });

  test('delete tasks from completed tasks list', async() => {
    await app.toDoSection.completeTask(defaultTask1, defaultTask2, defaultTask3);
    await app.toDoSection.deleteCompletedTask(defaultTask2, defaultTask3);
    // assertions
    await app.toDoSection.checkDeletedCompletedTask(defaultTask2, defaultTask3);
  });

  test('delete all tasks from completed tasks list', async() => {
    await app.toDoSection.completeTask(defaultTask1, defaultTask2, defaultTask3);
    await app.toDoSection.deleteAllCompletedTasks();
    // assertions
    await app.toDoSection.checkDeletedCompletedTask(defaultTask1, defaultTask2, defaultTask3);
  });

  test('add task to tomorrow list', async() => {
    await app.toDoSection.addTask(randomTasks.task1, randomTasks.task4, randomTasks.task2);
    await app.toDoSection.addTaskToTomorrow(randomTasks.task1, randomTasks.task4, randomTasks.task2);
    // assertions
    await app.toDoSection.checkFutureTask(randomTasks.task1, randomTasks.task4, randomTasks.task2);
  });

  test('sort tasks randomly', async () => {
    await app.toDoSection.addTask(randomTasks.task1, randomTasks.task4, randomTasks.task2);
    const taskList1 = await app.toDoSection.getAllTodoTasks();
    await app.toDoSection.sortRandomly();
    const taskList2 = await app.toDoSection.getAllTodoTasks();
    // assertions
    await app.toDoSection.checkSortedTasks(taskList1, taskList2);
  });
});