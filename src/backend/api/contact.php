<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include("../config/db.php");

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'];
$email = $data['email'];
$phone = $data['phone'];
$service = $data['service'];
$message = $data['message'];

$sql = "INSERT INTO contacts (name, email, phone, service, message)
        VALUES ('$name', '$email', '$phone', '$service', '$message')";

if (mysqli_query($conn, $sql)) {
    echo json_encode(["success" => true, "message" => "Message sent successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Error"]);
}
?>
