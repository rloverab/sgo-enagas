import { User } from "./user";

export class Log {
    public user?: User;
    public message?: string;
    public createdAt?: Date;

    constructor(user?:User, message?: string, createdAt?: Date){
        this.user = user
        this.message = message
        this.createdAt = createdAt
    }
}