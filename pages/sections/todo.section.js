import { expect } from '@playwright/test';
export class ToDoSection {
    constructor(page) {
        this.page = page;
        this.taskList = page.locator('#mytodos');
        this.doneTaskList = page.locator('#mydonetodos');
        this.futureTaskList = page.locator('#tomorrowitemspanel > ul');
        this.newTaskInput = page.locator('#newtodo');
        this.taskEditInput = page.locator('#updatebox');
        this.saveEditButton = page.locator('input[value="Save"]');
        this.deleteButton = page.locator('.delete');
        this.toggleButton = page.locator('input[type="checkbox"]');
        this.deleteAllButton = page.locator('.purge');
        this.tomorrowTitle = page.locator('#tomorrowtitle');
        this.futureListArrow = page.locator('#tomorrowarrow');
        this.sorterButton = page.locator('#sortbutton');
    }

    getTodoTask(task) {
        return this.taskList.locator('li').filter({
            has: this.page.getByText(task, { exact: true })
        });
    }

    getAllTodoTasks() {
        return this.taskList.locator('li span').allTextContents();
    }

    getCompletedTodoTask(task) {
        return this.doneTaskList.locator('li').filter({
            has: this.page.getByText(task, { exact: true })
        });
    }

    getFutureTodoTask(task) {
        return this.futureTaskList.locator('li').filter({
            has: this.page.getByText(task, { exact: true })
        });
    }

    // prideda viena arba daugiau uzduociu
    async addTask(...tasks) {
        for (const task of tasks) {
            await this.newTaskInput.fill(task);
            await this.newTaskInput.press('Enter');
        }
    }

    // koreguoja viena arba daugiau uzduociu
    async editTask(tasks) {
        for (const [task, edit] of tasks) {
            await this.getTodoTask(task).first().dblclick();
            await this.taskEditInput.fill(edit);
            await this.saveEditButton.click();
        }
    }

    // panaikina viena arba daugiau uzduociu
    async deleteTask(...tasks) {
        for (const task of tasks) {
            await this.getTodoTask(task).first().hover();
            await this.getTodoTask(task).first().locator(this.deleteButton).click();
            // uzduoties naikinimas turi animacija
            await this.getTodoTask(task).first().waitFor({ state: 'hidden' });
        }
    }

    // prideda viena arba daugiau uzduociu i complete sarasa
    async completeTask(...tasks) {
        for (const task of tasks) {
            await this.getTodoTask(task).first().locator(this.toggleButton).click();
            // uzduoties perkelimas turi animacija
            await this.getCompletedTodoTask(task).first().waitFor({ state: 'visible' });
        }
    }

    // pasalina viena arba daugiau uzduociu is complete saraso
    async uncompleteTask(...tasks) {
        for (const task of tasks) {
            await this.getCompletedTodoTask(task).first().locator(this.toggleButton).click();
            // uzduoties perkelimas turi animacija
            await this.getTodoTask(task).first().waitFor({ state: 'visible' });
        }
    }

    // panaikina viena arba daugiau atliktu uzduociu
    async deleteCompletedTask(...tasks) {
        for (const task of tasks) {
            await this.getCompletedTodoTask(task).first().hover();
            await this.getCompletedTodoTask(task).first().locator(this.deleteButton).click();
            // uzduoties naikinimas turi animacija
            await this.getCompletedTodoTask(task).first().waitFor({ state: 'hidden' });
        }
    }

    // panaikina visas atliktas uzduotis
    async deleteAllCompletedTasks() {
        await this.deleteAllButton.click();
    }

    // prideda viena arba daugiau uzduociu i tomorrow sarasa
    async addTaskToTomorrow(...tasks) {
        for (const task of tasks) {
            await this.getTodoTask(task).first().dragTo(this.tomorrowTitle);
        }
    }

    // surikiuoja sarasa atsitiktine tvarka
    async sortRandomly() {
        await this.sorterButton.hover();
        await this.page.getByTitle('Shuffle todo items').click();
    }

    //////// assertions
    // patikrina, ar uzduotis egzistuoja
    async checkTask(...tasks) {
        for (const task of tasks) {
            await expect(this.getTodoTask(task).first()).toBeVisible();
        }
    }

    // patikrina, ar uzduotis panaikinta
    async checkDeletedTask(...tasks) {
        for (const task of tasks) {
            await expect(this.getTodoTask(task)).toHaveCount(0);
        }
    }

    // patikrina, ar uzduotis atlikta
    async checkCompletedTask(...tasks) {
        for (const task of tasks) {
            await expect(this.getCompletedTodoTask(task)).toBeVisible();
        }
    }

    // patikrina, ar atlikta uzduotis panaikinta
    async checkDeletedCompletedTask(...tasks) {
        for (const task of tasks) {
            await expect(this.getCompletedTodoTask(task)).toHaveCount(0);
        }
    }

    // patikrina, ar uzduotis yra tomorrow sarase
    async checkFutureTask(...tasks) {
        await this.futureListArrow.click();
        for (const task of tasks) {
            await expect(this.getFutureTodoTask(task)).toBeVisible();
        }
    }

    // patikrina, ar sarasas surikiuotas atsitiktine tvarka
    async checkSortedTasks(list1, list2) {
        // ar sarasai turi vienodas uzduotis (isrikiuoja juos alfabetine tvarka)
        expect([...list1].sort()).toEqual([...list2].sort());
        // ar persirikiavo
        expect(list1).not.toEqual(list2);
    }
}
