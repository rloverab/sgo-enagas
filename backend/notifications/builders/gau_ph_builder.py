from datetime import datetime

from backend.models.gau.ph_activity_model import Solicitud
from backend.models.notifications.config_model import Config
from backend.stores.activity_store import activity_store
from backend.stores.user_store import user_store


class GauPhBuilder:
    # 🔹 Funciones que preparan los datos para cada paso (100% explícitas)
    @staticmethod
    async def build_gerente_registro_solicitud(data: dict) -> Config:    
        gerentes = await user_store.get_users("Gerencia de Atención a Usuarios", "Gerente")
        to = [gerente.email.lower() for gerente in gerentes]
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.upper()
        solicitud = data.get("solicitud", {})
        solicitante_nombre: str = solicitud.get("solicitante", "SOLICITANTE_NOMBRE")
        solicitante_nombre = solicitante_nombre.upper()
        fecha_solicitud_iso = solicitud.get("fecha_solicitud", "")    
        fecha_solicitud = datetime.fromisoformat(fecha_solicitud_iso).strftime("%d/%m/%Y") if fecha_solicitud_iso else "dd/MM/yyyy"
        estado: str = solicitud.get("estado", "ESTADO")
        municipio: str = solicitud.get("municipio", "MUNICIPIO")
        parroquia: str = solicitud.get("parroquia", "PARROQUIA")
        ubicacion: str = solicitud.get("ubicacion", "UBICACION")
        detalle_inmueble_1: str | None = solicitud.get("detalleInmueble1", None)
        detalle_inmueble_2: str | None = solicitud.get("detalleInmueble2", None)
        detalle_inmueble_3: str | None = solicitud.get("detalleInmueble3", None)
        referencia_inmueble: str | None = solicitud.get("referenciaInmueble", None)

        if detalle_inmueble_1:
            ubicacion = f"{ubicacion}. {detalle_inmueble_1}"
        
        if detalle_inmueble_2:
            ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

        if detalle_inmueble_3:
            ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

        if referencia_inmueble:
            ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
        
        ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()
        context = {
            "id_solicitud": id_solicitud,
            "solicitante_nombre": solicitante_nombre,
            "ubicacion": ubicacion,
            "fecha_solicitud": fecha_solicitud,
        }
        config = Config(
            template="gau_ph_gerente_registro_solicitud",
            subject=f"[Sistema] Solicitud PH requiere evaluación - {id_solicitud}",
            to=to,
            context=context
        )
        return config

    @staticmethod
    def build_solicitante_registro_solicitud(data: dict) -> Config:
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        solicitud = data.get("solicitud", {})
        to: str = solicitud.get("email", "")
        to = to.strip().lower()
        solicitante_nombre: str = solicitud.get("solicitante", "SOLICITANTE_NOMBRE")
        solicitante_nombre = solicitante_nombre.strip().upper()
        fecha_solicitud_iso = solicitud.get("fecha_solicitud", "")    
        fecha_solicitud = datetime.fromisoformat(fecha_solicitud_iso).strftime("%d/%m/%Y") if fecha_solicitud_iso else "dd/MM/yyyy"
        context = {
            "id_solicitud": id_solicitud,
            "solicitante_nombre": solicitante_nombre,
            "fecha_solicitud": fecha_solicitud,
        }
        config = Config(
            template="gau_ph_solicitante_registro_solicitud",
            subject=f"Solicitud Registrada Exitosamente - {id_solicitud}",
            to=to,
            context=context
        )
        return config
    
    @staticmethod
    async def build_evalucion_solicitud(data: dict) -> Config:
        """
        Notifica al solicitante que su solicitud de Prueba de Hermeticidad fue APROBADA.
        """
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")        
        activity = await activity_store.get_activity(doc_id=id_solicitud, fields=["_id", "solicitud", "currentStepId"])
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        currentStepId: str = str(activity.get("currentStepId", ""))
        print(currentStepId)

        if currentStepId == "DESIGNACION_PRINCIPAL": # Aprobado
            template="gau_ph_solicitante_aprobacion"
            subject=f"✅ Solicitud APROBADA - Prueba de Hermeticidad {id_solicitud.upper()}"
            fecha_iso = solicitud.fecha_aprobacion or datetime.now().isoformat()
            fecha_fmt = datetime.fromisoformat(fecha_iso).strftime("%d/%m/%Y")

            # Construir ubicación legible
            estado: str = solicitud.estado or "ESTADO"
            municipio: str = solicitud.municipio or "MUNICIPIO"
            parroquia: str = solicitud.parroquia or "PARROQUIA"
            ubicacion: str = solicitud.ubicacion or "UBICACION"
            detalle_inmueble_1: str | None = solicitud.detalle_inmueble_1
            detalle_inmueble_2: str | None = solicitud.detalle_inmueble_2
            detalle_inmueble_3: str | None = solicitud.detalle_inmueble_3
            referencia_inmueble: str | None = solicitud.referencia_inmueble

            if detalle_inmueble_1:
                ubicacion = f"{ubicacion}. {detalle_inmueble_1}"
            
            if detalle_inmueble_2:
                ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

            if detalle_inmueble_3:
                ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

            if referencia_inmueble:
                ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
            
            ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()
        else: # Reprobado
            pass


        
        # Formatear fechas
        fecha_iso = solicitud.fecha_aprobacion or datetime.now().isoformat()
        fecha_fmt = datetime.fromisoformat(fecha_iso).strftime("%d/%m/%Y")
        
        # Construir ubicación legible
        estado: str = solicitud.estado or "ESTADO"
        municipio: str = solicitud.municipio or "MUNICIPIO"
        parroquia: str = solicitud.parroquia or "PARROQUIA"
        ubicacion: str = solicitud.ubicacion or "UBICACION"
        detalle_inmueble_1: str | None = solicitud.detalle_inmueble_1
        detalle_inmueble_2: str | None = solicitud.detalle_inmueble_2
        detalle_inmueble_3: str | None = solicitud.detalle_inmueble_3
        referencia_inmueble: str | None = solicitud.referencia_inmueble

        if detalle_inmueble_1:
            ubicacion = f"{ubicacion}. {detalle_inmueble_1}"
        
        if detalle_inmueble_2:
            ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

        if detalle_inmueble_3:
            ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

        if referencia_inmueble:
            ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
        
        ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()
        
        context = {
            "id_solicitud": id_solicitud.upper(),
            "solicitante_nombre": solicitud.get("solicitante", "").upper(),
            "ubicacion": ubicacion,
            "fecha_aprobacion": fecha_fmt,
            # "enlace_seguimiento": f"{settings.FRONTEND_URL}/tramites/ph/{data.get('_id')}" if settings.FRONTEND_URL else None
        }
        
        return Config(
            template=template,
            subject=subject,
            to=solicitud.get("email", "").lower(),
            context=context
        )
