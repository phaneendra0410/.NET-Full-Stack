"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    function calculateDiscount(amount, discountPercentage) {
        if (amount < 0 || discountPercentage < 0 || discountPercentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }
        return amount * discountPercentage / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity, discountPercentage = 0) {
        if (price < 0 || quantity <= 0) {
            throw new Error("Invalid price or quantity.");
        }
        const subtotal = price * quantity;
        const discount = calculateDiscount(subtotal, discountPercentage);
        return subtotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        return `ORD-${Date.now()}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map