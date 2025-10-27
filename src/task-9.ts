interface Container<T> {
    items: T[];
    addItem(item: T): void;
    getItem(index: number): T;
};

const numberContainer: Container<number> = {
    items: [12, 34, 56],
    addItem(item) {
        this.items.push(item);
    },
    getItem(index) {
        return this.items[index];
    }
};

const stringContainer: Container<string> = {
    items: ['1', '2', '3'],
    addItem(item) {
        this.items.push(item);
    },
    getItem(index) {
        return this.items[index];
    }
}

function getLastElement<T>(container: Container<T>): T {return container.items[container.items.length - 1]};

numberContainer.addItem(78);
console.log(numberContainer.items);
console.log(numberContainer.getItem(2));

console.log(stringContainer.getItem(0));
console.log(stringContainer.getItem(10));
console.log(getLastElement<number>(numberContainer));
