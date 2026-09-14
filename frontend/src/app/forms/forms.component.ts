import { AfterViewInit, Component, inject, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ApiService } from '../services/api.service';
import { GoForm01 } from '../interfaces/go-form-01';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { GoReport01 } from '../reports/go-report-01';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import {animate, state, style, transition, trigger} from '@angular/animations';
import { BaseForm } from '../interfaces/base-form';

@Component({
  selector: 'app-forms',
  animations: [
    trigger('detailExpand', [
      state('collapsed,void', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './forms.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './forms.component.css'
})
export class FormsComponent implements AfterViewInit, OnInit {
  private apiService: ApiService = inject(ApiService);
  private router: Router = inject(Router)

  // displayedColumns: string[] = ['formulario', 'establecimiento', 'datos', 'reporte'];
  displayedColumns: string[] = ['formulario', 'establecimiento'];
  // columnsToDisplayWithExpand = [...this.displayedColumns, 'expand'];
  // columnsToDisplayWithExpand = [...this.displayedColumns];
  // dataSource = new MatTableDataSource<GoForm01>([])
  dataSource = new MatTableDataSource<BaseForm>([])
  data: GoForm01 = new GoForm01()
  expandedElement: GoForm01 | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;


  updatePaginator() {
    this.paginator._intl.itemsPerPageLabel = "Registros por página"
    this.paginator._intl.firstPageLabel = "Primera página"
    this.paginator._intl.lastPageLabel = "Última página"
    this.paginator._intl.nextPageLabel = "Página siguiente"
    this.paginator._intl.previousPageLabel = "Página anterior"
    this.dataSource.paginator = this.paginator;
  }

  ngAfterViewInit() {
    this.updatePaginator()
  }

  ngOnInit(): void {
    this.getForms()
  }

  clicked(row: any) {
    alert(JSON.stringify(row))
  }

  getForms() {
    // this.apiService.getForms(this.data)
    this.apiService.getForms()
      .then(data => {
        if (data == undefined) {
          // this.dataSource = new MatTableDataSource<GoForm01>([])
          this.dataSource = new MatTableDataSource<BaseForm>([])

        } else {
          // this.dataSource = new MatTableDataSource<GoForm01>(data)
          this.dataSource = new MatTableDataSource<BaseForm>(data)
        }

        this.updatePaginator()
      })
      .catch(err => {
        console.log(err)
        // this.dataSource = new MatTableDataSource<GoForm01>([])
        this.dataSource = new MatTableDataSource<BaseForm>([])
        this.updatePaginator()
      })
  }

  // getId(data: GoForm01) {
  getId(data: BaseForm) {
    return `${data.formOffice?.toUpperCase()}-FORM-${data.formForm?.toString().padStart(2, '0')}-${data.formYear}-${data.formMonth?.toString().padStart(2, '0')}-${data.formId?.toString().padStart(3, '0')}`
  }

  openReport01(data: GoForm01) {
    this.apiService.getGoForm01(data)
      .then((e) => {
        let report: GoReport01 = new GoReport01()

        if (e != undefined) {
          // alert(JSON.stringify(e))
          report.openPdf(e)
        }
      })
      .catch(err => console.log(err))
  }

  // editForm(data: GoForm01) {
  editForm(data: BaseForm) {

    this.apiService.getGoForm01(data)
      .then(d => {        
        // console.log(d)

        this.router.navigateByUrl("form01", { state: d })
      })
      .catch(err => console.log(err))
  }

  newForm01() {
    this.apiService.createDocumentGoForm01().then(d => {
      const form = d as GoForm01      

      this.router.navigateByUrl("form01", { state: form })
    })
  }
}
