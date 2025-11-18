import { ExecutedStep } from "./executedStep";
import { Log } from "./log";

export interface DialogData {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    executedSteps?: ExecutedStep[];
    confirmColor?: 'primary' | 'accent' | 'warn';
    showIcon?: boolean;
    otherData?: any;
}