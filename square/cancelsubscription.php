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
//     'accessToken' => 'EAAAlwi5oUh6xJE0jwMRdg3ExeC4t4Ea4Q8XG-M6QqX9axUQFDHzI_CnEtuJUUzq',
//     'environment' => 'sandbox',
//     'additionalHeaders' => $headers
// ]);
$client = new SquareClient([
    'accessToken' => 'EAAAlxX0quVOfVV5IIzlkMWfZPkd2uXRVWGv0C1QsqVesIEpAzYpj_dw5LiYPIg6', // アクセストークンを指定
    'environment' => 'production',
    'additionalHeaders' => $headers
]);
$data = json_decode(file_get_contents('php://input'), true);
$subscriptionid = isset($data['subscriptionid']) ? $data['subscriptionid'] : '';

if (empty($subscriptionid)){
    die('必須フィールドが空です');
}
// $subscriptionid = 'a33c7b46-4a69-48b7-9f2b-937a68963239';

$api_response = $client->getSubscriptionsApi()->cancelSubscription($subscriptionid);

$api_response_canceled = $client->getSubscriptionsApi()->retrieveSubscription($subscriptionid);
if ($api_response_canceled->isSuccess()) {
    $subscriptionInfo = $api_response_canceled->getResult()->getSubscription();
    $canceledDateObject = $subscriptionInfo->getCanceledDate();

    if ($canceledDateObject) {
        $response = ['canceled_date' => $canceledDateObject];
        echo json_encode($response);
    } else {
        $response = ['message' => 'サブスクリプションはまだキャンセルされていません。'];
        echo json_encode($response);
    }      
} else {
    $errors = $api_response_canceled->getErrors();
}


?>