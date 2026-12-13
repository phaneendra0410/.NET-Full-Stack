import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";
export declare class Admin extends User implements ProductOperations {
    private products;
    constructor(userId: number, name: string, email: string);
    displayRole(): void;
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
    getProducts(): Product[];
}
//# sourceMappingURL=Admin.d.ts.map