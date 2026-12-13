
export function LogMethod(
    target: object,
    propertyKey: string,
    descriptor: PropertyDescriptor
): PropertyDescriptor {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: unknown[]) {
        console.log(`[METHOD DECORATOR] Executing: ${propertyKey}`);

        const result = originalMethod.apply(this, args);

        console.log(`[METHOD DECORATOR] Completed: ${propertyKey}`);

        return result;
    };

    return descriptor;
}
