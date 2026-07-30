from datetime import datetime

from backend.auth.schemas import UserResponse
from backend.models.gau.ph_activity_model import PersonalDesignado, Programacion, Solicitud
from backend.models.notifications.config_model import Config
from backend.stores.activity_store import activity_store
from backend.stores.user_store import user_store


class GauPhBuilder:
    # 🔹 Funciones que preparan los datos para cada paso (100% explícitas)
    @staticmethod
    async def build_gerente_registro_solicitud(data: dict) -> Config:    
        gerentes = await user_store.get_users("Gerencia de Atención a Usuarios", "Gerente")
        supervisores = await user_store.get_users("Gerencia de Atención a Usuarios", "Supervisor(a)")
        to = [gerente.email.lower() for gerente in gerentes]
        cc = [supervisor.email.lower() for supervisor in supervisores]
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.upper()
        solicitud = data.get("solicitud", {})
        solicitante_nombre: str = solicitud.get("solicitante", "SOLICITANTE_NOMBRE")
        solicitante_nombre = solicitante_nombre.upper()
        fecha_solicitud_iso = solicitud.get("fechaSolicitud", "")    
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
            "id_solicitud": id_solicitud.upper(),
            "solicitante_nombre": solicitante_nombre,
            "ubicacion": ubicacion,
            "fecha_solicitud": fecha_solicitud,
        }
        config = Config(
            template="gau_ph_gerente_registro_solicitud",
            subject=f"[Sistema] Nueva Solicitud de Prueba de Hermeticidad - {id_solicitud}",
            to=to,
            cc=cc,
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
        fecha_solicitud_iso = solicitud.get("fechaSolicitud", "")    
        fecha_solicitud = datetime.fromisoformat(fecha_solicitud_iso).strftime("%d/%m/%Y") if fecha_solicitud_iso else "dd/MM/yyyy"
        context = {
            "id_solicitud": id_solicitud.upper(),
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
        Notifica al solicitante que su solicitud de Prueba de Hermeticidad fue APROBADA o RECHAZADA.
        """
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        activity = await activity_store.get_activity(doc_id=id_solicitud, fields=["_id", "solicitud", "currentStepId"])
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        currentStepId: str = str(activity.get("currentStepId", ""))                
        fecha_iso = solicitud.fecha_evaluacion or datetime.now().isoformat()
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
        motivo_rechazo: str | None = solicitud.motivo_rechazo

        if detalle_inmueble_1:
            ubicacion = f"{ubicacion}. {detalle_inmueble_1}"
        
        if detalle_inmueble_2:
            ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

        if detalle_inmueble_3:
            ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

        if referencia_inmueble:
            ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
        
        ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()

        if currentStepId == "GAU_PH_DESIGNACION_PRINCIPAL": # Aprobado
            template="gau_ph_solicitante_aprobacion"
            subject=f"✅ Solicitud APROBADA - Prueba de Hermeticidad {id_solicitud.upper()}"
            # fecha_iso = solicitud.fecha_evaluacion or datetime.now().isoformat()
            # fecha_fmt = datetime.fromisoformat(fecha_iso).strftime("%d/%m/%Y")
            motivo_rechazo=""

            
        else: # Reprobado
            template="gau_ph_solicitante_rechazo"
            subject=f"❌ Solicitud NO APROBADA - Prueba de Hermeticidad {id_solicitud.upper()}"
            motivo_rechazo=motivo_rechazo

        context = {
            "id_solicitud": id_solicitud.upper(),
            "solicitante_nombre": solicitud.solicitante.upper(),
            "ubicacion": ubicacion,
            "fecha_evaluacion": fecha_fmt,
            "motivo_rechazo": motivo_rechazo
            # "enlace_seguimiento": f"{settings.FRONTEND_URL}/tramites/ph/{data.get('_id')}" if settings.FRONTEND_URL else None
        }
        
        return Config(
            template=template,
            subject=subject,
            to=solicitud.email.lower(),
            context=context
        )
    
    @staticmethod
    async def build_supervisor_gau_aprobacion(data: dict) -> Config | None:
        """
        Notifica al supervisor sobre la activación del protocolo de aplicación de Prueba de Hermeticidad (Solo en APROBADO).
        """
        return await GauPhBuilder._build_notificacion_aprobacion(data, "Gerencia de Atención a Usuarios", "Supervisor(a)")
    
    @staticmethod
    async def build_gerente_go_aprobacion(data: dict) -> Config | None:
        """
        Informa al gerente de operaciones sobre la activación del protocolo de aplicación de Prueba de Hermeticidad (Solo en APROBADO).
        """
        return await GauPhBuilder._build_notificacion_aprobacion(data, "Gerencia de Operaciones", "Gerente")
    
    @staticmethod
    async def _build_notificacion_aprobacion(data: dict, department: str, position: str) -> Config | None:        
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        template="gau_ph_notificacion_aprobacion"        
        subject=f"📊 Activación de protocolo: Prueba de Hermeticidad - {id_solicitud.upper()}"
        activity = await activity_store.get_activity(doc_id=id_solicitud, fields=["_id", "solicitud", "currentStepId"])
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        motivos = list(filter(lambda x: x.lower().strip() != "otro", solicitud.motivos))
        es_supervisor = department == "Gerencia de Operaciones"

        if not solicitud.solicitud_aprobada:
            return None
        fecha_evaluacion_iso = solicitud.fecha_evaluacion or datetime.now().isoformat()
        fecha_evaluacion_fmt = datetime.fromisoformat(fecha_evaluacion_iso).strftime("%d/%m/%Y")
        contacto = [
            solicitud.email or "",
            solicitud.telefono or ""
        ]
        ubicacion: str = GauPhBuilder._get_ubicacion(solicitud=solicitud)
        supervisores = await user_store.get_users(department=department, position=position)
        to = [supervisor.email.lower() for supervisor in supervisores]
        context = {
            "id_solicitud": id_solicitud,
            "fecha_evaluacion": fecha_evaluacion_fmt,
            "solicitante_documento": solicitud.documento_identidad,
            "contacto": ", ".join(contacto),
            "tipo_inmueble": solicitud.tipo_inmueble,
            "ubicacion": ubicacion,
            "motivos": motivos,
            "otro_motivo": solicitud.otro_motivo or "",
            "es_supervisor": es_supervisor
        }
        
        return Config(
            template=template,
            subject=subject,
            to=to,
            context=context
        )

    @staticmethod
    async def build_designacion_principal(data: dict) -> Config:
        """
        Notifica al personal seleccionado para la aplicación de la prueba de hermeticidad.
        """
        template = "gau_ph_designacion_tecnico"
        personal = "personalGau"

        id_actividad: str = data.get("_id", "ID_ACTIVIDAD")
        activity: dict = await activity_store.get_activity(doc_id=id_actividad, fields=["_id", "solicitud", personal])

        personal_designado: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal, {}))
        
        users_to = personal_designado.lideres + personal_designado.apoyo        
        users_cc: list[UserResponse] = await user_store.get_users(department="Gerencia de Atención a Usuarios",position="Gerente")
        return await GauPhBuilder._build_designacion(activity=activity, template=template, personal=personal, users_to=users_to, users_cc=users_cc)
    
    @staticmethod
    async def build_designacion_operaciones(data: dict) -> Config:
        """
        Notifica al personal seleccionado para la aplicación de la prueba de hermeticidad.
        """
        template = "gau_ph_designacion_tecnico"
        personal_go = "personalGo"
        personal_gau = "personalGau"
        
        id_actividad: str = data.get("_id", "ID_ACTIVIDAD")
        activity: dict = await activity_store.get_activity(doc_id=id_actividad, fields=["_id", "solicitud", personal_go, personal_gau])
        
        gerentes_gau: list[UserResponse] = await user_store.get_users(department="Gerencia de Atención a Usuarios",position="Gerente")
        supervisor_gau: list[UserResponse] = await user_store.get_users(department="Gerencia de Atención a Usuarios",position="Supervisor(a)")
        
        personal_designado_go: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal_go, {}))
        personal_designado_gau: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal_gau, {}))
        
        users_to = personal_designado_go.apoyo        
        users_cc = gerentes_gau + supervisor_gau + personal_designado_gau.lideres + personal_designado_gau.apoyo
        return await GauPhBuilder._build_designacion(activity=activity, template=template, personal=personal_go, users_to=users_to, users_cc=users_cc)
    
    @staticmethod
    async def build_evaluacion_complejidad(data: dict) -> Config:
        """
        Notifica a la Gerencia de Operaciones cuando la evaluación técnica 
        determina que se requiere su personal para asistir en la prueba.
        """
        identificador: str = data.get("_id", "N/A")
        template="gau_ph_evaluacion_complejidad"
        subject=f"📊 Requiere apoyo Gerencia de Operaciones - {identificador.upper()}"
        activity: dict = await activity_store.get_activity(doc_id=identificador, fields=["_id", "solicitud"])
        gerentes: list[UserResponse] = await user_store.get_users(department="Gerencia de Operaciones",position="Gerente")
        to = [gerente.email.lower() for gerente in gerentes]

        solicitud = Solicitud.model_validate(activity.get("solicitud",{}))        

        # Ubicación limpia y unificada
        ubicacion = GauPhBuilder._get_ubicacion(solicitud=solicitud)

        context = {
            "identificador": identificador.upper(),
            "ubicacion": ubicacion
            # "nivel_complejidad": evaluacion.get("nivel_complejidad", "PENDIENTE").upper(),
            # "justificacion": evaluacion.get("justificacion_tecnica", "Se requiere soporte especializado por condiciones técnicas o logísticas del sistema."),
            # "enlace_detalle": f"{settings.FRONTEND_URL}/actividades/ph/{payload.get('_id')}/designacion-ops" if settings.FRONTEND_URL else None
        }

        return Config(
            template=template,
            subject=subject,
            to=to,
            context=context
        )
    
    @staticmethod
    async def build_gau_ph_contacto_solicitante(data: dict):
        """
        Notifica al solicitante que el proceso ha entrado en fase de programación.
        El técnico asignado lo contactará para acordar fecha y hora.
        """
        identificador: str = data.get("_id", "N/A")
        template="gau_ph_contacto_solicitante"
        subject=f" Coordinación de fecha y hora - {identificador.upper()}"
        activity: dict = await activity_store.get_activity(doc_id=identificador, fields=["_id", "solicitud", "programacion"])
        solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        programacion = Programacion.model_validate(activity.get("programacion", {}))
        fecha_hora = programacion.fecha_hora_local
        # Ubicación unificada y en mayúsculas
        ubicacion = GauPhBuilder._get_ubicacion(solicitud=solicitud)
        
        context = {
            "identificador": identificador.upper(),
            "ubicacion": ubicacion,
            "fecha_hora": fecha_hora
            # "enlace_seguimiento": f"{settings.FRONTEND_URL}/tramites/{data.get('_id')}" if settings.FRONTEND_URL else None
        }
        
        return Config(
            template=template,
            subject=subject,
            to=solicitud.email.lower(),
            context=context
        )

    # FUNCIONES AUXILIARES
    
    @staticmethod
    def _get_ubicacion(solicitud: Solicitud) -> str:
        estado: str = (("Edo. " + solicitud.estado) if solicitud.estado.lower() != "distrito capital" else solicitud.estado) or "ESTADO"
        municipio: str = ("Mun. " + solicitud.municipio) or "MUNICIPIO"
        parroquia: str = ("Pqa. " + solicitud.parroquia) or "PARROQUIA"
        ubicacion: str = solicitud.ubicacion or "UBICACION"
        detalle_inmueble_1: str | None = solicitud.detalle_inmueble_1
        detalle_inmueble_2: str | None = solicitud.detalle_inmueble_2
        detalle_inmueble_3: str | None = solicitud.detalle_inmueble_3
        referencia_inmueble: str | None = solicitud.referencia_inmueble
        rif: str = (f" (RIF: {solicitud.rif})" if solicitud.rif else "")

        if detalle_inmueble_1:
            ubicacion = f"{ubicacion}{rif}. {detalle_inmueble_1}"
        
        if detalle_inmueble_2:
            ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

        if detalle_inmueble_3:
            ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

        if referencia_inmueble:
            ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
        
        ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()
        return ubicacion
    
    @staticmethod 
    async def _build_designacion(
        activity: dict, 
        template: str,
        personal: str,
        users_to: list[UserResponse], 
        users_cc: list[UserResponse] = [], 
        users_cco: list[UserResponse] = []
    ) -> Config:
        # id_actividad: str = activity.get("_id", "ID_ACTIVIDAD")
        # subject=f"🔔 Asignación de Personal Técnico - Prueba de Hermeticidad {id_actividad.upper()}"
        # activity: dict = await activity_store.get_activity(doc_id=id_actividad, fields=["_id", "solicitud", personal]) 
        id_actividad = activity.get("_id").upper()
        subject=f"🔔 Asignación de Personal Técnico - Prueba de Hermeticidad {id_actividad}"
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        personal_designado: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal, {}))
        fecha_designacion = datetime.fromisoformat(personal_designado.fecha_designacion).strftime("%d/%m/%Y")

        # Construir ubicación legible
        ubicacion = GauPhBuilder._get_ubicacion(solicitud=solicitud)
        # lideres = [f"{lider.name_1.upper()} {lider.last_name_1.upper()}" for lider in personalDesignado.lideres]
        # apoyo = [f"{apoyo.name_1.upper()} {apoyo.last_name_1.upper()}" for apoyo in personalDesignado.apoyo]
        # equipo_tecnico = lideres + apoyo
        equipo_tecnico = [f"{user.name_1.upper()} {user.last_name_1.upper()}" for user in users_to]
        # emails_lideres = [lider.email.lower() for lider in personalDesignado.lideres]
        # email_apoyo = [apoyo.email.lower() for apoyo in personalDesignado.apoyo]
        # emails_cc = users_cc if users_cc else None
        # to = emails_lideres + email_apoyo
        to = [user.email.lower() for user in users_to]
        cc = [user.email.lower() for user in users_cc]
        cco = [user.email.lower() for user in users_cco]
        context = {
            "id_actividad": id_actividad,
            "fecha_designacion": fecha_designacion,
            "ubicacion": ubicacion,        
            "equipo_tecnico": ", ".join(equipo_tecnico)
        }

        return Config(
            template=template,
            subject=subject,
            to=to,
            cc=cc if cc else None,
            cco=cco if cco else None,
            context=context
        )