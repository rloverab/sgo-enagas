from datetime import datetime
from pydantic import Field, field_validator

from backend.models.common.base_form_model import BaseForm


class GoForm01(BaseForm):
    # Form Step 01    
    est_nombre:str | None = Field(alias="estNombre", default=None)
    est_rif:str | None = Field(alias="estRif", default=None)
    est_estado:str | None = Field(alias="estEstado", default=None)
    est_municipio:str | None = Field(alias="estMunicipio", default=None)
    est_parroquia:str | None = Field(alias="estParroquia", default=None)
    est_direccion:str | None = Field(alias="estDireccion", default=None)
    est_ubicacion:str | None = Field(alias="estUbicacion", default=None)
    est_tipo_estacion:str | None = Field(alias="estTipoEstacion", default=None)
    est_servicios:list[str] | None = Field(alias="estServicios", default=None)
    est_tipo_consumo:str | None = Field(alias="estTipoConsumo", default=None)
    est_horarios_servicio:list[str] | None = Field(alias="estHorariosServicio", default=None)

    # Form Step 02
    caract_tipo_isla:str | None = Field(alias="caractTipoIsla", default=None)
    caract_iluminacion_nta:str | None = Field(alias="caractIluminacionNta", default=None)
    caract_senales_horizontales:list[str] | None = Field(alias="caractSenalesHorizontales", default=None)
    caract_senales_verticales:list[str] | None = Field(alias="", default=None)
    caract_tipo_pavimento:str | None = Field(alias="caractSenalesVerticales", default=None)
    caract_delimitacion:list[str] | None = Field(alias="caractDelimitacion", default=None)
    caract_establecimiento_mecanico:str | None = Field(alias="caractEstablecimientoMecanico", default=None)
    caract_distancia_mecanico:int | None = Field(alias="caractDistanciaMecanico", default=None)
    caract_multitudinario:str | None = Field(alias="caractMultitudinario", default=None)

    # Form Step 03
    emrc_infraestructura:str | None = Field(alias="emrcInfraestructura", default=None)
    emrc_maleza:str | None = Field(alias="emrcMaleza", default=None)
    emrc_pintura_nta:str | None = Field(alias="emrcPinturaNta", default=None)
    emrc_accesibilidad:str | None = Field(alias="emrcAccesibilidad", default=None)
    emrc_corrosion:str | None = Field(alias="emrcCorrosion", default=None)
    emrc_diametro_entrada:str | None = Field(alias="emrcDiametroEntrada", default=None)
    emrc_diametro_salida:str | None = Field(alias="emrcDiametroSalida", default=None)
    emrc_senalizaciones:list[str] | None = Field(alias="emrcSenalizaciones", default=None)

    # Form Step 04
    emroc_existencia_valvula_bloqueo:bool | None = Field(alias="emrocExistenciaValvulaBloqueo", default=None)
    emroc_modelo_valvula_bloqueo:str | None = Field(alias="emrocModeloValvulaBloqueo", default=None)
    emroc_operativo_valvula_bloqueo:str | None = Field(alias="emrocOperativoValvulaBloqueo", default=None)
    emroc_existencia_valvula_servicio:bool | None = Field(alias="emrocExistenciaValvulaServicio", default=None)
    emroc_modelo_valvula_servicio:str | None = Field(alias="emrocModeloValvulaServicio", default=None)
    emroc_operativo_valvula_servicio:str | None = Field(alias="emrocOperativoValvulaServicio", default=None)
    emroc_existencia_regulador_flujo:bool | None = Field(alias="emrocExistenciaReguladorFlujo", default=None)
    emroc_modelo_regulador_flujo:str | None = Field(alias="emrocModeloReguladorFlujo", default=None)
    emroc_operativo_regulador_flujo:str | None = Field(alias="emrocOperativoReguladorFlujo", default=None)
    emroc_existencia_manometro:bool | None = Field(alias="emrocExistenciaManometro", default=None)
    emroc_modelo_manometro:str | None = Field(alias="emrocModeloManometro", default=None)
    emroc_operativo_manometro:str | None = Field(alias="emrocOperativoManometro", default=None)
    emroc_existencia_trampa_solido:bool | None = Field(alias="emrocExistenciaTrampaSolido", default=None)
    emroc_modelo_trampa_solido:str | None = Field(alias="emrocModeloTrampaSolido", default=None)
    emroc_operativo_trampa_solido:str | None = Field(alias="emrocOperativoTrampaSolido", default=None)
    emroc_existencia_botellas_odorizante:bool | None = Field(alias="", default=None)
    emroc_modelo_botellas_odorizante:str | None = Field(alias="emrocExistenciaBotellasOdorizante", default=None)
    emroc_operativo_botellas_odorizante:str | None = Field(alias="emrocOperativoBotellasOdorizante", default=None)

    # Form Step 05
    acomp_valvula_alivio:str | None = Field(alias="acompValvulaAlivio", default=None)
    acomp_valvula_venteo:str | None = Field(alias="acompValvulaVenteo", default=None)
    acomp_ultima_calibracion:datetime | None = Field(alias="acompUltimaCalibracion", default=None)
    acomp_ventilacion:str | None = Field(alias="acompVentilacion", default=None)
    acomp_limpieza_area_compresor:str | None = Field(alias="acompLimpiezaAreaCompresor", default=None)

    # Form Step 06
    pctrl_cilindro_almacenamiento:int | None = Field(alias="pctrlCilindroAlmacenamiento", default=None)
    pctrl_tuberia_descarga:int | None = Field(alias="pctrlTuberiaDescarga", default=None)
    pctrl_compresion:int | None = Field(alias="pctrlCompresion", default=None)

    # Form Step 07
    calm_acceso_valvula_cierre:str | None = Field(alias="calmAccesoValvulaCierre", default=None)
    calm_conexion_drenaje:str | None = Field(alias="calmConexionDrenaje", default=None)
    calm_interconexiones_acero_inoxidable:str | None = Field(alias="calmInterconexionesAceroInoxidable", default=None)
    calm_ubicacion_cilindros_nta:str | None = Field(alias="calmUbicacionCilindrosNta", default=None)
    calm_ultima_revision:datetime | None = Field(alias="calmUltimaRevision", default=None)

    # Form Step 08
    adisp_surtidor_activo:str | None = Field(alias="adispSurtidorActivo", default=None)
    adisp_base_concreto:str | None = Field(alias="adispBaseConcreto", default=None)
    adisp_demarcaciones_area_recarga:str | None = Field(alias="adispDemarcacionesAreaRecarga", default=None)
    adisp_mangueras_operativas:str | None = Field(alias="adispManguerasOperativas", default=None)
    adisp_mangueras_corroidas:str | None = Field(alias="adispManguerasCorroidas", default=None)
    adisp_cantidad_mangueras:int | None = Field(alias="adispCantidadMangueras", default=None)
    adisp_dispositivo_enganche_nta:str | None = Field(alias="adispDispositivoEngancheNta", default=None)
    adisp_acople_break_away_nta:str | None = Field(alias="adispAcopleBreakAwayNta", default=None)
    adisp_diseno_compatible_vehiculos:str | None = Field(alias="adispDisenoCompatibleVehiculos", default=None)
    adisp_medidor_masico:str | None = Field(alias="adispMedidorMasico", default=None)
    adisp_pantalla_operativa:str | None = Field(alias="adispPantallaOperativa", default=None)
    adisp_scv_instalado:str | None = Field(alias="adispScvInstalado", default=None)
    adisp_scv_operativo:str | None = Field(alias="adispScvOperativo", default=None)    
    adisp_ultimo_mtto:datetime | None = Field(alias="adispUltimoMtto", default=None)
    adisp_senalizaciones_visibles_islas:str | None = Field(alias="adispSenalizacionesVisiblesIslas", default=None)
    adisp_senalizaciones_visibles_islas_nta:str | None = Field(alias="adispSenalizacionesVisiblesIslasNta", default=None)

    # Form Step 09
    sisseg_sistema_alarma_operativo:str | None = Field(alias="sissegSistemaAlarmaOperativo", default=None)
    sisseg_extintores:str | None = Field(alias="sissegExtintores", default=None)
    sisseg_extintores_vencidos:datetime | None = Field(alias="sissegExtintoresVencidos", default=None)
    sisseg_personal_certificado:str | None = Field(alias="sissegPersonalCertificado", default=None)
    sisseg_personal_nta:str | None = Field(alias="sissegPersonalNta", default=None)

    # Form Step 11
    oyr_observaciones:str | None = Field(alias="oyrObservaciones", default=None)
    oyr_recomendaciones:str | None = Field(alias="oyrRecomendaciones", default=None)

    @field_validator("acomp_ultima_calibracion",mode='before')
    @classmethod
    def convertFromIsoFormat(cls, value: str) -> datetime:
        if isinstance(value, str):
            try:
                return datetime.fromisoformat(value)
            except ValueError as error:                
                return None
        return value