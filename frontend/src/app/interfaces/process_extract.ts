import { Status } from "../enums/status";
import { BaseDocument } from "./base-document";
import { ExecutedStep } from "./executedStep";
import { Log } from "./log";
import { Metadata } from "./metadata";
import { Step } from "./step_v2";

export interface ProcessExtract extends BaseDocument {
    _id?: string;
    _rev?: string;
    type?: string;
    metadata?: Metadata;
    logs?: Log[];
    steps: Step[];
    nextStep?: Step;
    executedSteps?: ExecutedStep[];    
    status?: Status;
    currentStepId: string;
    [key: string]: any;
}