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
    steps?: Step[];
    status?: Status;

    // constructor(_id?: string, _rev?: string, metadata?: Metadata, logs?: Log[], nextStep?: Step, steps?: Step[], status?: Status){
    //     this._id = _id
    //     this._rev = _rev
    //     this.metadata = metadata
    //     this.logs = logs
    //     this.nextStep = nextStep
    //     this.steps = steps
    //     this.status = status
    // }

    // getStep(step?: string): Step | undefined{
    //     return this.steps?.find(e => e.current == step)
    // }
}