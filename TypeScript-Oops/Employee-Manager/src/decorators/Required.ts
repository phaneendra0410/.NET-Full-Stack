
const requiredProperties = new WeakMap<object, string[]>();

export function Required(target: object, propertyKey: string): void {

    const properties = requiredProperties.get(target) || [];

    properties.push(propertyKey);

    requiredProperties.set(target, properties);
}

export function validateRequired(instance: object): void {

    const prototype = Object.getPrototypeOf(instance);

    const properties = requiredProperties.get(prototype) || [];

    for (const property of properties) {

        const value = (instance as Record<string, unknown>)[property];

        if (
            value === undefined ||
            value === null ||
            (typeof value === "string" && value.trim() === "")
        ) {
            throw new Error(`Validation Failed: ${property} is required.`);
        }
    }

    console.log("[PROPERTY DECORATOR] All required properties are valid.");
}
