<?php
header("Content-Type: application/json");

$booksFile = "../data/books.json";

// GET BOOKS
if ($_SERVER["REQUEST_METHOD"] === "GET") {
    echo file_get_contents($booksFile);
    exit;
}

// ADD BOOK
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $raw = file_get_contents("php://input");
    $newBook = json_decode($raw, true);

    $books = json_decode(file_get_contents($booksFile), true);

    $books[] = $newBook;

    file_put_contents($booksFile, json_encode($books, JSON_PRETTY_PRINT));

    echo json_encode(["status" => "success"]);
    exit;
}

// DELETE BOOK
if ($_SERVER["REQUEST_METHOD"] === "DELETE") {
    $raw = file_get_contents("php://input");
    $payload = json_decode($raw, true);
    $index = $payload["index"];

    $books = json_decode(file_get_contents($booksFile), true);

    array_splice($books, $index, 1);

    file_put_contents($booksFile, json_encode($books, JSON_PRETTY_PRINT));

    echo json_encode(["status" => "deleted"]);
    exit;
}
?>
