<?php
$host = "localhost";
$user = "root";        // change if needed
$password = "";        // change if needed
$dbname = "go_higher";

$conn = mysqli_connect($host, $user, $password, $dbname);

if (!$conn) {
    echo json_encode(["error" => "Database connection failed"]);
    exit;
}
?>
