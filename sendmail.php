<?php
// Contact-form endpoint for STEMbyAbe. Accepts POST with name, email, comment.
// Returns JSON { status: "success"|"error", message: string }.

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Invalid request."]);
    exit;
}

$name    = isset($_POST["name"])    ? trim(strip_tags($_POST["name"]))    : '';
$email   = isset($_POST["email"])   ? trim(strip_tags($_POST["email"]))   : '';
$comment = isset($_POST["comment"]) ? trim(strip_tags($_POST["comment"])) : '';

if ($name === '' || $email === '' || $comment === '') {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Please fill in every field."]);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "That email address doesn't look right."]);
    exit;
}
if (preg_match('/[\r\n]/', $email) || preg_match('/[\r\n]/', $name)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid characters in your submission."]);
    exit;
}

$to = "aelobsenz@gmail.com";
$subject = "New Contact Form Submission — STEMbyAbe";
$email_content  = "Name: $name\n";
$email_content .= "Email: $email\n\n";
$email_content .= "Comment:\n$comment\n";

$headers  = "From: noreply@stembyabe.com\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

if (@mail($to, $subject, $email_content, $headers)) {
    echo json_encode(["status" => "success", "message" => "Thank you for your message!"]);
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Failed to send. Please email me directly at aelobsenz@gmail.com."]);
}
