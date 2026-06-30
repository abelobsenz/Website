<?php
// Securely load API key
include("../openai_config.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $prompt = $_POST['prompt'];

    $data = [
        "model" => "gpt-3.5-turbo",
        "messages" => [["role" => "user", "content" => $prompt]]
    ];

    $ch = curl_init("https://api.openai.com/v1/chat/completions");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        "Content-Type: application/json",
        "Authorization: Bearer " . OPENAI_API_KEY
    ]);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));

    $response = curl_exec($ch);
    curl_close($ch);

    $result = json_decode($response, true);
    $message = $result["choices"][0]["message"]["content"] ?? "No 
response.";
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Ask the AI</title>
</head>
<body>
    <h1>Ask the AI</h1>
    <form method="post">
        <textarea name="prompt" rows="5" cols="50" placeholder="Ask 
something..."></textarea><br>
        <input type="submit" value="Submit">
    </form>

    <?php if (!empty($message)): ?>
        <h2>AI Response:</h2>
        <p><?= nl2br(htmlspecialchars($message)) ?></p>
    <?php endif; ?>
</body>
</html>

