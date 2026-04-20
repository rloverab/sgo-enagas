import { Injectable } from '@angular/core';
import { ESTADOS } from '../data/estados.constants';
import { Estado } from '../models/estado';
import { UBICACIONES } from '../data/ubicaciones.constants';
import { KeyValue } from '../models/key-value';
import { TIPOS_ESTACION } from '../data/tipos_estacion.constants';
import { SERVICIOS } from '../data/servicios.constants';
import { ACCESOS } from '../data/accesos.constants';
import { HORARIOS_TRABAJO } from '../data/horarios_trabajo.constants';
import { TIPOS_ISLA } from '../data/tipos_isla.constants';
import { SI_NO } from '../data/si_no.constants';
import { SENALES_HORIZONTALES } from '../data/senales_horizontales.constants';
import { SENALES_VERTICALES } from '../data/senales_verticales.constants';
import { TIPOS_PAVIMENTO } from '../data/tipos_pavimento.constants';
import { DELIMITACIONES_PERIMETRALES } from '../data/delimitaciones_perimetrales.constants';
import { INFRAESTRUCTURAS } from '../data/infraestructuras.constants';
import { CUANTIFICADORES } from '../data/cuantificadores.constants';
import { DIAMETRO_TUBERIAS } from '../data/diametro_tuberias.constants';
import { SENALES_PANEL_CONTROL } from '../data/senales_panel_control.constants';
import { CONDICIONES_DEMARCACIONES } from '../data/condiciones_demarcaciones.constants';
import { CUANTIFICADORES_2 } from '../data/cuantificadores_2.constants';
import { DEPENDENCIAS } from '../data/dependencias_v2_constants';
import { Department } from '../interfaces/department';
import { EQUIPOS_SEGURIDAD } from '../data/equipos_seguridad.constants';
import { HERRAMIENTAS } from '../data/herramientas.constants';
import { PROTOCOLO_SEGURIDAD } from '../data/protocolo-seguridad.constants';
// import { DEPENDENCIAS } from '../data/dependencias_constants';

@Injectable({
  providedIn: 'root'
})
export class SharedOptionsService {

  constructor() { }

  get estados(): Estado[] {
    return ESTADOS;
  }

  get ubicaciones(): KeyValue[] {
    return UBICACIONES;
  }

  get tiposEstacion(): KeyValue[] {
    return TIPOS_ESTACION;
  }

  get servicios(): KeyValue[] {
    return SERVICIOS;
  }

  get accesos(): KeyValue[] {
    return ACCESOS;
  }

  get horariosTrabajo(): KeyValue[] {
    return HORARIOS_TRABAJO;
  }

  get tiposIsla(): KeyValue[] {
    return TIPOS_ISLA;
  }

  get siNo(): KeyValue[] {
    return SI_NO;
  }

  get senalesHorizontales(): KeyValue[] {
    return SENALES_HORIZONTALES;
  }

  get senalesVerticales(): KeyValue[] {
    return SENALES_VERTICALES;
  }

  get tiposPavimento(): KeyValue[] {
    return TIPOS_PAVIMENTO;
  }

  get delimitacionesPerimetrales(): KeyValue[] {
    return DELIMITACIONES_PERIMETRALES;
  }

  get infraestructuras(): KeyValue[] {
    return INFRAESTRUCTURAS;
  }

  get cuantificadores(): KeyValue[] {
    return CUANTIFICADORES;
  }

  get cuantificadores2(): KeyValue[] {
    return CUANTIFICADORES_2;
  }

  get diametroTuberias(): KeyValue[] {
    return DIAMETRO_TUBERIAS;
  }

  get senalesPanelControl(): KeyValue[] {
    return SENALES_PANEL_CONTROL;
  }

  get condicionesDemarcaciones(): KeyValue[] {
    return CONDICIONES_DEMARCACIONES;
  }

  get dependencias(): Department[] {
    return DEPENDENCIAS;
  }

  get EQUIPOS_SEGURIDAD(): KeyValue[] {
    return EQUIPOS_SEGURIDAD;
  }

  get HERRAMIENTAS(): KeyValue[] {
    return HERRAMIENTAS
  }

  get PROTOCOLO_SEGURIDAD(): KeyValue[]{
    return PROTOCOLO_SEGURIDAD
  }
}
