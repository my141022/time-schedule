<?php
require 'vendor/autoload.php'; 

use Square\SquareClient;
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
$customerid = isset($data['customerid']) ? $data['customerid'] : '';
$card_id = isset($data['card_id']) ? $data['card_id'] : '';
$subsc_vari_id = isset($data['subsc_vari_id']) ? $data['subsc_vari_id'] : '';
$memberuid = isset($data['memberuid']) ? $data['memberuid'] : '';
$lebel = isset($data['lebel']) ? $data['lebel'] : '';
// $customerid  = 'YJQK7PTZRX5XWNFP7X4JTTRED0';
// $card_id = "ccof:CA4SEKDZUzCYlAVN6DsJR_moJfcoAQ";
// $subsc_vari_id = "KP76PXFTZWI2NIZEXBV747I4";
// $memberuid = "zPiOKZB7BPMs1pPEz2KlWVtQ6ap2";
// $lebel = "1";



if (empty($customerid) || empty($card_id) || empty($subsc_vari_id) || empty($memberuid)){
    die('必須フィールドが空です');
}
$source = new \Square\Models\SubscriptionSource();
$source->setName($memberuid . ',' . $lebel);

// $body = new \Square\Models\CreateSubscriptionRequest('L3RZHZ7N0CXBC', $customerid);
$body = new \Square\Models\CreateSubscriptionRequest('LWEA62NZ2M2KF', $customerid);

$key = generateUUIDv4();
$body->setIdempotencyKey($key);
$body->setPlanVariationId($subsc_vari_id);
$body->setCardId($card_id);
$body->setSource($source);
$body->setTimezone('Asia/Tokyo');

$api_response = $client->getSubscriptionsApi()->createSubscription($body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    echo json_encode($result);
} else {
    $errors = $api_response->getErrors();
}


?>