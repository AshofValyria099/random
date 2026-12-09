<?php
/**
 * Ideentrix holiday site contact handler (Hostinger shared hosting, PHP).
 *
 * Every valid enquiry is
 *   1. saved as one JSON line in a file OUTSIDE the public web folder (so no enquiry is lost when mail fails), and
 *   2. emailed with PHP mail() to $recipient.
 * The visitor is thanked only if at least one of those worked; otherwise the form says it didn't send.
 *
 * Before launch: set $recipient and $from to real mailboxes on this domain (Hostinger usually requires the From
 * address to be a mailbox on the same domain). Read saved enquiries in hPanel File Manager, one level ABOVE
 * public_html, in the folder named by $storeDir.
 */
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$recipient = 'hello@ideentrix.com';
$from = 'hello@ideentrix.com';
// One level above this file's folder: on Hostinger that's your home folder, next to public_html, so it can't be
// opened from a browser. Created on first use.
$storeDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'ideentrix-enquiries';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

function field(string $key, int $max): string
{
    $value = isset($_POST[$key]) ? trim((string) $_POST[$key]) : '';
    $value = str_replace(["\r", "\n"], ' ', $value);
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $max);
    }
    return substr($value, 0, $max);
}

/** Message body keeps its line breaks (it is never used in a mail header). */
function body_field(string $key, int $max): string
{
    $value = isset($_POST[$key]) ? trim(str_replace("\r\n", "\n", (string) $_POST[$key])) : '';
    return function_exists('mb_substr') ? mb_substr($value, 0, $max) : substr($value, 0, $max);
}

/** Append one enquiry as a JSON line. Returns true when it is safely on disk. */
function store_enquiry(string $dir, array $entry): bool
{
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        return false;
    }
    $file = $dir . DIRECTORY_SEPARATOR . 'enquiries-' . gmdate('Y-m') . '.jsonl';
    $line = json_encode($entry, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) . "\n";
    return @file_put_contents($file, $line, FILE_APPEND | LOCK_EX) === strlen($line);
}

// Spam trap: bots fill the hidden field; answer as if it worked, store and send nothing.
$trap = field('company_website', 200);
if ($trap !== '') {
    echo json_encode(['ok' => true, 'mailed' => false]);
    exit;
}

$name = field('name', 120);
$email = field('email', 160);
$business = field('business', 160);
$topic = field('topic', 80);
$message = body_field('message', 2000);
$source = field('source', 40);

if ($name === '' || $message === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please check your name, email, and message.']);
    exit;
}

$stored = store_enquiry($storeDir, [
    'received_at' => gmdate('c'),
    'source' => $source,
    'name' => $name,
    'email' => $email,
    'business' => $business,
    'topic' => $topic,
    'message' => $message,
]);

$mailed = false;
if ($recipient !== '' && filter_var($recipient, FILTER_VALIDATE_EMAIL) !== false) {
    $subject = 'Ideentrix website inquiry';
    $body = "Source: {$source}\nName: {$name}\nEmail: {$email}\nBusiness: {$business}\nTopic: {$topic}\n\n{$message}\n";
    $headers = 'From: ' . $from . "\r\n" . 'Reply-To: ' . $email . "\r\n" . 'Content-Type: text/plain; charset=UTF-8';
    $mailed = @mail($recipient, $subject, $body, $headers);
}

if (!$stored && !$mailed) {
    // Neither worked: say so, so the visitor can email instead of waiting for a reply that will never come.
    error_log('[contact.php] enquiry neither stored nor mailed');
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => "That didn't send. Please try again, or email hello@ideentrix.com."]);
    exit;
}

echo json_encode([
    'ok' => true,
    'mailed' => (bool) $mailed,
    'stored' => $stored,
]);
