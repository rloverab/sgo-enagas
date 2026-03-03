import { UserResponse } from "./user-response";

export interface PersonalDesignado {
    supervisores: UserResponse[];
    tecnicos: UserResponse[];
}