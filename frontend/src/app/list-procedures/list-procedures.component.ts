import { Component, inject } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { ApiService } from '../services/api.service';
import { Metadata } from '../models/metadata';

@Component({
  selector: 'app-list-procedures',
  imports: [MatDividerModule],
  templateUrl: './list-procedures.component.html',
  styleUrl: './list-procedures.component.css'
})
export class ListProceduresComponent {
  private apiService: ApiService = inject(ApiService)
  dataSource?: Metadata[]

  ngOnInit() {
    this.apiService.getListProcedures(
      undefined,
      undefined,
      undefined,
      undefined,
      undefined
    ).then(ds => this.dataSource = ds)

    this.dataSource?.forEach(e => console.log(e))
  }
}
