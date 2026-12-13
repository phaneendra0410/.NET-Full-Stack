
export namespace ShoppingUtils {

    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {

        if (amount < 0 || discountPercentage < 0 || discountPercentage > 100) {
            throw new Error("Invalid amount or discount percentage.");
        }

        return amount * discountPercentage / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number,
        discountPercentage: number = 0
    ): number {

        if (price < 0 || quantity <= 0) {
            throw new Error("Invalid price or quantity.");
        }

        const subtotal = price * quantity;

        const discount = calculateDiscount(
            subtotal,
            discountPercentage
        );

        return subtotal - discount;
    }

    export function generateOrderId(): string {

        return `ORD-${Date.now()}`;
    }
}
