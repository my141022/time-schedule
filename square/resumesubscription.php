<?php
require 'vendor/autoload.php'; 

use Square\SquareClient;
// use Ramsey\Uuid\Uuid;

// function generateIdempotencyKey() {
//     return Uuid::uuid4()->toString();
// }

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
$subscription = new \Square\Models\Subscription();
$subscription->setCanceledDate('');

$body = new \Square\Models\UpdateSubscriptionRequest();
$body->setSubscription($subscription);

$api_response = $client->getSubscriptionsApi()->updateSubscription($subscriptionid, $body);
// echo print_r($api_response);
// サブスクリプションがキャンセルされた日付を取得する
$api_response_canceled = $client->getSubscriptionsApi()->retrieveSubscription($subscriptionid);
// print_r($api_response_canceled);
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
