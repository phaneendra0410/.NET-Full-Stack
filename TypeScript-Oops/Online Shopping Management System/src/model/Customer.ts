
import { User } from "./User";
import { Product } from "./Product";

export class Customer extends User {

    private cart: Product[] = [];

    constructor(
        userId: number,
        name: string,
        email: string
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log("Role: CUSTOMER");
    }

    public viewProducts(products: Product[]): void {

        console.log("\n========== AVAILABLE PRODUCTS ==========");

        products.forEach(product => {
            product.displayProduct();
        });
    }

    public addToCart(product: Product): void {

        this.cart.push(product);

        console.log(
            `${product.getProductName()} added to cart.`
        );
    }

    // Method Overloading Signatures
    public placeOrder(productName: string): void;

    public placeOrder(
        productName: string,
        quantity: number
    ): void;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Method Implementation
    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero.");
        }

        console.log("\n========== ORDER DETAILS ==========");

        console.log("Customer    :", this.userId);
        console.log("Product     :", productName);
        console.log("Quantity    :", quantity);

        if (couponCode) {
            console.log("Coupon Code :", couponCode);
        }

        console.log("Order placed successfully!");
    }
}
