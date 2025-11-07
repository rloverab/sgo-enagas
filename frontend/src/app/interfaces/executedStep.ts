import { Step } from "./step";
import { User } from "./user";

export interface ExecutedStep {
    step?:Step
    user?:User
    createdAt?: Date;
}