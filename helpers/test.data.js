import { faker } from '@faker-js/faker';

export const randomTasks = {
    task1: faker.lorem.words(8),
    task2: faker.word.words(5),
    task3: faker.food.dish(),
    task4: faker.company.buzzPhrase(),
};

export const randomLists = {
    list1: faker.lorem.sentence(),
    list2: faker.word.words(6),
    list3: faker.animal.cat(),
    list4: faker.book.series(),
};