export type OrderStatus = "Pending" | "Confirmed" | "Delivered" | "Cancelled";
export declare class Order {
    orderId: string;
    customerId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
    totalAmount: number;
    status: OrderStatus;
    constructor(orderId: string, customerId: number, productName: string, quantity: number, unitPrice: number, totalAmount: number, status?: OrderStatus);
    displayOrder(): void;
}
//# sourceMappingURL=Order.d.ts.map