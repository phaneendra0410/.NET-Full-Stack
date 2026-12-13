
export type OrderStatus = "Pending" | "Confirmed" | "Delivered" | "Cancelled";

export class Order {

    constructor(
        public orderId: string,
        public customerId: number,
        public productName: string,
        public quantity: number,
        public unitPrice: number,
        public totalAmount: number,
        public status: OrderStatus = "Confirmed"
    ) {}

    public displayOrder(): void {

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
