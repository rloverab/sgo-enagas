export class Step {    
    constructor(
        public currentStep?: Number,
        public description?: string,
        public role?: string,
        public nextStep?: Number
    ){}

     toString(): string {
        return `Current step: ${this.currentStep}. Descripción: ${this.description}. Rol: ${this.role}`;
     }
}