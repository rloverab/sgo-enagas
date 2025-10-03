export class Log {
    public message?: string;
    public createdAt?: Date;

    constructor(message?: string, createdAt?: Date){
        this.message = message
        this.createdAt = createdAt
    }
}