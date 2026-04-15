import { expect } from '@playwright/test';
export class ListSection {
    constructor(page) {
        this.page = page;
        this.listContainer = page.locator('.categorycontainer').first();
        this.addListButton = page.locator('#addlist');
        this.editListInput = page.locator('#updatebox');
        this.saveListButton = page.locator('input[value="Save"]');
        this.deleteListButton = page.locator('.delete');
    }

    getList(list) {
        return this.listContainer.locator('li').filter({
            has: this.page.getByText(list, { exact: true })
        });
    }

    // prideda viena arba daugiau sarasu
    async addList(...lists) {
        for (const list of lists) {
            await this.addListButton.click();
            await this.editListInput.fill(list);
            await this.saveListButton.click();
        }
    }

    // pasirenka sarasa
    async selectList(list) {
        await this.getList(list).first().locator('span.listname').click();
    }

    // pakoreguoja viena arba daugiau sarasu
    async editList(lists) {
        for (const [list, edit] of lists) {
            await this.getList(list).first().locator('span.listname').dblclick();
            await this.editListInput.fill(edit);
            await this.saveListButton.click();
        }
    }
    
    // panaikina viena arba daugiau sarasu
    async deleteList(...lists) {
        for (const list of lists) {
            await this.getList(list).first().hover();
            await this.getList(list).first().locator(this.deleteListButton).click();
        }
    }

    //////// assertions
    // patikrina, ar sarasas egzistuoja
    async checkList(...lists) {
        for (const list of lists) {
            await expect(this.getList(list).first()).toBeVisible();
        }
    }

    // patikrina, ar pasirinktas tinkamas sarasas
    async checkSelectedList(list) {
        await expect(this.page.locator('#mytitle')).toHaveText(list);
    }

    // patikrina, ar sarasas panaikintas
    async checkDeletedList(...lists) {
        for (const list of lists) {
            await expect(this.getList(list)).toHaveCount(0);
        }
    }
}