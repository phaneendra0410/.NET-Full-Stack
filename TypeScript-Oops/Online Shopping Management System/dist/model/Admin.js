"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_js_1 = require("./User.js");
class Admin extends User_js_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    displayRole() {
        console.log("Role: ADMINISTRATOR");
    }
    addProduct(product) {
        const exists = this.products.some(item => item.getProductId() === product.getProductId());
        if (exists) {
            throw new Error("Product ID already exists.");
        }
        this.products.push(product);
        console.log(`${product.getProductName()} added successfully.`);
    }
    updateProduct(productId, newName, newPrice) {
        const product = this.products.find(item => item.getProductId() === productId);
        if (!product) {
            throw new Error("Product not found.");
        }
        product.setProductName(newName);
        product.setPrice(newPrice);
        console.log("Product updated successfully.");
    }
    deleteProduct(productId) {
        const index = this.products.findIndex(item => item.getProductId() === productId);
        if (index === -1) {
            throw new Error("Product not found.");
        }
        const removed = this.products.splice(index, 1);
        console.log(`${removed[0].getProductName()} deleted successfully.`);
    }
    getProducts() {
        return [...this.products];
    }
}
exports.Admin = Admin;
//# sourceMappingURL=Admin.js.map