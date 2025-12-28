<?php
require 'vendor/autoload.php'; // Square PHP SDKの読み込み

use Square\SquareClient;
// use Square\Models\CreateCustomerRequest;
use Ramsey\Uuid\Uuid;
function generateIdempotencyKey() {
    return Uuid::uuid4()->toString();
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
$customerid = isset($data['customerid']) ? $data['customerid'] : '';


$api_response = $client->getCustomersApi()->retrieveCustomer($customerid);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    echo json_encode($result);
} else {
    $errors = $api_response->getErrors();
    echo json_encode(['success' => false, 'errors' => $errors]);
}
?>
