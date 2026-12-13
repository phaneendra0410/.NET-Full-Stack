"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Required = Required;
exports.validateRequired = validateRequired;
const requiredProperties = new WeakMap();
function Required(target, propertyKey) {
    const properties = requiredProperties.get(target) || [];
    properties.push(propertyKey);
    requiredProperties.set(target, properties);
}
function validateRequired(instance) {
    const prototype = Object.getPrototypeOf(instance);
    const properties = requiredProperties.get(prototype) || [];
    for (const property of properties) {
        const value = instance[property];
        if (value === undefined ||
            value === null ||
            (typeof value === "string" && value.trim() === "")) {
            throw new Error(`Validation Failed: ${property} is required.`);
        }
    }
    console.log("[PROPERTY DECORATOR] All required properties are valid.");
}
//# sourceMappingURL=Required.js.map