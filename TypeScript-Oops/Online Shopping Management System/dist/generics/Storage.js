"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        const item = this.items[index];
        if (item === undefined) {
            throw new Error("Invalid storage index.");
        }
        return item;
    }
    getAllItems() {
        return [...this.items];
    }
    getCount() {
        return this.items.length;
    }
    displayItems() {
        console.log(this.items);
    }
}
exports.Storage = Storage;
//# sourceMappingURL=Storage.js.map