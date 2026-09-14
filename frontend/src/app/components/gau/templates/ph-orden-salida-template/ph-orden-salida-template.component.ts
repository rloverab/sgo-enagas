import { DatePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { UserResponse } from '../../../../services/auth/auth.service';

@Component({
  selector: 'app-ph-orden-salida-template',
  imports: [
    TitleCasePipe,
    UpperCasePipe,
    DatePipe
  ],
  templateUrl: './ph-orden-salida-template.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-orden-salida-template.component.css',
})
export class PhOrdenSalidaTemplateComponent implements OnInit{
  isDualColumn = false
  @Input() data: any;

  items: string[] = []
  items1: string[] = []
  items2: string[] = []  
  // step: Record<string, any> = this.data.executedSteps
  m = 0
  user?: Record<string, any>
  date?:Date
  userEntrega?: Record<string, any>

  ngOnInit(){
    this.userEntrega = this.data?.["userEntrega"] as Record<string, any>
    console.log(this.userEntrega)
    const executedSteps = this.data.executedSteps as Record<string, any>[] || []
    this.items = [...this.data.checkList.equiposSeguridad, ...this.data.checkList.herramientas]
    let executedStep = executedSteps.find(e => e["step"]["id"] == 'GAU_PH_ORDEN_SALIDA')
    if (executedStep) {
      this.user = executedStep["user"] as Record<string, any>
      this.date = new Date(executedStep["createdAt"])
    }
    if (this.items.length > 16) {
      this.isDualColumn = true
      this.m = Math.ceil(this.items.length / 2)
      this.items1 = this.items.slice(0, this.m)
      this.items2 = this.items.slice(this.m)
    }else{
      this.items1 = this.items
      this.isDualColumn = false
    }
    
  }
}
