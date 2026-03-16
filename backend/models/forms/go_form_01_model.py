from datetime import datetime
from typing import Optional, List
from pydantic import Field, field_validator

from backend.models.common.base_form_model import BaseForm

# from models.base_form_model import BaseForm
# from .base_form_model import BaseForm




class GoForm01(BaseForm):
    # Form Step 01    
    est_nombre:Optional[str] = Field(alias="estNombre", default=None)
    est_rif:Optional[str] = Field(alias="estRif", default=None)
    est_estado:Optional[str] = Field(alias="estEstado", default=None)
    est_municipio:Optional[str] = Field(alias="estMunicipio", default=None)
    est_parroquia:Optional[str] = Field(alias="estParroquia", default=None)
    est_direccion:Optional[str] = Field(alias="estDireccion", default=None)
    est_ubicacion:Optional[str] = Field(alias="estUbicacion", default=None)
    est_tipo_estacion:Optional[str] = Field(alias="estTipoEstacion", default=None)
    est_servicios:Optional[List[str]] = Field(alias="estServicios", default=None)
    est_tipo_consumo:Optional[str] = Field(alias="estTipoConsumo", default=None)
    est_horarios_servicio:Optional[List[str]] = Field(alias="estHorariosServicio", default=None)

    # Form Step 02
    caract_tipo_isla:Optional[str] = Field(alias="caractTipoIsla", default=None)
    caract_iluminacion_nta:Optional[str] = Field(alias="caractIluminacionNta", default=None)
    caract_senales_horizontales:Optional[List[str]] = Field(alias="caractSenalesHorizontales", default=None)
    caract_senales_verticales:Optional[List[str]] = Field(alias="", default=None)
    caract_tipo_pavimento:Optional[str] = Field(alias="caractSenalesVerticales", default=None)
    caract_delimitacion:Optional[List[str]] = Field(alias="caractDelimitacion", default=None)
    caract_establecimiento_mecanico:Optional[str] = Field(alias="caractEstablecimientoMecanico", default=None)
    caract_distancia_mecanico:Optional[int] = Field(alias="caractDistanciaMecanico", default=None)
    caract_multitudinario:Optional[str] = Field(alias="caractMultitudinario", default=None)

    # Form Step 03
    emrc_infraestructura:Optional[str] = Field(alias="emrcInfraestructura", default=None)
    emrc_maleza:Optional[str] = Field(alias="emrcMaleza", default=None)
    emrc_pintura_nta:Optional[str] = Field(alias="emrcPinturaNta", default=None)
    emrc_accesibilidad:Optional[str] = Field(alias="emrcAccesibilidad", default=None)
    emrc_corrosion:Optional[str] = Field(alias="emrcCorrosion", default=None)
    emrc_diametro_entrada:Optional[str] = Field(alias="emrcDiametroEntrada", default=None)
    emrc_diametro_salida:Optional[str] = Field(alias="emrcDiametroSalida", default=None)
    emrc_senalizaciones:Optional[List[str]] = Field(alias="emrcSenalizaciones", default=None)

    # Form Step 04
    emroc_existencia_valvula_bloqueo:Optional[bool] = Field(alias="emrocExistenciaValvulaBloqueo", default=None)
    emroc_modelo_valvula_bloqueo:Optional[str] = Field(alias="emrocModeloValvulaBloqueo", default=None)
    emroc_operativo_valvula_bloqueo:Optional[str] = Field(alias="emrocOperativoValvulaBloqueo", default=None)
    emroc_existencia_valvula_servicio:Optional[bool] = Field(alias="emrocExistenciaValvulaServicio", default=None)
    emroc_modelo_valvula_servicio:Optional[str] = Field(alias="emrocModeloValvulaServicio", default=None)
    emroc_operativo_valvula_servicio:Optional[str] = Field(alias="emrocOperativoValvulaServicio", default=None)
    emroc_existencia_regulador_flujo:Optional[bool] = Field(alias="emrocExistenciaReguladorFlujo", default=None)
    emroc_modelo_regulador_flujo:Optional[str] = Field(alias="emrocModeloReguladorFlujo", default=None)
    emroc_operativo_regulador_flujo:Optional[str] = Field(alias="emrocOperativoReguladorFlujo", default=None)
    emroc_existencia_manometro:Optional[bool] = Field(alias="emrocExistenciaManometro", default=None)
    emroc_modelo_manometro:Optional[str] = Field(alias="emrocModeloManometro", default=None)
    emroc_operativo_manometro:Optional[str] = Field(alias="emrocOperativoManometro", default=None)
    emroc_existencia_trampa_solido:Optional[bool] = Field(alias="emrocExistenciaTrampaSolido", default=None)
    emroc_modelo_trampa_solido:Optional[str] = Field(alias="emrocModeloTrampaSolido", default=None)
    emroc_operativo_trampa_solido:Optional[str] = Field(alias="emrocOperativoTrampaSolido", default=None)
    emroc_existencia_botellas_odorizante:Optional[bool] = Field(alias="", default=None)
    emroc_modelo_botellas_odorizante:Optional[str] = Field(alias="emrocExistenciaBotellasOdorizante", default=None)
    emroc_operativo_botellas_odorizante:Optional[str] = Field(alias="emrocOperativoBotellasOdorizante", default=None)

    # Form Step 05
    acomp_valvula_alivio:Optional[str] = Field(alias="acompValvulaAlivio", default=None)
    acomp_valvula_venteo:Optional[str] = Field(alias="acompValvulaVenteo", default=None)
    acomp_ultima_calibracion:Optional[datetime] = Field(alias="acompUltimaCalibracion", default=None)
    acomp_ventilacion:Optional[str] = Field(alias="acompVentilacion", default=None)
    acomp_limpieza_area_compresor:Optional[str] = Field(alias="acompLimpiezaAreaCompresor", default=None)

    # Form Step 06
    pctrl_cilindro_almacenamiento:Optional[int] = Field(alias="pctrlCilindroAlmacenamiento", default=None)
    pctrl_tuberia_descarga:Optional[int] = Field(alias="pctrlTuberiaDescarga", default=None)
    pctrl_compresion:Optional[int] = Field(alias="pctrlCompresion", default=None)

    # Form Step 07
    calm_acceso_valvula_cierre:Optional[str] = Field(alias="calmAccesoValvulaCierre", default=None)
    calm_conexion_drenaje:Optional[str] = Field(alias="calmConexionDrenaje", default=None)
    calm_interconexiones_acero_inoxidable:Optional[str] = Field(alias="calmInterconexionesAceroInoxidable", default=None)
    calm_ubicacion_cilindros_nta:Optional[str] = Field(alias="calmUbicacionCilindrosNta", default=None)
    calm_ultima_revision:Optional[datetime] = Field(alias="calmUltimaRevision", default=None)

    # Form Step 08
    adisp_surtidor_activo:Optional[str] = Field(alias="adispSurtidorActivo", default=None)
    adisp_base_concreto:Optional[str] = Field(alias="adispBaseConcreto", default=None)
    adisp_demarcaciones_area_recarga:Optional[str] = Field(alias="adispDemarcacionesAreaRecarga", default=None)
    adisp_mangueras_operativas:Optional[str] = Field(alias="adispManguerasOperativas", default=None)
    adisp_mangueras_corroidas:Optional[str] = Field(alias="adispManguerasCorroidas", default=None)
    adisp_cantidad_mangueras:Optional[int] = Field(alias="adispCantidadMangueras", default=None)
    adisp_dispositivo_enganche_nta:Optional[str] = Field(alias="adispDispositivoEngancheNta", default=None)
    adisp_acople_break_away_nta:Optional[str] = Field(alias="adispAcopleBreakAwayNta", default=None)
    adisp_diseno_compatible_vehiculos:Optional[str] = Field(alias="adispDisenoCompatibleVehiculos", default=None)
    adisp_medidor_masico:Optional[str] = Field(alias="adispMedidorMasico", default=None)
    adisp_pantalla_operativa:Optional[str] = Field(alias="adispPantallaOperativa", default=None)
    adisp_scv_instalado:Optional[str] = Field(alias="adispScvInstalado", default=None)
    adisp_scv_operativo:Optional[str] = Field(alias="adispScvOperativo", default=None)    
    adisp_ultimo_mtto:Optional[datetime] = Field(alias="adispUltimoMtto", default=None)
    adisp_senalizaciones_visibles_islas:Optional[str] = Field(alias="adispSenalizacionesVisiblesIslas", default=None)
    adisp_senalizaciones_visibles_islas_nta:Optional[str] = Field(alias="adispSenalizacionesVisiblesIslasNta", default=None)

    # Form Step 09
    sisseg_sistema_alarma_operativo:Optional[str] = Field(alias="sissegSistemaAlarmaOperativo", default=None)
    sisseg_extintores:Optional[str] = Field(alias="sissegExtintores", default=None)
    sisseg_extintores_vencidos:Optional[datetime] = Field(alias="sissegExtintoresVencidos", default=None)
    sisseg_personal_certificado:Optional[str] = Field(alias="sissegPersonalCertificado", default=None)
    sisseg_personal_nta:Optional[str] = Field(alias="sissegPersonalNta", default=None)

    # Form Step 11
    oyr_observaciones:Optional[str] = Field(alias="oyrObservaciones", default=None)
    oyr_recomendaciones:Optional[str] = Field(alias="oyrRecomendaciones", default=None)

    @field_validator("acomp_ultima_calibracion",mode='before')
    @classmethod
    def convertFromIsoFormat(cls, value: str) -> datetime:
        if isinstance(value, str):
            try:
                return datetime.fromisoformat(value)
            except ValueError as error:                
                return None
        return value