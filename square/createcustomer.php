<?php
require 'vendor/autoload.php'; 

use Square\SquareClient;
use Square\Models\CreateCustomerRequest;
use Ramsey\Uuid\Uuid;
function generateIdempotencyKey() {
    return Uuid::uuid4()->toString();
}
function generateUUIDv4() {
    $data = random_bytes(16);

    // バージョンを設定 (4はUUIDv4を表す)
    $data[6] = chr(ord($data[6]) & 0x0f | 0x40);

    // RFC 4122 バリアントを設定
    $data[8] = chr(ord($data[8]) & 0x3f | 0x80);

    return vsprintf('%s%s-%s-%s-%s-%s%s%s', str_split(bin2hex($data), 4));
}
$headers = [
    'Accept-Language' => 'ja'
];
// $client = new SquareClient([
//     'accessToken' => 'EAAAlwi5oUh6xJE0jwMRdg3ExeC4t4Ea4Q8XG-M6QqX9axUQFDHzI_CnEtuJUUzq', // アクセストークンを指定
//     'environment' => 'sandbox',
//     'additionalHeaders' => $headers
// ]);
$client = new SquareClient([
    'accessToken' => 'EAAAlxX0quVOfVV5IIzlkMWfZPkd2uXRVWGv0C1QsqVesIEpAzYpj_dw5LiYPIg6', // アクセストークンを指定
    'environment' => 'production',
    'additionalHeaders' => $headers
]);
$data = json_decode(file_get_contents('php://input'), true);
$givenName = isset($data['givenName']) ? $data['givenName'] : '';
$familyName = isset($data['familyName']) ? $data['familyName'] : '';
$emailAddress = isset($data['emailAddress']) ? $data['emailAddress'] : '';
$uid = isset($data['uid']) ? $data['uid'] : '';
$phoneNumber = isset($data['phoneNumber']) ? $data['phoneNumber'] : '';
$phoneNumberNumeric = preg_replace('/[^0-9]/', '', $phoneNumber);

if (empty($givenName) || empty($familyName) || empty($emailAddress) || empty($phoneNumber) || empty($uid)) {
    die('必須フィールドが空です');
}
if (!filter_var($emailAddress, FILTER_VALIDATE_EMAIL)) {
    die('無効なメールアドレスです');
}

if (empty($phoneNumberNumeric) || strlen($phoneNumberNumeric) < 9 || strlen($phoneNumberNumeric) > 13) {
    die('無効な電話番号です');
}
$body = new \Square\Models\CreateCustomerRequest();
$body->setIdempotencyKey(generateUUIDv4()); // ユニークなIDを設定
$body->setGivenName($givenName);
$body->setFamilyName($familyName);
$body->setEmailAddress($emailAddress);
$body->setPhoneNumber($phoneNumberNumeric);
$body->setNote($uid);

$api_response = $client->getCustomersApi()->createCustomer($body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    $customerId = $result->getCustomer()->getId();
    $customerIdString = (string) $customerId;
    echo json_encode(['success' => true, 'id' => $customerIdString]);

} else {
    $errors = $api_response->getErrors();
    echo json_encode(['success' => false, 'errors' => $errors]);

}
?>
