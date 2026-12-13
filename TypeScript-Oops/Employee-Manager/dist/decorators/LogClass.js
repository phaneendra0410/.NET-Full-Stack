"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
function LogClass(target) {
    console.log(`[CLASS DECORATOR] Class "${target.name}" has been registered.`);
    return target;
}
//# sourceMappingURL=LogClass.js.map