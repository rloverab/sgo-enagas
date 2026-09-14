import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDividerModule } from "@angular/material/divider";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from "@angular/material/select";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { Status } from '../../../enums/status';
import { DialogData } from '../../../interfaces/dialog-data';
import { MessageDialogComponent } from '../../../message-dialog/message-dialog.component';
import { Estado } from '../../../models/estado';
import { GauPH, Solicitud } from '../../../interfaces/gau-ph';
import { Log } from '../../../interfaces/log';
import { Metadata } from '../../../interfaces/metadata';
import { Municipio } from '../../../models/municipio';
import { Parroquia } from '../../../models/parroquia';
import { ApiService } from '../../../services/api.service';
import { SharedOptionsService } from '../../../services/shared-options.service';
import { Type } from '../../../models/type';
import { HERMETICIDAD_STEPS_FULL } from '../../../data/hermeticidad_steps_full';
import { Step } from '../../../interfaces/step_v2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ConfirmDialogComponent } from '../../common/confirm-dialog/confirm-dialog.component';
import { UserResponse } from '../../../services/auth/auth.service';

interface TipoInmueble {
  inmueble: string
  requiereRif?: boolean
}

@Component({
  selector: 'app-ph-solicitud',
  standalone: true,
  imports: [
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatButtonModule
  ],
  templateUrl: './ph-solicitud.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ph-solicitud.component.css'
})
export class PhSolicitudComponent implements OnInit {
  private sharedOptions: SharedOptionsService = inject(SharedOptionsService)
  private apiService: ApiService = inject(ApiService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router)
  readonly dialog = inject(MatDialog)
  readonly TIPOS_INMUBLE: TipoInmueble[] = [
    { inmueble: "Casa" },
    { inmueble: "Apartamento" },
    { inmueble: "Institucional", requiereRif: true },
    { inmueble: "Industrial", requiereRif: true },
    { inmueble: "Comercial", requiereRif: true }
  ]
  readonly MOTIVOS: string[] = [
    "Fuga",
    "Mantenimiento",
    "Asesoría",
    "Incorporación al servicio",
    "Otro"
  ]
  estados?: Estado[];
  municipios?: Municipio[];
  parroquias?: Parroquia[];
  labelDetalleInmueble1?: String;
  labelDetalleInmueble2?: String;
  labelDetalleInmueble3?: String;
  labelRif?: string;
  showReferenciaInmueble?: Boolean;
  steps?: Step[];
  otroMotivo?: boolean;

