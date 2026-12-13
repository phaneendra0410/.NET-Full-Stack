
export abstract class User {

    constructor(
        public userId: number,
        protected name: string,
        private email: string
    ) {}

    abstract displayRole(): void;

    public login(): void {
        console.log(
            `${this.name} logged in successfully.`
        );
    }

    public getUserDetails(): void {
        console.log("User ID :", this.userId);
        console.log("Name    :", this.name);
        console.log("Email   :", this.email);
    }
}
