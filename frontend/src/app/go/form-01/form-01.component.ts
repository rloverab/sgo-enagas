import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { KeyValue } from '../../models/key-value';
import { Estado } from '../../models/estado';
import { GoForm01 } from '../../interfaces/go-form-01';
import { GoFormOptions01 } from '../../models/go-form-options-01';
import { Municipio } from '../../models/municipio';
import { Parroquia } from '../../models/parroquia';
import { PersonalInspeccion } from '../../models/personal-inspeccion';
import { ApiService } from '../../services/api.service';
import { SharedOptionsService } from '../../services/shared-options.service';

@Component({
  selector: 'app-form-01',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatSelectModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDividerModule,
    MatCardModule,
    MatInputModule,
    MatCheckboxModule,
    MatRadioModule,
    MatStepperModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDatepickerModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './form-01.component.html',
  styleUrl: './form-01.component.css',
  changeDetection: ChangeDetectionStrategy.Eager,
  providers: [provideNativeDateAdapter()]
})
export class Form01Component {
  private apiService: ApiService = inject(ApiService);
  private sharedOptions: SharedOptionsService = inject(SharedOptionsService)
  private router: Router = inject(Router)

  datosCargados: Boolean = false
  formOptions: GoFormOptions01 | undefined;
  municipios: Municipio[] | undefined;
  parroquias: Parroquia[] | undefined;
  personalInspeccion: PersonalInspeccion[] | undefined = [new PersonalInspeccion('', '', '', '', '')];
  data: GoForm01 | undefined;    
  estados: Estado[] | undefined
  ubicaciones: KeyValue[] | undefined
  tiposEstacion: KeyValue[] | undefined
  servicios: KeyValue[] | undefined
  accesos: KeyValue[] | undefined
  horariosTrabajo: KeyValue[] | undefined
  tiposIsla: KeyValue[] | undefined
  siNo: KeyValue[] | undefined
  senalesHorizontales: KeyValue[] | undefined
  senalesVerticales: KeyValue[] | undefined
  tiposPavimento:KeyValue[] | undefined
  delimitacionesPerimetrales:KeyValue[] | undefined
  infraestructuras:KeyValue[] | undefined
  cuantificadores:KeyValue[] | undefined
  cuantificadores2:KeyValue[] | undefined
  diametroTuberias:KeyValue[] | undefined
  senalesPanelControl:KeyValue[] | undefined
  condicionesDemarcaciones:KeyValue[] | undefined
  
  formStep01: FormGroup = new FormGroup({
    estNombre: new FormControl(null, [Validators.required]),
    estRif: new FormControl(null, [Validators.required]),
    estEstado: new FormControl(null, [Validators.required]),
    estMunicipio: new FormControl({ value: null, disabled: true }, [Validators.required]),
    estParroquia: new FormControl({ value: null, disabled: true }, [Validators.required]),
    estDireccion: new FormControl(null, [Validators.required]),
    estUbicacion: new FormControl(null, [Validators.required]),
    estTipoEstacion: new FormControl(null, [Validators.required]),
    estServicios: new FormControl([]),
    estTipoConsumo: new FormControl(null, [Validators.required]),
    estHorariosServicio: new FormControl({ value: [], disabled: true }, [Validators.required]),
  })

  formStep02: FormGroup = new FormGroup({
    caractTipoIsla: new FormControl(null, [Validators.required]),
    caractIluminacionNta: new FormControl(null, [Validators.required]),
    caractSenalesHorizontales: new FormControl(null),
    caractSenalesVerticales: new FormControl(null),
    caractTipoPavimento: new FormControl(null, [Validators.required]),
    caractDelimitacion: new FormControl(null),
    caractEstablecimientoMecanico: new FormControl(null, [Validators.required]),
    caractDistanciaMecanico: new FormControl(null, [Validators.nullValidator, Validators.min(0)]),
    caractMultitudinario: new FormControl(null, [Validators.required])
  })

