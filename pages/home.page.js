import { expect } from '@playwright/test';
import { ToDoSection } from './sections/todo.section';
import { ListSection } from '../pages/sections/list.section';

export class HomePage {
    constructor(page) {
        this.page = page;
        // gauna puslapio To do sekcija
        this.toDoSection = new ToDoSection(page);
        // gauna puslapio List sekcija
        this.listSection = new ListSection(page);
    }
    
    // atidaro puslapi
    async open() {
        await this.page.goto('https://todolistme.net/');
    }

    //////// assertions
    // patikrina, ar puslapis veikia (smoke test)
    async check() {
        // puslapio pavadinimas
        await expect(this.page.locator('h1')).toHaveText('TodoListMe');

        // sekcijos dalis
        await expect(this.page.locator('#mainstuffcontainer')).toBeVisible();

        // saraso dalis
        await expect(this.page.locator('#listmanager')).toBeVisible();
    }

}