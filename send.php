<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $nombre = $_POST["nombre_estudiante"];
    $edad = $_POST["edad_estudiante"];
    $fecha_nacimiento = $_POST["fecha_nacimiento"];
    $jornada = $_POST["jornada"];
    $grado = $_POST["grado_interes"];
    $correo = $_POST["correo_contacto"];

    $to = "colegiopragasecretaria@gmail.com";
    $subject = "Nueva preinscripción - Colegio Praga";
    $message = "Se ha recibido una nueva preinscripción:\n\n";
    $message .= "👤 Nombre: $nombre\n";
    $message .= "📅 Edad: $edad años\n";
    $message .= "🎂 Fecha de nacimiento: $fecha_nacimiento\n";
    $message .= "🕒 Jornada: $jornada\n";
    $message .= "🏫 Grado de interés: $grado\n";
    $message .= "📧 Correo de contacto: $correo\n";

    $headers = "From: no-reply@tudominio.com";

    if (mail($to, $subject, $message, $headers)) {
        echo "✅ Preinscripción enviada correctamente.";
    } else {
        echo "❌ Error al enviar el formulario. Intente de nuevo.";
    }
}
?>
