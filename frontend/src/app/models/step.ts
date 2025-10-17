export class Step {    
    constructor(
        public currentStep?: string,
        public description?: string,
        public role?: string,
        public nextStep?: string
    ){}

     toString(): string {
        return `Current step: ${this.currentStep}. Descripción: ${this.description}. Rol: ${this.role}`;
     }
}