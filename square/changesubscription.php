<?php
require 'vendor/autoload.php'; 

use Square\SquareClient;
use Square\Models\Card;
use Square\Models\CreateCardRequest;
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
$money = isset($data['money']) ? $data['money'] : '';
$memberuid = isset($data['memberuid']) ? $data['memberuid'] : '';
$lebel = isset($data['lebel']) ? $data['lebel'] : '';

if (empty($subscriptionid) || empty($money) || empty($memberuid) || empty($lebel)){
    die('必須フィールドが空です');
}

$price_override_money = new \Square\Models\Money();
$price_override_money->setAmount(200);
$price_override_money->setCurrency('JPY');

$source = new \Square\Models\SubscriptionSource();
$source->setName($memberuid . ',' . '1');

$subscription = new \Square\Models\Subscription();
$subscription->setPriceOverrideMoney($price_override_money);
$subscription->setSource($source);

$body = new \Square\Models\UpdateSubscriptionRequest();
$body->setSubscription($subscription);

$api_response = $client->getSubscriptionsApi()->updateSubscription($subscriptionid, $body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
} else {
    $errors = $api_response->getErrors();
}
?>