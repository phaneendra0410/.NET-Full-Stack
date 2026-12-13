import { Admin } from './model/Admin';
import { Customer } from './model/Customer';
import { Order } from './model/Order';
import { Product } from './model/Product';


import { Storage } from "./generics/Storage.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";

// Create generic storage for different data types
const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

console.log("\n==========================================");
console.log("       ONLINE SHOPPING MANAGEMENT");
console.log("==========================================");

// 1. Create Admin
console.log("\n========== ADMIN LOGIN ==========");

const admin = new Admin(
    1,
    "Phani",
    "admin@shopping.com"
);

admin.login();
admin.displayRole();
admin.getUserDetails();

// 2. Admin adds products
console.log("\n========== ADD PRODUCTS ==========");

const product1 = new Product(
    101,
    "Laptop",
    55000
);

const product2 = new Product(
    102,
    "Smartphone",
    25000
);

const product3 = new Product(
    103,
    "Headphones",
    2000
);

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

// Store products using Generics
admin.getProducts().forEach(product => {
    productStorage.addItem(product);
});

// 3. Display products
console.log("\n========== PRODUCT CATALOG ==========");

productStorage.getAllItems().forEach(product => {
    product.displayProduct();
});

// 4. Update a product
console.log("\n========== UPDATE PRODUCT ==========");

admin.updateProduct(
    103,
    "Wireless Headphones",
    2500
);

// 5. Create Customer
console.log("\n========== CUSTOMER LOGIN ==========");

const customer = new Customer(
    201,
    "Rahul Sharma",
    "rahul@gmail.com"
);

customer.login();
customer.displayRole();
customer.getUserDetails();

customerStorage.addItem(customer);

// 6. Customer views products
console.log("\n========== CUSTOMER PRODUCT VIEW ==========");

customer.viewProducts(admin.getProducts());

// 7. Method Overloading
console.log("\n========== METHOD OVERLOADING ==========");

customer.placeOrder("Laptop");

customer.placeOrder("Smartphone", 2);

customer.placeOrder("Wireless Headphones", 2, "SAVE10");

// 8. Shopping Utility Calculations
console.log("\n========== SHOPPING CALCULATIONS ==========");

const unitPrice = product1.getPrice();
const quantity = 1;
const discountPercentage = 10;

const subtotal = unitPrice * quantity;

const discount = ShoppingUtils.calculateDiscount(
    subtotal,
    discountPercentage
);

const total = ShoppingUtils.calculateTotal(
    unitPrice,
    quantity,
    discountPercentage
);

console.log("Subtotal :", `₹${subtotal}`);
console.log("Discount :", `₹${discount}`);
console.log("Final Total :", `₹${total}`);

// 9. Create and store Order
console.log("\n========== PLACE FINAL ORDER ==========");

const order = new Order(
    ShoppingUtils.generateOrderId(),
    customer.userId,
    product1.getProductName(),
    quantity,
    unitPrice,
    total,
    "Confirmed"
);

orderStorage.addItem(order);

order.displayOrder();

// 10. Generic storage for all entities
console.log("\n========== STORAGE SUMMARY ==========");

console.log("Total Products  :", productStorage.getCount());
console.log("Total Customers :", customerStorage.getCount());
console.log("Total Orders    :", orderStorage.getCount());

// 11. Delete Product
console.log("\n========== DELETE PRODUCT ==========");

admin.deleteProduct(102);

// 12. Final product list
console.log("\n========== FINAL PRODUCT LIST ==========");

admin.getProducts().forEach(product => {
    product.displayProduct();
});

console.log("\n==========================================");
console.log(" ONLINE SHOPPING APPLICATION COMPLETED ");
console.log("==========================================");