  form: FormGroup = new FormGroup({
    origen: new FormControl(null, [Validators.required]),
    // solicitante: new FormControl(null, [Validators.required]),
    nombre1: new FormControl(null, [Validators.required]),
    nombre2: new FormControl(null),
    apellido1: new FormControl(null, [Validators.required]),
    apellido2: new FormControl(null),
    documentoIdentidad: new FormControl(null, [Validators.required]),
    telefono: new FormControl(null, [Validators.required]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    estado: new FormControl(null, [Validators.required]),
    municipio: new FormControl({ value: null, disabled: true }, [Validators.required]),
    parroquia: new FormControl({ value: null, disabled: true }, [Validators.required]),
    ubicacion: new FormControl(null, [Validators.required]),
    tipoInmueble: new FormControl(null, [Validators.required]),
    detalleInmueble1: new FormControl(null, [Validators.required]),
    detalleInmueble2: new FormControl(null, [Validators.required]),
    detalleInmueble3: new FormControl(null, [Validators.required]),
    rif: new FormControl({ value: null, disabled: true }, [Validators.required]),
    referenciaInmueble: new FormControl(null),
    motivos: new FormControl(null, [Validators.required, Validators.min(1)]),
    otroMotivo: new FormControl({ value: null, disabled: true }, [Validators.required]),
    descripcionCaso: new FormControl(null, [Validators.required]),
  })

  onSelectionChangeEstado() {
    let estado: Estado = this.form.get('estado')?.value as Estado

    if (estado != undefined) {
      this.municipios = estado.municipios
      this.form.get('municipio')?.enable()
    } else {
      this.municipios = []
      this.form.get('municipio')?.disable()
    }

    this.form.get('municipio')?.setValue(undefined)
  }

  ngOnInit() {
    this.estados = this.sharedOptions.estados
    // this.apiService.getStepsPh().then(e => this.steps = e)
    this.steps = HERMETICIDAD_STEPS_FULL
    this.onSelectionChangeParroquia()
    this.onSelectionChangeTipoInmueble()
    this.form.get("motivos")?.valueChanges.subscribe((e) => {
      let values = this.form.get("motivos")?.value as string[]
      let otroMotivo = this.form.get("otroMotivo")
      let fieldEnable = values.includes("Otro")

      if (fieldEnable) {
        otroMotivo?.enable()
      } else {
        otroMotivo?.reset()
        otroMotivo?.disable()
      }
    })
  }

  onSelectionChangeMunicipio() {
    let municipio: Municipio = this.form.get("municipio")?.value as Municipio

    if (municipio != undefined) {
      this.parroquias = municipio.parroquias
      this.form.get("parroquia")?.enable()
    } else {
      this.parroquias = []
      this.form.get("parroquia")?.disable()
    }

    this.form.get('parroquia')?.setValue(undefined)
  }

  onSelectionChangeParroquia() {
    let parroquia: Parroquia = this.form.get("parroquia")?.value as Parroquia

    if (parroquia != undefined) {
      this.form.get("ubicacion")?.enable()
    } else {
      this.form.get("ubicacion")?.setValue("")
      this.form.get("ubicacion")?.disable()
    }

  }

  onSelectionChangeTipoInmueble() {
    // let tipoInmueble: TipoInmueble = this.form.get("tipoInmueble")?.value
    let tipoInmueble: string = this.form.get("tipoInmueble")?.value

    this.labelDetalleInmueble1 = undefined
    this.labelDetalleInmueble2 = undefined
    this.labelDetalleInmueble3 = undefined
    this.labelRif = undefined
    this.showReferenciaInmueble = false
    this.form.get("detalleInmueble1")?.setValue(undefined)
    this.form.get("detalleInmueble2")?.setValue(undefined)
    this.form.get("detalleInmueble3")?.setValue(undefined)
    this.form.get("rif")?.setValue(undefined)
    this.form.get("referenciaInmueble")?.setValue(undefined)
    this.form.get("detalleInmueble1")?.disable()
    this.form.get("detalleInmueble2")?.disable()
    this.form.get("detalleInmueble3")?.disable()
    this.form.get("rif")?.disable()
    this.form.get("referenciaInmueble")?.disable()
    // this.form.get("detalleInmueble1")?.disable()
    // this.form.get("detalleInmueble2")?.disable()
    // this.form.get("detalleInmueble3")?.disable()
    // this.form.get("referenciaInmueble")?.disable()


    // switch (tipoInmueble?.inmueble) {
    switch (tipoInmueble) {
      case "Casa":
        this.labelDetalleInmueble1 = "Nombre o número de casa"
        this.showReferenciaInmueble = true
        this.form.get("detalleInmueble1")?.enable()
        this.form.get("referenciaInmueble")?.enable()
        break;
      case "Apartamento":
        this.labelDetalleInmueble1 = "Nombre del edificio"
        // this.labelDetalleInmueble2 = "Número de apartamento"
        // this.labelDetalleInmueble3 = "Piso"
        this.labelDetalleInmueble2 = "Piso"
        this.labelDetalleInmueble3 = "Apartamento"
        this.showReferenciaInmueble = true
        this.form.get("detalleInmueble1")?.enable()
        this.form.get("detalleInmueble2")?.enable()
        this.form.get("detalleInmueble3")?.enable()
        this.form.get("referenciaInmueble")?.enable()
        break;
      case "Institucional":
      case "Industrial":
      case "Comercial":
        this.labelDetalleInmueble1 = "Nombre o razón social"
        // this.labelDetalleInmueble3 = "Número del local"
        this.labelDetalleInmueble3 = "Local"
        this.labelRif = "Rif"
        this.showReferenciaInmueble = true
        this.form.get("detalleInmueble1")?.enable()
        this.form.get("detalleInmueble3")?.enable()
        this.form.get("rif")?.enable()
        this.form.get("referenciaInmueble")?.enable()
        break;
      default:
        this.labelDetalleInmueble1 = undefined
        this.labelDetalleInmueble2 = undefined
        this.labelDetalleInmueble3 = undefined
        this.labelRif = undefined
        this.showReferenciaInmueble = false
        this.form.get("detalleInmueble1")?.setValue(undefined)
        this.form.get("detalleInmueble2")?.setValue(undefined)
        this.form.get("detalleInmueble3")?.setValue(undefined)
        this.form.get("rif")?.setValue(undefined)
        this.form.get("referenciaInmueble")?.setValue(undefined)
        this.form.get("detalleInmueble1")?.disable()
        this.form.get("detalleInmueble2")?.disable()
        this.form.get("detalleInmueble3")?.disable()
        this.form.get("rif")?.disable()
        this.form.get("referenciaInmueble")?.disable()

    }
  }

  showMessageProcesar(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const data: DialogData = {
      title: "Procesar solicitud",
      message: "Solicitud procesada correctamente",
      confirmText: "Ok",
      showIcon: true
    }

    this.dialog.open(MessageDialogComponent, {
      width: "250px",
      enterAnimationDuration,
      exitAnimationDuration,
      data: data
    });
  }

  openDialogProcesar(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const data: DialogData = {
      title: "Procesar solicitud",
      message: "¿Desea continuar con el registro de la solicitud?",
      confirmText: "Si",
      cancelText: "No"
    }
    this.dialog.open(ConfirmDialogComponent, {
      width: "250px",
      enterAnimationDuration,
      exitAnimationDuration,
      data: data
    }).afterClosed().subscribe(result => {
      if (result) {
        this.showMessageProcesar("175ms", "100ms")
      }
    });
  }

  openDialogReiniciar(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const data: DialogData = {
      title: "Reiniciar formulario",
      message: "¿Desea reiniciar el formulario?",
      confirmText: "Si",
      cancelText: "No"
    }
    this.dialog.open(ConfirmDialogComponent, {
      width: "250px",
      enterAnimationDuration,
      exitAnimationDuration,
      data: data
    }).afterClosed().subscribe(result => {
      if (result) {
        this.onReset()
      }
    });
  }

  onReset() {
    this.form.reset()
    this.onSelectionChangeEstado()
    this.onSelectionChangeMunicipio()
    this.onSelectionChangeParroquia()
    this.onSelectionChangeTipoInmueble()
  }

  cancel() {
    alert("Cancelar")
  }
  reset() {
    this.openDialogReiniciar("175ms", "100ms")
  }
  process() {
    // this.openDialogProcesar("175ms", "100ms")
    this.onSubmit()
  }

  onSubmit() {
    if (this.form.invalid) {
      return;
    }

    // let procedimiento: GauPH = new GauPH();
    let procedimiento: GauPH = {};
    // let solicitud: Solicitud = new Solicitud();
    let solicitud: Solicitud = {};
    // let metadata: Metadata = new Metadata()
    let metadata: Metadata = {};
    // let log: Log = new Log();
    let log: Log = {};
    let form = this.form;
    let keys = Object.keys(this.form.controls)
    let storeUser = localStorage.getItem("user")
    let user: UserResponse = storeUser ? JSON.parse(storeUser) : {
      email: "string",
      name1: "string",
      name2: "string",
      lastName1: "string",
      lastName2: "string",
      department: "string",
      position: "string",
      roles: ["string"]
    }

    metadata.office = new Type("gau", "Gerencia de Atención a Usuarios")
    metadata.type = new Type("ph", "Prueba de Hermeticidad")
    log.message = this.steps?.at(0)?.description



    // const user_aux: User = {
    //   role: [],
    //   person: {
    //     firstName: "Solicitante",
    //     secondName: undefined,
    //     firstLastName: undefined,
    //     secondLastName: undefined,
    //     idNumber: undefined
    //   }
    // }

    log.user = user
    procedimiento.metadata = metadata


    if (!procedimiento.logs) {
      procedimiento.logs = []
    }

    procedimiento.logs.push(log)

    for (let key of keys) {
      // const prefix = metadata.type.code

      // if (prefix && key.startsWith(prefix)) {
      let value = form.get(key)?.value

      if (value !== null && value !== undefined) {
        // let k = key.substring(prefix.length)

        // k = k.charAt(0).toLocaleLowerCase() + k.slice(1)

        if (value.nombre === undefined) {
          solicitud[key as keyof Solicitud] = typeof value == "string" ? value.trim() : value;
        } else {
          solicitud[key as keyof Solicitud] = value.nombre.trim();
        }
      }
      // }
    }

    // for (let key of keys) {
    //   const prefix = metadata.type.code

    //   if (prefix && key.startsWith(prefix)) {
    //     let value = form.get(key)?.value

    //     if (value !== null && value !== undefined) {
    //       let k = key.substring(prefix.length)

    //       k = k.charAt(0).toLocaleLowerCase() + k.slice(1)

    //       if (value.nombre === undefined) {
    //         solicitud[k as keyof Solicitud] = typeof value == "string" ? value.trim() : value;
    //       } else {
    //         solicitud[k as keyof Solicitud] = value.nombre.trim();
    //       }
    //     }
    //   }
    // }

    metadata.descrip = `${metadata.type.detail}. ${solicitud.detalleInmueble1}. ${solicitud.estado}. ${solicitud.municipio}. ${solicitud.parroquia}`
    procedimiento.solicitud = solicitud;
    procedimiento.steps = this.steps
    procedimiento.executedSteps = [{ step: this.steps ? this.steps[0] : undefined, user: user }]
    procedimiento.currentStepId = "GAU_PH_EVALUACION_SOLICITUD"
    procedimiento.status = Status.PENDING

    // this.apiService.createDocumentGauPh(procedimiento)

    try {
      this.apiService.createDocumentGauPh(procedimiento)

      this.snackBar.open("Solicitud registrada exitósamente.", undefined, {
        duration: 3000,
        verticalPosition: 'top'
      })
      this.router.navigate(["/dashboard"])

    } catch (error) {
      if (error instanceof Error) {
        this.snackBar.open(`Error de registro: ${error.message}`, undefined, {
          duration: 3000,
          verticalPosition: 'top'
        })
      } else {
        this.snackBar.open(
          "Ocurrió un error inesperado al registrar la solicitud.", undefined, {
          duration: 3000,
          verticalPosition: 'top'
        })
      }
    }
  }
}
