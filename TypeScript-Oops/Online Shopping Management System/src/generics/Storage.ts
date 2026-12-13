
export class Storage<T> {

    private items: T[] = [];

    public addItem(item: T): void {
        this.items.push(item);
    }

    public getItem(index: number): T {

        const item = this.items[index];

        if (item === undefined) {
            throw new Error("Invalid storage index.");
        }

        return item;
    }

    public getAllItems(): T[] {
        return [...this.items];
    }

    public getCount(): number {
        return this.items.length;
    }

    public displayItems(): void {
        console.log(this.items);
    }
}