  formStep03: FormGroup = new FormGroup({
    emrcInfraestructura: new FormControl(null, [Validators.required]),
    emrcMaleza: new FormControl(null, [Validators.required]),
    emrcPinturaNta: new FormControl(null, [Validators.required]),
    emrcAccesibilidad: new FormControl(null, [Validators.required]),
    emrcCorrosion: new FormControl(null, [Validators.required]),
    emrcDiametroEntrada: new FormControl(null, [Validators.required]),
    emrcDiametroSalida: new FormControl(null, [Validators.required]),
    emrcSenalizaciones: new FormControl(null),
  })

  formStep04: FormGroup = new FormGroup({
    emrocExistenciaValvulaBloqueo: new FormControl(null),
    emrocModeloValvulaBloqueo: new FormControl(null, [Validators.required]),
    emrocOperativoValvulaBloqueo: new FormControl(null, [Validators.required]),
    emrocExistenciaValvulaServicio: new FormControl(null),
    emrocModeloValvulaServicio: new FormControl(null, [Validators.required]),
    emrocOperativoValvulaServicio: new FormControl(null, [Validators.required]),
    emrocExistenciaReguladorFlujo: new FormControl(null),
    emrocModeloReguladorFlujo: new FormControl(null, [Validators.required]),
    emrocOperativoReguladorFlujo: new FormControl(null, [Validators.required]),
    emrocExistenciaManometro: new FormControl(null),
    emrocModeloManometro: new FormControl(null, [Validators.required]),
    emrocOperativoManometro: new FormControl(null, [Validators.required]),
    emrocExistenciaTrampaSolido: new FormControl(null),
    emrocModeloTrampaSolido: new FormControl(null, [Validators.required]),
    emrocOperativoTrampaSolido: new FormControl(null, [Validators.required]),
    emrocExistenciaBotellasOdorizante: new FormControl(null),
    emrocModeloBotellasOdorizante: new FormControl(null, [Validators.required]),
    emrocOperativoBotellasOdorizante: new FormControl(null, [Validators.required]),
  })

  formStep05: FormGroup = new FormGroup({
    acompValvulaAlivio: new FormControl(null, [Validators.required]),
    acompValvulaVenteo: new FormControl(null, [Validators.required]),
    acompUltimaCalibracion: new FormControl(null, [Validators.required]),
    acompVentilacion: new FormControl(null, [Validators.required]),
    acompLimpiezaAreaCompresor: new FormControl(null, [Validators.required]),
  })

  formStep06: FormGroup = new FormGroup({
    pctrlCilindroAlmacenamiento: new FormControl(null, [Validators.required]),
    pctrlTuberiaDescarga: new FormControl(null, [Validators.required]),
    pctrlCompresion: new FormControl(null, [Validators.required]),
  })

  formStep07: FormGroup = new FormGroup({
    calmAccesoValvulaCierre: new FormControl(null, [Validators.required]),
    calmConexionDrenaje: new FormControl(null, [Validators.required]),
    calmInterconexionesAceroInoxidable: new FormControl(null, [Validators.required]),
    calmUbicacionCilindrosNta: new FormControl(null, [Validators.required]),
    calmUltimaRevision: new FormControl(null, [Validators.required]),
  })

  formStep08: FormGroup = new FormGroup({
    adispSurtidorActivo: new FormControl(null, [Validators.required]),
    adispBaseConcreto: new FormControl(null, [Validators.required]),
    adispDemarcacionesAreaRecarga: new FormControl(null, [Validators.required]),
    adispManguerasOperativas: new FormControl(null, [Validators.required]),
    adispManguerasCorroidas: new FormControl({ value: null, disabled: true }, [Validators.required]),
    adispCantidadMangueras: new FormControl(null, [Validators.required]),
    adispDispositivoEngancheNta: new FormControl(null, [Validators.required]),
    adispAcopleBreakAwayNta: new FormControl(null, [Validators.required]),
    adispDisenoCompatibleVehiculos: new FormControl(null, [Validators.required]),
    adispMedidorMasico: new FormControl(null, [Validators.required]),
    adispPantallaOperativa: new FormControl(null, [Validators.required]),
    adispScvInstalado: new FormControl(null, [Validators.required]),
    adispScvOperativo: new FormControl({ value: null, disabled: true }, [Validators.required]),
    adispUltimoMtto: new FormControl(null, [Validators.required]),
    adispSenalizacionesVisiblesIslas: new FormControl(null, [Validators.required]),
    adispSenalizacionesVisiblesIslasNta: new FormControl({ value: null, disabled: true }, [Validators.required]),
  })

