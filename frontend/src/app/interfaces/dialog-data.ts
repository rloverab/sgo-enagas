import { Log } from "../models/log";

export interface DialogData {
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    logs?: Log[];
    confirmColor?: 'primary' | 'accent' | 'warn';
    showIcon?: boolean;
}