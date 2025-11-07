import { TCreatedPdf } from "pdfmake/build/pdfmake.min";
import { GoForm01 } from "../interfaces/go-form-01";

export interface IReportBuilder {
    createPdf(form:GoForm01): Promise<TCreatedPdf | undefined | any>;
    openPdf(form:GoForm01): void;
    downloadPdf(form:GoForm01): void;
}