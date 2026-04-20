import { UserResponse } from "../services/auth/auth.service";
import { Step } from "./step_v2";

export interface ExecutedStep {
    step?:Step;
    user?:UserResponse;
    createdAt?: Date;
}