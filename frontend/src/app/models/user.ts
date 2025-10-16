import { Person } from "./person";

export class User {
    public person?: Person;
    public email?: string;
    public office?: string;
    public role?: string[];
    public isActive?: boolean;
}