  formStep09: FormGroup = new FormGroup({
    sissegSistemaAlarmaOperativo: new FormControl(null, [Validators.required]),
    sissegExtintores: new FormControl(null, [Validators.required]),
    sissegExtintoresVencidos: new FormControl(null, [Validators.required]),
    sissegPersonalCertificado: new FormControl(null, [Validators.required]),
    sissegPersonalNta: new FormControl(null, [Validators.required]),
  })

  formStep10: FormGroup = new FormGroup({

  })

  formStep11: FormGroup = new FormGroup({
    oyrObservaciones: new FormControl(null),
    oyrRecomendaciones: new FormControl(null),
  })

  form: FormGroup = new FormGroup({})

  ngOnInit() {    
    this.estados = this.sharedOptions.estados
    this.ubicaciones = this.sharedOptions.ubicaciones
    this.tiposEstacion = this.sharedOptions.tiposEstacion
    this.servicios = this.sharedOptions.servicios
    this.accesos = this.sharedOptions.accesos
    this.horariosTrabajo = this.sharedOptions.horariosTrabajo
    this.tiposIsla = this.sharedOptions.tiposIsla
    this.siNo = this.sharedOptions.siNo    
    this.senalesHorizontales = this.sharedOptions.senalesHorizontales
    this.senalesVerticales = this.sharedOptions.senalesVerticales
    this.tiposPavimento = this.sharedOptions.tiposPavimento
    this.delimitacionesPerimetrales = this.sharedOptions.delimitacionesPerimetrales
    this.infraestructuras = this.sharedOptions.infraestructuras
    this.cuantificadores = this.sharedOptions.cuantificadores
    this.cuantificadores2 = this.sharedOptions.cuantificadores2
    this.diametroTuberias = this.sharedOptions.diametroTuberias
    this.senalesPanelControl = this.sharedOptions.senalesPanelControl
    this.condicionesDemarcaciones = this.sharedOptions.condicionesDemarcaciones
    this.cuantificadores2 = this.sharedOptions.cuantificadores2

    if (this.siNo){
      this.siNo = this.siNo.sort((a,b) => b.value.localeCompare(a.value))
    }


    // this.apiService.getGoFormOptions01().then(data => {
    //   this.formOptions = data
    //   // this.formStep04 = this.getFormControlOtrosComponentes()
    //   this.form = new FormGroup({
    //     formStep01: this.formStep01,
    //     formStep02: this.formStep02,
    //     formStep03: this.formStep03,
    //     formStep04: this.formStep04,
    //     formStep05: this.formStep05,
    //     formStep06: this.formStep06,
    //     formStep07: this.formStep07,
    //     formStep08: this.formStep08,
    //     formStep09: this.formStep09,
    //     formStep10: this.formStep10,
    //     formStep11: this.formStep11
    //   })
    //   this.data = history.state as GoForm01
    //   console.log(this.data)
    //   this.fillFields(this.data)
    //   this.datosCargados = true
    // })
    
    this.form = new FormGroup({
      formStep01: this.formStep01,
      formStep02: this.formStep02,
      formStep03: this.formStep03,
      formStep04: this.formStep04,
      formStep05: this.formStep05,
      formStep06: this.formStep06,
      formStep07: this.formStep07,
      formStep08: this.formStep08,
      formStep09: this.formStep09,
      formStep10: this.formStep10,
      formStep11: this.formStep11
    })
    // this.data = history.state as GoForm01
    this.data = history.state as GoForm01
    console.log(this.data)
    this.fillFields(this.data)
    this.datosCargados = true

    // alert(this.router.getCurrentNavigation()?.extras.state)
    // alert(JSON.stringify(history.state))
    // this.data = history.state as Form01
    // this.fillFields(this.data)
    // this.apiService.createDocumentForm01().then(data => {
    //   this.data = data
    //   console.log(data)
    // })
    // this.onSelectionChangeTipoConsumo()    
  }

