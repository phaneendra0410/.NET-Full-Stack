
export function LogClass<T extends Function>(target: T): T {
    console.log(
        `[CLASS DECORATOR] Class "${target.name}" has been registered.`
    );

    return target;
}
