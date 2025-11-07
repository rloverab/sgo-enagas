import { BaseDocument } from "./base-document";

export interface BaseForm extends BaseDocument {
    //Documento (Prefijo: form)
    formOffice?: string;
    formForm?: number;
    formYear?: number;
    formMonth?: number;
    formId?: number;
    formDescrip?: string;
}