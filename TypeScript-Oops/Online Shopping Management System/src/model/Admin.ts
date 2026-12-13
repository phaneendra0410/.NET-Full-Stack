
import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(
        userId: number,
        name: string,
        email: string
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log("Role: ADMINISTRATOR");
    }

    public addProduct(product: Product): void {

        const exists = this.products.some(
            item => item.getProductId() === product.getProductId()
        );

        if (exists) {
            throw new Error("Product ID already exists.");
        }

        this.products.push(product);

        console.log(
            `${product.getProductName()} added successfully.`
        );
    }

    public updateProduct(
        productId: number,
        newName: string,
        newPrice: number
    ): void {

        const product = this.products.find(
            item => item.getProductId() === productId
        );

        if (!product) {
            throw new Error("Product not found.");
        }

        product.setProductName(newName);
        product.setPrice(newPrice);

        console.log("Product updated successfully.");
    }

    public deleteProduct(productId: number): void {

        const index = this.products.findIndex(
            item => item.getProductId() === productId
        );

        if (index === -1) {
            throw new Error("Product not found.");
        }

        const removed = this.products.splice(index, 1);

        console.log(
            `${removed[0]!.getProductName()} deleted successfully.`
        );
    }

    public getProducts(): Product[] {
        return [...this.products];
    }
}
