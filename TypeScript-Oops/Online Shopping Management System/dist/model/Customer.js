"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.cart = [];
    }
    displayRole() {
        console.log("Role: CUSTOMER");
    }
    viewProducts(products) {
        console.log("\n========== AVAILABLE PRODUCTS ==========");
        products.forEach(product => {
            product.displayProduct();
        });
    }
    addToCart(product) {
        this.cart.push(product);
        console.log(`${product.getProductName()} added to cart.`);
    }
    // Method Implementation
    placeOrder(productName, quantity = 1, couponCode) {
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
exports.Customer = Customer;
//# sourceMappingURL=Customer.js.map