import { Step } from "./step_v2";
import { User } from "./user";

export interface ExecutedStep {
    step?:Step
    user?:User
    createdAt?: Date;
}