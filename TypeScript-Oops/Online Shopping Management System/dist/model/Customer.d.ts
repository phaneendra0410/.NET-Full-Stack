import { User } from "./User";
import { Product } from "./Product";
export declare class Customer extends User {
    private cart;
    constructor(userId: number, name: string, email: string);
    displayRole(): void;
    viewProducts(products: Product[]): void;
    addToCart(product: Product): void;
    placeOrder(productName: string): void;
    placeOrder(productName: string, quantity: number): void;
    placeOrder(productName: string, quantity: number, couponCode: string): void;
}
//# sourceMappingURL=Customer.d.ts.map