  getFormControlOtrosComponentes() {
    const formStep: FormGroup = new FormGroup({})

    this.formOptions?.otros_componentes.forEach(e => {
      for (let field of e.fields) {
        const formControlName = `otroComponente_${field.key}_${field.id}`
        formStep.addControl(formControlName, new FormControl(''))
      }
    })

    return formStep
  }

  getFormControlName(prefix: string, id: number) {
    return `${prefix}${id}`
  }

  addPersonalInspeccion() {
    let pi: PersonalInspeccion = new PersonalInspeccion('', '', '', '', '');

    this.personalInspeccion?.push(pi)
  }

  deletePersonalInspeccion(index: number) {
    this.personalInspeccion?.splice(index, 1)
  }

  resetPersonalInspeccion() {
    this.personalInspeccion = [new PersonalInspeccion('', '', '', '', '')]
  }

  onSelectionChangeEstado() {
    // let nombreEstado: string = this.formStep01.get('estEstado')?.value as string    

    // let estado: Estado = this.formOptions?.estados.find(e => e.nombre == nombreEstado) as Estado
    // let estado: Estado = this.estados?.find(e => e.nombre == nombreEstado) as Estado
    let estado: Estado = this.formStep01.get('estEstado')?.value as Estado

    if (estado != undefined) {
      this.municipios = estado.municipios
      this.formStep01.get('estMunicipio')?.enable()
    } else {
      this.municipios = []
      this.formStep01.get('estMunicipio')?.disable()
    }

    this.formStep01.get('estMunicipio')?.setValue(undefined)
  }

  onSelectionChangeMunicipio() {
    let municipio: Municipio = this.formStep01.get("estMunicipio")?.value as Municipio

    if (municipio != undefined) {
      this.parroquias = municipio.parroquias
      this.formStep01.get("estParroquia")?.enable()
    }else{
      this.parroquias = []
      this.formStep01.get("estParroquia")?.disable()
    }

    this.formStep01.get('estParroquia')?.setValue(undefined)
  }

  private onSelectionChangeValueNumber(formGroup: FormGroup, itemPrincipal: string, itemDependiente: string, valuesTrue: number[]) {
    let principal = formGroup.get(itemPrincipal)?.value
    let dependiente = formGroup.get(itemDependiente)

    if (principal && valuesTrue.includes(principal.value)) {
      dependiente?.enable()
    } else {
      dependiente?.reset()
      dependiente?.disable()
    }
  }

  onCheckBoxChange(formGroup: FormGroup, itemPrincipal: string, itemsDependientes: string[]){    
    let key: boolean = formGroup.get(itemPrincipal)?.value as boolean
    
    for(let name of itemsDependientes){
      let item = formGroup.get(name) as AbstractControl

      if (key){
        item?.enable()
      }else{
        item?.reset()
        item?.disable()          
      }
    }    
  }

