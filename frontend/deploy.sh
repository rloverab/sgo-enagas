#!/bin/bash

# ───────────────────────────────────────────────────────────────
# 🛠️  Script de despliegue para Angular + Apache (Ubuntu 24.04)
# Autor: Roger Lovera
# Proyecto: sgo-enagas/frontend
# ✔️ Ahora incluye: auto-configuración de Virtual Host
# ───────────────────────────────────────────────────────────────

set -e

# 🔧 CONFIGURACIÓN
PROJECT_DIR="/home/rloverab/Documentos/Proyectos/sgo-enagas/frontend"
DIST_PATH="$PROJECT_DIR/dist/frontend/browser"
SITE_NAME="sgo-enagas"
TARGET_DIR="/var/www/$SITE_NAME"
APACHE_SITE="/etc/apache2/sites-available/${SITE_NAME}.conf"
SERVER_IP="192.168.1.154"  # ← Cambia si tu IP cambia (o usa dominio)

echo "🚀 Despliegue iniciado: $SITE_NAME"

# 1️⃣ Compilar app
echo "📦 Construyendo app Angular..."
cd "$PROJECT_DIR"
npm run build -- --configuration production

if [ ! -f "$DIST_PATH/index.html" ]; then
    echo "❌ Error: index.html no encontrado en $DIST_PATH"
    exit 1
fi
echo "✅ Build completado."

# 2️⃣ Copiar a /var/www (modo recomendado)
echo "➡️  Copiando archivos a $TARGET_DIR..."
sudo mkdir -p "$TARGET_DIR"
sudo cp -r "$DIST_PATH/"* "$TARGET_DIR/"
sudo chown -R www-data:www-data "$TARGET_DIR"
sudo chmod -R 755 "$TARGET_DIR"
sudo find "$TARGET_DIR" -type f -name "*.html" -exec chmod 644 {} \;
echo "✅ Archivos desplegados."

# 3️⃣ 🔧 Configuración automática de Apache (solo si no existe)
if [ ! -f "$APACHE_SITE" ]; then
    echo "🔧 Creando Virtual Host en $APACHE_SITE..."
    sudo tee "$APACHE_SITE" > /dev/null <<EOF
<VirtualHost *:80>
    ServerName $SERVER_IP
    DocumentRoot $TARGET_DIR

    <Directory "$TARGET_DIR">
        Require all granted
        FallbackResource /index.html
    </Directory>

    ErrorLog \${APACHE_LOG_DIR}/${SITE_NAME}_error.log
    CustomLog \${APACHE_LOG_DIR}/${SITE_NAME}_access.log combined
</VirtualHost>
EOF
    echo "✅ Virtual Host creado."
fi

# 4️⃣ Habilitar sitio y deshabilitar default (solo si es necesario)
NEEDS_RESTART=false

if [ ! -L "/etc/apache2/sites-enabled/$(basename $APACHE_SITE)" ]; then
    echo "🔄 Habilitando sitio $SITE_NAME..."
    sudo a2ensite "$(basename $APACHE_SITE)"
    NEEDS_RESTART=true
fi

if [ -L "/etc/apache2/sites-enabled/000-default.conf" ]; then
    echo "🗑️  Deshabilitando sitio por defecto (000-default)..."
    sudo a2dissite 000-default.conf
    NEEDS_RESTART=true
fi

# 5️⃣ Recargar/reiniciar Apache
if [ "$NEEDS_RESTART" = true ]; then
    echo "🔁 Reiniciando Apache..."
    sudo systemctl restart apache2
else
    echo "🔄 Recargando Apache (config ligera)..."
    sudo systemctl reload apache2
fi

# 6️⃣ Verificación final
if curl -s --max-time 3 http://localhost/ | grep -q "<title>"; then
    echo "🎉 ¡Despliegue exitoso!"
    echo "🌐 Accede desde: http://$SERVER_IP"
else
    echo "⚠️  Advertencia: no se detectó <title> en la respuesta de localhost."
    echo "   Verifica: sudo apache2ctl -S  y  ls -l $TARGET_DIR"
fi