import { ExecutedStep } from "./executedStep";

export interface DialogData {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    executedSteps?: ExecutedStep[];
    confirmColor?: 'primary' | 'accent' | 'warn';
    showIcon?: boolean;
    component?: any;    
    inputs?: Record<string, any>;
}