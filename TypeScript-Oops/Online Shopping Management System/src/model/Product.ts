
export class Product {

    private productId: number;
    private productName: string;
    private price: number;

    constructor(
        productId: number,
        productName: string,
        price: number
    ) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }

    // Product ID getter
    public getProductId(): number {
        return this.productId;
    }

    // Product name getter and setter
    public getProductName(): string {
        return this.productName;
    }

    public setProductName(name: string): void {
        if (name.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }

        this.productName = name;
    }

    // Price getter and setter
    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Product price cannot be negative.");
        }

        this.price = price;
    }

    public displayProduct(): void {
        console.log("--------------------------------");
        console.log("Product ID   :", this.productId);
        console.log("Product Name :", this.productName);
        console.log("Price        :", `₹${this.price}`);
        console.log("--------------------------------");
    }
}
