import { Status } from "../enums/status";
import { BaseDocument } from "./base-document";
import { Log } from "./log";
import { Metadata } from "./metadata";
import { Step } from "./step";

export class ProcessExtract extends BaseDocument {
    public metadata?: Metadata;
    public logs?: Log[];
    public nextStep?: Step;
    // public descriptionStep?: string;
    // public roleStep?: string;
    public steps?: Step[];
    public status?: Status;

    constructor(_id?: string, _rev?: string, metadata?: Metadata, logs?: Log[], nextStep?: Step, steps?: Step[], status?: Status){
        super();
        this._id = _id
        this._rev = _rev
        this.metadata = metadata
        this.logs = logs
        this.nextStep = nextStep
        this.steps = steps
        this.status = status
    }

    getStep(step?: string): Step | undefined{
        return this.steps?.find(e => e.currentStep == step)
    }
}