"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
function LogMethod(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[METHOD DECORATOR] Executing: ${propertyKey}`);
        const result = originalMethod.apply(this, args);
        console.log(`[METHOD DECORATOR] Completed: ${propertyKey}`);
        return result;
    };
    return descriptor;
}
//# sourceMappingURL=LogMethod.js.map