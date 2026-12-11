<?php
// Configuración de la base de datos (XAMPP por defecto)
$host = "localhost";
$usuario = "root";
$password = "";         
$base_datos = "flyingblues";

// Conectar
$conexion = new mysqli($host, $usuario, $password, $base_datos);

// Verificar conexión
if ($conexion->connect_error) {
    die(json_encode(["success" => false, "message" => "Error de conexión: " . $conexion->connect_error]));
}

// Recibir datos del formulario
$nombre = trim($_POST['nombre'] ?? '');
$email = trim($_POST['email'] ?? '');
$tipo = trim($_POST['tipo'] ?? '');
$mensaje = trim($_POST['mensaje'] ?? '');

// Validación
if (empty($nombre) || empty($email) || empty($tipo) || empty($mensaje)) {
    echo json_encode(["success" => false, "message" => "Todos los campos son obligatorios"]);
    exit;
}

// Insertar de forma segura (prepared statement)
$sql = "INSERT INTO contactos (nombre, email, tipo_consulta, mensaje) VALUES (?, ?, ?, ?)";
$stmt = $conexion->prepare($sql);

if (!$stmt) {
    echo json_encode(["success" => false, "message" => "Error en la consulta"]);
    exit;
}

$stmt->bind_param("ssss", $nombre, $email, $tipo, $mensaje);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Mensaje enviado correctamente"]);
} else {
    echo json_encode(["success" => false, "message" => "Error al guardar el mensaje"]);
}

$stmt->close();
$conexion->close();
?>