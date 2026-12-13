"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    login() {
        console.log(`${this.name} logged in successfully.`);
    }
    getUserDetails() {
        console.log("User ID :", this.userId);
        console.log("Name    :", this.name);
        console.log("Email   :", this.email);
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map