  onCheckBoxChangeValvulaBloqueo(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaValvulaBloqueo", 
      ["emrocModeloValvulaBloqueo","emrocOperativoValvulaBloqueo"])
  }

  onCheckBoxChangeValvulaServicio(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaValvulaServicio", 
      ["emrocModeloValvulaServicio","emrocOperativoValvulaServicio"])
  }

  onCheckBoxChangeReguladorFlujo(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaReguladorFlujo", 
      ["emrocModeloReguladorFlujo","emrocOperativoReguladorFlujo"])
  }

  onCheckBoxChangeManometro(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaManometro", 
      ["emrocModeloManometro","emrocOperativoManometro"])
  }

  onCheckBoxChangeTrampaSolido(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaTrampaSolido", 
      ["emrocModeloTrampaSolido","emrocOperativoTrampaSolido"])
  }

  onCheckBoxChangeBotellasOdorizante(){
    this.onCheckBoxChange(
      this.formStep04, 
      "emrocExistenciaBotellasOdorizante", 
      ["emrocModeloBotellasOdorizante","emrocOperativoBotellasOdorizante"])
  }

  onSelectionChangeTipoConsumo() {
    // this.onSelectionChangeValueNumber(this.formStep01, 'tipoConsumo', 'horariosServicio', [1])
    let key: string = this.formStep01.get('estTipoConsumo')?.value as string
    let horariosServicio = this.formStep01.get('estHorariosServicio')

    if (key == "Público") {
      horariosServicio?.enable()
    } else {
      horariosServicio?.reset()
      horariosServicio?.disable()
    }
  }

  onSelectionChangeMecanico() {
    // this.onSelectionChangeValueNumber(this.formStep01, 'tipoConsumo', 'horariosServicio', [1])
    let key: string = this.formStep02.get('caractEstablecimientoMecanico')?.value as string
    let distanciaMecanico = this.formStep02.get('caractDistanciaMecanico')

    if (key == "Si") {
      distanciaMecanico?.enable()
    } else {
      distanciaMecanico?.reset()
      distanciaMecanico?.disable()
    }
  }

  onSelectionChangeMangueraOperativa() {
    // this.onSelectionChangeValueNumber(this.formStep08, 'manguerasOperativas', 'manguerasCorroidas', [1])
    let key: string = this.formStep08.get('adispManguerasOperativas')?.value as string
    let dependiente = this.formStep08.get('adispManguerasCorroidas')

    if (key == "Si") {
      dependiente?.enable()
    } else {
      dependiente?.reset()
      dependiente?.disable()
    }
  }

  // onSelectionChangePantallaOperativa() {
  //   // this.onSelectionChangeValueNumber(this.formStep08, 'pantallaOperativa', 'pantallaClaraNitida', [1])
  //   let key: string = this.formStep08.get('pantallaOperativa')?.value as string
  //   let dependiente = this.formStep08.get('pantallaClaraNitida')

  //   if (key == "Si") {
  //     dependiente?.enable()
  //   } else {
  //     dependiente?.reset()
  //     dependiente?.disable()
  //   }
  // }

  onSelectionChangeSCVInstalado() {
    // this.onSelectionChangeValueNumber(this.formStep08, 'scvInstalado', 'scvOperativo', [1])
    let key: string = this.formStep08.get('adispScvInstalado')?.value as string
    let dependiente = this.formStep08.get('adispScvOperativo')

    if (key == "Si") {
      dependiente?.enable()
    } else {
      dependiente?.reset()
      dependiente?.disable()
    }
  }

  onSelectionChangeSenalizacionesVisiblesIslas() {
    // this.onSelectionChangeValueNumber(this.formStep08, 'senalizacionesVisiblesIslas', 'cumplenNTA', [1])
    let key: string = this.formStep08.get('adispSenalizacionesVisiblesIslas')?.value as string
    let dependiente = this.formStep08.get('adispSenalizacionesVisiblesIslasNta')

    if (key == "Si") {
      dependiente?.enable()
    } else {
      dependiente?.reset()
      dependiente?.disable()
    }
  }

  submitFormStep01() {
    const prefixes = ["couchdb","doc","est"]
    
    if (this.data) {
      this.data.formDescrip = `Punto de Expendio GNV: ${this.formStep01.get("estNombre")?.value}`
    }

    this.submitFormStep(this.formStep01, prefixes)
  }

  submitFormStep02() {
    const prefixes = ["couchdb","doc","caract"]
    this.submitFormStep(this.formStep02, prefixes)
  }

  submitFormStep03() {
    const prefixes = ["couchdb","doc","emrc"]
    this.submitFormStep(this.formStep03, prefixes)
  }

  submitFormStep04() {
    const prefixes = ["couchdb","doc","emroc"]
    this.submitFormStep(this.formStep04, prefixes)
  }

  submitFormStep05() {
    const prefixes = ["couchdb","doc","acomp"]
    // console.log(typeof (this.formStep05.get('ultima_calibración_tuberia')?.value))
    // console.log(this.formStep05.get('ultima_calibración_tuberia')?.value)
    this.submitFormStep(this.formStep05, prefixes)
  }

  submitFormStep06() {
    const prefixes = ["couchdb","doc","pctrl"]
    this.submitFormStep(this.formStep06, prefixes)
  }

  submitFormStep07() {
    const prefixes = ["couchdb","doc","calm"]
    this.submitFormStep(this.formStep07, prefixes)
  }

  submitFormStep08() {
    const prefixes = ["couchdb","doc","adisp"]
    this.submitFormStep(this.formStep08, prefixes)
  }

  submitFormStep09() {
    const prefixes = ["couchdb","doc","sisseg"]
    this.submitFormStep(this.formStep09, prefixes)
  }

  submitFormStep11() {
    const prefixes = ["couchdb","doc","oyr"]
    this.submitFormStep(this.formStep11, prefixes)
  }

  submitFormStep(formGroup: FormGroup, prefixes: string[]) {
    const data = this.data

    try{
      if (data && formGroup.valid) {
        // if (data) {
        Object.keys(formGroup.controls).forEach(name => {
          const control = formGroup.get(name)
          const names = ['key', 'nombre']
  
          if (control && control.valid) {
            if(control.value != null){
              if (Array.isArray(control.value)) {
                data[name] = control.value
              } else if (typeof (control.value) == 'object') {
                const keys = Object.keys(control.value)
    
                if (keys.length > 0) {
                  for (let n of names) {
                    if (keys.includes(n)) {
                      if (control.value instanceof Date){
                        // console.log(n)
                        data[name] = control.value.toISOString()
                      }else{
                        data[name] = control.value[n]
                      }  
                      break;
                    }
                  }
                } else {
                  data[name] = control.value
                }
    
              } else {
                data[name] = control.value
              }
            }else {
              data[name] = control.value
            }
          }else if(control && control.disabled){
            data[name] = control.value
          }
        })

        // const result = this.apiService.updateDocumentGoForm01(data,prefixes)
        
      } else {
        alert('Faltan datos')
      }
    }catch(error){
      console.error(error)
    }

    
  }

  goHome() {
    this.router.navigateByUrl("")
  }
  
  fillFields(data: GoForm01) {
    const keys = Object.keys(data)
    const excepciones = [
      'estEstado',
      'estMunicipio',
      'estParroquia',
      'estTipoConsumo',
      'estHorariosServicio',
      'adispManguerasOperativas',
      'adispManguerasCorroidas',
      'adispPantallaOperativa',
      // 'pantallaClaraNitida',
      'adispScvInstalado',
      'adispScvOperativo',
      'adispSenalizacionesVisiblesIslas',
      'adispSenalizacionesVisiblesIslasNta',
      'emrocModeloValvulaBloqueo',
      'emrocOperativoValvulaBloqueo',
      'emrocModeloValvulaServicio',
      'emrocOperativoValvulaServicio',
      'emrocModeloReguladorFlujo',
      'emrocOperativoReguladorFlujo',
      'emrocModeloManometro',
      'emrocOperativoManometro',
      'emrocModeloTrampaSolido',
      'emrocOperativoTrampaSolido',
      'emrocModeloBotellasOdorizante',
      'emrocOperativoBotellasOdorizante',
    ]

    // this.formStep01.get("estado")?.setValue("Distrito Capita")

    for (let i = 1; i <= 10; i++) {
      let formGroupName = `formStep${i.toString().padStart(2, '0')}`
      let formGroup = this.form.get(formGroupName) as FormGroup;

      if (formGroup != null) {
        keys.forEach(key => {
          if (!excepciones.includes(key)) {
            let value = formGroup.get(key)
            // console.log(key)  
            if (value != null || value != undefined) {
              // console.log(data[key])
              value.setValue(data[key])
              // value.patchValue(data[key])
            }
          }
        })
      }

      if (data.estEstado) {
        const estado = this.estados?.find((e) => e.nombre == data.estEstado);

        if (estado) {
          this.formStep01.get('estEstado')?.setValue(estado)
          this.onSelectionChangeEstado()

          if(data.estMunicipio){
            const municipio = estado.municipios.find((m) => m.nombre == data.estMunicipio)

            if (municipio){
              this.formStep01.get('estMunicipio')?.setValue(municipio)
              this.onSelectionChangeMunicipio()

              if(data.estParroquia){
                const parroquia = municipio.parroquias.find((p) => p.nombre == data.estParroquia)

                if(parroquia){
                  this.formStep01.get('estParroquia')?.setValue(parroquia)
                }
              }
            }
          }
        }
      }



      // this.formStep01.get('estEstado')?.setValue(data.estEstado)
      // this.onSelectionChangeEstado()
      // this.formStep01.get('estMunicipio')?.setValue(data.estMunicipio)
      // this.onSelectionChangeMunicipio()
      // this.formStep01.get('estParroquia')?.setValue(data.estParroquia)
      this.formStep01.get('estTipoConsumo')?.setValue(data.estTipoConsumo)
      this.onSelectionChangeTipoConsumo()
      this.formStep01.get('estHorariosServicio')?.setValue(data.estHorariosServicio)
      this.formStep02.get('caractEstablecimientoMecanico')?.setValue(data.caractEstablecimientoMecanico)
      this.onSelectionChangeMecanico()
      this.formStep08.get('adispManguerasOperativas')?.setValue(data.adispManguerasOperativas)      
      this.onSelectionChangeMangueraOperativa()
      this.formStep08.get('adispManguerasCorroidas')?.setValue(data.adispManguerasCorroidas)
      this.formStep08.get('adispPantallaOperativa')?.setValue(data.adispPantallaOperativa)
      // this.onSelectionChangePantallaOperativa()
      // this.formStep08.get('pantallaClaraNitida')?.setValue(data.adispPantallaClaraNitida)
      this.formStep08.get('adispScvInstalado')?.setValue(data.adispScvInstalado)
      this.onSelectionChangeSCVInstalado()
      this.formStep08.get('adispScvOperativo')?.setValue(data.adispScvOperativo)
      this.formStep08.get('adispSenalizacionesVisiblesIslas')?.setValue(data.adispSenalizacionesVisiblesIslas)
      this.onSelectionChangeSenalizacionesVisiblesIslas()
      this.formStep08.get('adispSenalizacionesVisiblesIslasNta')?.setValue(data.adispSenalizacionesVisiblesIslasNta)
      this.onCheckBoxChangeValvulaBloqueo()
      this.formStep04.get('emrocModeloValvulaBloqueo')?.setValue(data.emrocModeloValvulaBloqueo)
      this.formStep04.get('emrocOperativoValvulaBloqueo')?.setValue(data.emrocOperativoValvulaBloqueo)
      this.onCheckBoxChangeValvulaServicio()
      this.formStep04.get('emrocModeloValvulaServicio')?.setValue(data.emrocModeloValvulaServicio)
      this.formStep04.get('emrocOperativoValvulaServicio')?.setValue(data.emrocOperativoValvulaServicio)
      this.onCheckBoxChangeReguladorFlujo()
      this.formStep04.get('emrocModeloReguladorFlujo')?.setValue(data.emrocModeloReguladorFlujo)
      this.formStep04.get('emrocOperativoReguladorFlujo')?.setValue(data.emrocOperativoReguladorFlujo)
      this.onCheckBoxChangeManometro()
      this.formStep04.get('emrocModeloManometro')?.setValue(data.emrocModeloManometro)
      this.formStep04.get('emrocOperativoManometro')?.setValue(data.emrocOperativoManometro)
      this.onCheckBoxChangeTrampaSolido()
      this.formStep04.get('emrocModeloTrampaSolido')?.setValue(data.emrocModeloTrampaSolido)
      this.formStep04.get('emrocOperativoTrampaSolido')?.setValue(data.emrocOperativoTrampaSolido)      
      this.onCheckBoxChangeBotellasOdorizante()
      this.formStep04.get('emrocModeloBotellasOdorizante')?.setValue(data.emrocModeloBotellasOdorizante)
      this.formStep04.get('emrocOperativoBotellasOdorizante')?.setValue(data.emrocOperativoBotellasOdorizante)
    }
  }
}
