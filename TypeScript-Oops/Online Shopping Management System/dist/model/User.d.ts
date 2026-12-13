export declare abstract class User {
    userId: number;
    protected name: string;
    private email;
    constructor(userId: number, name: string, email: string);
    abstract displayRole(): void;
    login(): void;
    getUserDetails(): void;
}
//# sourceMappingURL=User.d.ts.map