import { Status } from "../enums/status";
import { BaseDocument } from "../interfaces/base-document";
import { ExecutedStep } from "../interfaces/executedStep";
import { Log } from "../interfaces/log";
import { Metadata } from "../interfaces/metadata";
import { Step } from "../interfaces/step_v2";

export interface ProcessExtract extends BaseDocument {
    _id?: string;
    _rev?: string;
    metadata?: Metadata;
    logs?: Log[];
    nextStep?: Step;
    executedSteps?: ExecutedStep[];
    currentStepId: string;
    steps: Step[];
    status?: Status;
}