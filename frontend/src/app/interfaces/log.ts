import { User } from "./user";

export interface Log {
    user?: User;
    message?: string;
    createdAt?: Date;
}