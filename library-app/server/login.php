<?php
header("Content-Type: application/json");

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

$username = $data["username"];
$password = $data["password"];

// SIMPLE HARDCODED LOGIN
if ($username === "admin" && $password === "1234") {
    echo json_encode([
        "status" => "success",
        "message" => "Login successful!"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => "Invalid username or password."
    ]);
}
?>
