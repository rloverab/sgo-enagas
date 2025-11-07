import { Person } from "./person";

export interface User {
    person?: Person;
    email?: string;
    office?: string;
    role?: string[];
    isActive?: boolean;
}