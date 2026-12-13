"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
class Order {
    constructor(orderId, customerId, productName, quantity, unitPrice, totalAmount, status = "Confirmed") {
        this.orderId = orderId;
        this.customerId = customerId;
        this.productName = productName;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.totalAmount = totalAmount;
        this.status = status;
    }
    displayOrder() {
        console.log("\n========== ORDER INFORMATION ==========");
        console.log("Order ID     :", this.orderId);
        console.log("Customer ID  :", this.customerId);
        console.log("Product      :", this.productName);
        console.log("Quantity     :", this.quantity);
        console.log("Unit Price   :", `₹${this.unitPrice}`);
        console.log("Total Amount :", `₹${this.totalAmount}`);
        console.log("Status       :", this.status);
    }
}
exports.Order = Order;
//# sourceMappingURL=Order.js.map