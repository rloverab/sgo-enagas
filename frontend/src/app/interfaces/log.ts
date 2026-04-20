import { UserResponse } from "../services/auth/auth.service";

export interface Log {
    user?: UserResponse;
    message?: string;
    createdAt?: Date;
}