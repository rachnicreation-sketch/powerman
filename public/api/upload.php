<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit;
}

$target_dir = "../uploads/";
if (!file_exists($target_dir)) {
    mkdir($target_dir, 0777, true);
}

if (isset($_FILES["file"])) {
    $file = $_FILES["file"];
    $filename = time() . "_" . basename($file["name"]);
    $target_file = $target_dir . $filename;
    $uploadOk = 1;
    $fileType = strtolower(pathinfo($target_file, PATHINFO_EXTENSION));

    // Check file size (e.g., 10MB limit)
    if ($file["size"] > 10000000) {
        echo json_encode(["error" => "Le fichier est trop volumineux (max 10MB)."]);
        exit;
    }

    // Allow certain file formats
    $allowed_types = ["jpg", "jpeg", "png", "gif", "pdf", "mp4", "webm", "svg"];
    if (!in_array($fileType, $allowed_types)) {
        echo json_encode(["error" => "Format non supporté : " . $fileType]);
        exit;
    }

    if (move_uploaded_file($file["tmp_name"], $target_file)) {
        // Return the relative path for the frontend
        // Assuming the app is at /powerman/, the file is at /powerman/uploads/filename
        echo json_encode(["url" => "/powerman/uploads/" . $filename]);
    } else {
        echo json_encode(["error" => "Une erreur est survenue lors de l'upload."]);
    }
} else {
    echo json_encode(["error" => "Aucun fichier reçu."]);
}
?>
