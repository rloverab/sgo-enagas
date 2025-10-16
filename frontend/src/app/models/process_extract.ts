import { Status } from "../enums/status";
import { BaseDocument } from "./base-document";
import { Log } from "./log";
import { Metadata } from "./metadata";
import { Step } from "./step";

export class ProcessExtract extends BaseDocument{    
    public metadata?: Metadata;
    public logs?: Log[];
    public currentStep?: number;
    public descriptionStep?: string;
    public roleStep?: string;
    public steps?: Step[];
    public status?: Status;
}