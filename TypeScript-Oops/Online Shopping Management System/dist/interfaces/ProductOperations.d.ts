import { Product } from './../model/Product.js';
export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(productId: number, newName: string, newPrice: number): void;
    deleteProduct(productId: number): void;
}
//# sourceMappingURL=ProductOperations.d.ts.map