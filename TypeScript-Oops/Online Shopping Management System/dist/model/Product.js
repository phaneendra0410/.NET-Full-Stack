"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        this.price = price;
    }
    // Product ID getter
    getProductId() {
        return this.productId;
    }
    // Product name getter and setter
    getProductName() {
        return this.productName;
    }
    setProductName(name) {
        if (name.trim() === "") {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = name;
    }
    // Price getter and setter
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Product price cannot be negative.");
        }
        this.price = price;
    }
    displayProduct() {
        console.log("--------------------------------");
        console.log("Product ID   :", this.productId);
        console.log("Product Name :", this.productName);
        console.log("Price        :", `₹${this.price}`);
        console.log("--------------------------------");
    }
}
exports.Product = Product;
//# sourceMappingURL=Product.js.map