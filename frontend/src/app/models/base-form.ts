import { BaseDocument } from "./base-document";

export class BaseForm extends BaseDocument {
    //Documento (Prefijo: form)
    public formOffice: string | null = null;
    public formForm: number | null = null;
    public formYear: number | null = null;
    public formMonth: number | null = null;
    public formId: number | null = null;
    public formDescrip: string | null = "";
}