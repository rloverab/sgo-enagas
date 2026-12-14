from datetime import datetime, timezone
from typing import Literal
from zoneinfo import ZoneInfo

from backend.api.auth.model import UserResponse
from backend.data.repositories.activities.gau.ph.schemas import PersonalDesignado, PhActivity, Solicitud
from backend.notifications.schemas import Config
from backend.data.repositories.activities.store import store as activities_store
from backend.data.repositories.users.store import store as users_store
from backend.core.config import settings


class Builder:
    # 🔹 Funciones que preparan los datos para cada paso (100% explícitas)
    @staticmethod
    def build_gerente_registro_solicitud(data: dict) -> Config:
        gerentes = users_store.get_users("Gerencia de Atención a Usuarios", "Gerente")
        supervisores = users_store.get_users("Gerencia de Atención a Usuarios", "Supervisor(a)")
        to = [gerente.email.lower() for gerente in gerentes]
        cc = [supervisor.email.lower() for supervisor in supervisores]
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.upper()
        solicitud = Solicitud.model_validate(data.get("solicitud", {}))
        solicitante = Builder.__get_solicitante(solicitud=solicitud, formato="PRIMER_NOMBRE_APELLIDO")
        fecha = Builder.__get_local_datetime(solicitud.fecha_solicitud)
        fecha_solicitud = fecha.strftime("%d/%m/%Y")
        context = {
            "id_solicitud": id_solicitud.upper(),
            "solicitante_nombre": solicitante,
            "ubicacion": Builder.__get_ubicacion(solicitud=solicitud).title(),
            "fecha_solicitud": fecha_solicitud,
        }
        config = Config(
            template="gau_ph_gerente_registro_solicitud",
            subject=f"📥 Nueva Solicitud: Prueba de Hermeticidad [{id_solicitud}]",
            to=to,
            cc=cc,
            context=context
        )
        return config

    @staticmethod
    def build_solicitante_registro_solicitud(data: dict) -> Config:
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        solicitud = Solicitud.model_validate(data.get("solicitud", {}))
        to: str = solicitud.email.strip().lower()
        solicitante_nombre = Builder.__get_solicitante(solicitud=solicitud, formato="PRIMER_NOMBRE_APELLIDO")
        fecha = Builder.__get_local_datetime(solicitud.fecha_solicitud)
        fecha_solicitud = fecha.strftime("%d/%m/%Y")
        context = {
            "id_solicitud": id_solicitud.upper(),
            "solicitante_nombre": solicitante_nombre,
            "fecha_solicitud": fecha_solicitud,
        }
        config = Config(
            template="gau_ph_solicitante_registro_solicitud",
            subject=f"📋 Solicitud Registrada: Prueba de Hermeticidad [{id_solicitud}]",
            to=to,
            context=context
        )
        return config
    
    @staticmethod
    def build_evalucion_solicitud(data: dict) -> Config:
        """
        Notifica al solicitante que su solicitud de Prueba de Hermeticidad fue APROBADA o RECHAZADA.
        """
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        activity = activities_store.get_activity(doc_id=id_solicitud, fields=["_id", "solicitud", "currentStepId"])
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        solicitante_nombre = Builder.__get_solicitante(solicitud=solicitud, formato="PRIMER_NOMBRE_APELLIDO")
        currentStepId: str = str(activity.get("currentStepId", ""))
        fecha = solicitud.fecha_evaluacion or datetime.now(timezone.utc)
        fecha = Builder.__get_local_datetime(fecha)
        # fecha_iso = solicitud.fecha_evaluacion or datetime.now().isoformat()
        # fecha_fmt = datetime.fromisoformat(fecha_iso).strftime("%d/%m/%Y")
        fecha_evaluacion = fecha.strftime("%d/%m/%Y")

        # Construir ubicación legible
        # estado: str = solicitud.estado or "ESTADO"
        # municipio: str = solicitud.municipio or "MUNICIPIO"
        # parroquia: str = solicitud.parroquia or "PARROQUIA"
        # ubicacion: str = solicitud.ubicacion or "UBICACION"
        # detalle_inmueble_1: str | None = solicitud.detalle_inmueble_1
        # detalle_inmueble_2: str | None = solicitud.detalle_inmueble_2
        # detalle_inmueble_3: str | None = solicitud.detalle_inmueble_3
        # referencia_inmueble: str | None = solicitud.referencia_inmueble
        motivo_rechazo: str | None = solicitud.motivo_rechazo

        # if detalle_inmueble_1:
        #     ubicacion = f"{ubicacion}. {detalle_inmueble_1}"
        
        # if detalle_inmueble_2:
        #     ubicacion = f"{ubicacion}. {detalle_inmueble_2}"

        # if detalle_inmueble_3:
        #     ubicacion = f"{ubicacion}. {detalle_inmueble_3}"

        # if referencia_inmueble:
        #     ubicacion = f"{ubicacion}. Punto de referencia: {referencia_inmueble}"
        
        # ubicacion = f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().upper()

        if currentStepId == "GAU_PH_DESIGNACION_PRINCIPAL": # Aprobado
            template="gau_ph_solicitante_aprobacion"
            subject=f"✅ Solicitud APROBADA - Prueba de Hermeticidad {id_solicitud.upper()}"
            motivo_rechazo=""

            
        else: # Reprobado
            template="gau_ph_solicitante_rechazo"
            subject=f"❌ Solicitud NO APROBADA - Prueba de Hermeticidad {id_solicitud.upper()}"
            motivo_rechazo=motivo_rechazo

        context = {
            "id_solicitud": id_solicitud.upper(),
            # "solicitante_nombre": solicitud.solicitante.title(),
            "solicitante_nombre": solicitante_nombre,
            # "ubicacion": ubicacion,
            "ubicacion": Builder.__get_ubicacion(solicitud=solicitud),
            "fecha_evaluacion": fecha_evaluacion,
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
    def build_supervisor_gau_aprobacion(data: dict) -> Config | None:
        """
        Notifica al supervisor sobre la activación del protocolo de aplicación de Prueba de Hermeticidad (Solo en APROBADO).
        """
        return Builder.__build_notificacion_aprobacion(data, "Gerencia de Atención a Usuarios", "Supervisor(a)")
    
    @staticmethod
    def build_gerente_go_aprobacion(data: dict) -> Config | None:
        """
        Informa al gerente de operaciones sobre la activación del protocolo de aplicación de Prueba de Hermeticidad (Solo en APROBADO).
        """
        return Builder.__build_notificacion_aprobacion(data, "Gerencia de Operaciones", "Gerente")
    
    @staticmethod
    def build_designacion_principal(data: dict) -> Config:
        """
        Notifica al personal seleccionado para la aplicación de la prueba de hermeticidad.
        """
        template = "gau_ph_designacion_tecnico"
        personal = "personalGau"

        id_actividad: str = data.get("_id", "ID_ACTIVIDAD")
        activity: dict = activities_store.get_activity(doc_id=id_actividad, fields=["_id", "solicitud", personal])

        personal_designado: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal, {}))
        
        users_to = personal_designado.lideres + personal_designado.apoyo        
        users_cco: list[UserResponse] = users_store.get_users(department="Gerencia de Atención a Usuarios",position="Gerente")
        return Builder.__build_designacion(
            activity=activity, 
            template=template, 
            personal=personal, 
            users_to=users_to, 
            users_cco=users_cco
        )
    
    @staticmethod
    def build_designacion_operaciones(data: dict) -> Config:
        """
        Notifica al personal seleccionado para la aplicación de la prueba de hermeticidad.
        """
        template = "gau_ph_designacion_tecnico"
        personal_go = "personalGo"
        personal_gau = "personalGau"
        
        id_actividad: str = data.get("_id", "ID_ACTIVIDAD")
        activity: dict = activities_store.get_activity(doc_id=id_actividad, fields=["_id", "solicitud", personal_go, personal_gau])
        
        gerentes_gau: list[UserResponse] = users_store.get_users(department="Gerencia de Atención a Usuarios",position="Gerente")
        supervisor_gau: list[UserResponse] = users_store.get_users(department="Gerencia de Atención a Usuarios",position="Supervisor(a)")
        
        personal_designado_go: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal_go, {}))
        personal_designado_gau: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal_gau, {}))
        
        users_to = personal_designado_go.apoyo        
        users_cco = gerentes_gau + supervisor_gau + personal_designado_gau.lideres + personal_designado_gau.apoyo
        return Builder.__build_designacion(activity=activity, template=template, personal=personal_go, users_to=users_to, users_cco=users_cco)
    
    @staticmethod
    def build_evaluacion_complejidad(data: dict) -> Config:
        """
        Notifica a la Gerencia de Operaciones cuando la evaluación técnica 
        determina que se requiere su personal para asistir en la prueba.
        """
        identificador: str = data.get("_id", "N/A")
        template="gau_ph_evaluacion_complejidad"
        subject=f"🤝 Requerimiento de Apoyo: Gerencia de Operaciones [{identificador.upper()}]"
        activity: dict = activities_store.get_activity(doc_id=identificador, fields=["_id", "solicitud"])
        gerentes: list[UserResponse] = users_store.get_users(department="Gerencia de Operaciones",position="Gerente")
        to = [gerente.email.lower() for gerente in gerentes]

        solicitud = Solicitud.model_validate(activity.get("solicitud",{}))        

        # Ubicación limpia y unificada
        ubicacion = Builder.__get_ubicacion(solicitud=solicitud)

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
    def build_gau_ph_contacto_solicitante(data: dict):
        """
        Notifica al solicitante que el proceso ha entrado en fase de programación.
        El técnico asignado lo contactará para acordar fecha y hora.
        """
        identificador: str = data.get("_id", "N/A")
        template="gau_ph_contacto_solicitante"
        subject=f"📅 Visita Técnica Programada: Prueba de Hermeticidad [{identificador.upper()}]"
        _activity = activities_store.get_activity(doc_id=identificador, fields=["_id", "solicitud", "programacion", "personalGau", "personalGo"])
        activity = PhActivity.model_validate(_activity)
        solicitud = activity.solicitud
        gerentes_go: list[UserResponse] = users_store.get_users(department="Gerencia de Operaciones",position="Gerente")
        gerentes_gau: list[UserResponse] = users_store.get_users(department="Gerencia de Atención a Usuarios",position="Gerente")
        supervisor_gau: list[UserResponse] = users_store.get_users(department="Gerencia de Atención a Usuarios",position="Supervisor(a)")
        personal_gau = activity.personal_gau
        personal_go = activity.personal_go
        cco = [gerente.email for gerente in gerentes_go]
        cco += [gerente.email for gerente in gerentes_gau]
        cco += [supervisor.email for supervisor in supervisor_gau]

        if personal_gau:
            cco += [lider.email for lider in personal_gau.lideres]
            cco += [apoyo.email for apoyo in personal_gau.apoyo]

        if personal_go:
            cco += [apoyo.email for apoyo in personal_go.apoyo]

        programacion = activity.programacion
        # fecha_hora = programacion.fecha_hora_local
        # zone_info = ZoneInfo(settings.TIMEZONE)
        # fecha_hora = programacion.fecha_hora_utc.astimezone(zone_info)
        fecha_hora = Builder.__get_local_datetime(programacion.fecha_hora_utc)
        fecha = fecha_hora.strftime("%d/%m/%Y")
        hora = fecha_hora.strftime("%I:%M %p")
        # Ubicación unificada y en mayúsculas
        ubicacion = Builder.__get_ubicacion(solicitud=solicitud)
        
        context = {
            "identificador": identificador.upper(),
            "ubicacion": ubicacion,
            # "fecha_hora": fecha_hora,
            "fecha": fecha,
            "hora": hora,
            # "enlace_seguimiento": f"{settings.FRONTEND_URL}/tramites/{data.get('_id')}" if settings.FRONTEND_URL else None
        }
        
        return Config(
            template=template,
            subject=subject,
            to=solicitud.email.lower(),
            cco=cco,
            context=context
        )

    # FUNCIONES AUXILIARES    
    @staticmethod
    def __build_notificacion_aprobacion(data: dict, department: str, position: str) -> Config | None:        
        id_solicitud: str = data.get("_id", "ID_SOLICITUD")
        id_solicitud = id_solicitud.strip().upper()
        template="gau_ph_notificacion_aprobacion"        
        subject=f"📋 Activación de protocolo: Prueba de Hermeticidad - {id_solicitud.upper()}"
        activity = activities_store.get_activity(doc_id=id_solicitud, fields=["_id", "solicitud", "currentStepId"])
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        motivos = list(filter(lambda x: x.lower().strip() != "otro", solicitud.motivos))
        es_supervisor = department == "Gerencia de Operaciones"

        if not solicitud.solicitud_aprobada:
            return None
        
        # fecha_evaluacion_iso = solicitud.fecha_evaluacion or datetime.now().isoformat()
        # fecha_evaluacion_fmt = datetime.fromisoformat(fecha_evaluacion_iso).strftime("%d/%m/%Y")
        fecha = solicitud.fecha_evaluacion or datetime.now(timezone.utc)
        # fecha = fecha.astimezone(settings.TIMEZONE)
        fecha = Builder.__get_local_datetime(fecha)
        fecha_evaluacion = fecha.strftime("%d/%m/%Y")
        contacto = [
            solicitud.email or "",
            solicitud.telefono or ""
        ]
        ubicacion: str = Builder.__get_ubicacion(solicitud=solicitud)
        supervisores = users_store.get_users(department=department, position=position)
        to = [supervisor.email.lower() for supervisor in supervisores]
        context = {
            "id_solicitud": id_solicitud,
            # "fecha_evaluacion": fecha_evaluacion_fmt,
            "fecha_evaluacion": fecha_evaluacion,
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
    def __get_ubicacion(solicitud: Solicitud) -> str:
        estado: str = (("Edo. " + solicitud.estado) if solicitud.estado.lower() != "distrito capital" else solicitud.estado) or "ESTADO"
        municipio: str = ("Mun. " + solicitud.municipio) or "MUNICIPIO"
        parroquia: str = ("Pqa. " + solicitud.parroquia) or "PARROQUIA"
        ubicacion: str = solicitud.ubicacion or "UBICACION"
        detalle_inmueble_1: str | None = solicitud.detalle_inmueble_1
        detalle_inmueble_2: str | None = solicitud.detalle_inmueble_2
        detalle_inmueble_3: str | None = solicitud.detalle_inmueble_3
        referencia_inmueble: str = f"Punto de referencia: {solicitud.referencia_inmueble}." if solicitud.referencia_inmueble else ""
        rif: str = (f" (RIF: {solicitud.rif})" if solicitud.rif else "")

        if detalle_inmueble_1:
            edificacion: str = ""

            if solicitud.tipo_inmueble.lower() == "apartamento":
                edificacion = "edificio"
            elif solicitud.tipo_inmueble.lower() == "casa":
                edificacion = solicitud.tipo_inmueble.lower()                
            
            ubicacion = f"{ubicacion}{rif}. {edificacion} {detalle_inmueble_1}"
        
        if detalle_inmueble_2:
            inmueble: str = ""
            
            # if solicitud.tipo_inmueble.lower() == "apartamento":
            #     inmueble = " Apartamento "

            if solicitud.tipo_inmueble.lower() == "apartamento":
                inmueble = " Piso "
            
            ubicacion = f"{ubicacion}.{inmueble}{detalle_inmueble_2}"

        if detalle_inmueble_3:
            # if solicitud.tipo_inmueble.lower() == "apartamento":
            #     piso = " Piso "

            if solicitud.tipo_inmueble.lower() == "apartamento":
                piso = " Apartamento "

            ubicacion = f"{ubicacion}.{piso}{detalle_inmueble_3}"

        if referencia_inmueble:
            ubicacion = f"{ubicacion}. {referencia_inmueble}"
        
        return f"{estado}. {municipio}. {parroquia}. {ubicacion}".strip().title()
    
    @staticmethod 
    def __build_designacion(
        activity: dict, 
        template: str,
        personal: str,
        users_to: list[UserResponse], 
        users_cc: list[UserResponse] = [], 
        users_cco: list[UserResponse] = []
    ) -> Config:
        id_actividad = activity.get("_id").upper()
        subject=f"🔔 Asignación de Personal Técnico: Prueba de Hermeticidad [{id_actividad}]"
        solicitud: Solicitud = Solicitud.model_validate(activity.get("solicitud", {}))
        personal_designado: PersonalDesignado = PersonalDesignado.model_validate(activity.get(personal, {}))
        # fecha_designacion = datetime.fromisoformat(personal_designado.fecha_designacion).strftime("%d/%m/%Y")
        fecha = Builder.__get_local_datetime(personal_designado.fecha_designacion)
        fecha_designacion = fecha.strftime("%d/%m/%Y")

        # Construir ubicación legible
        ubicacion = Builder.__get_ubicacion(solicitud=solicitud)
        equipo_tecnico = [f"{user.name_1.title()} {user.last_name_1.title()}" for user in users_to]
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

    @staticmethod
    def __get_solicitante(solicitud: Solicitud, formato: Literal["COMPLETO","PRIMER_NOMBRE_APELLIDO","INICIAL_SEGUNDO"] = "PRIMER_NOMBRE_APELLIDO") -> str:        
        n_1 = solicitud.nombre_1.strip().title()
        n_2 = solicitud.nombre_2.strip().title() if solicitud.nombre_2 else ""
        a_1 = solicitud.apellido_1.strip().title()
        a_2 = solicitud.apellido_2.strip().title() if solicitud.apellido_2 else ""

        if formato == "PRIMER_NOMBRE_APELLIDO":
            return f"{n_1} {a_1}"
        elif formato == "INICIAL_SEGUNDO":
            return f"{n_1}{f" {n_2[0]}." if n_2 else n_2} {a_1}{f" {a_2[0]}." if a_2 else a_2}"
        else:
            return f"{n_1} {n_2} {a_1} {a_2}"

    @staticmethod
    def __get_local_datetime(dt: datetime) -> datetime:
        zone_info = ZoneInfo(settings.TIMEZONE)
        return dt.astimezone(zone_info)