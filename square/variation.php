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
$money = isset($data['money']) ? $data['money'] : '';
$owneruid = isset($data['owneruid']) ? $data['owneruid'] : '';
// $money = 100;
// $owneruid = 'uDYzLjDqRHPZLnuXInQuuBAC87J2';
if (empty($money) || empty($owneruid)){
    die('必須フィールドが空です');
}

$price_money = new \Square\Models\Money();
$price_money->setAmount($money);
$price_money->setCurrency('JPY');

$pricing = new \Square\Models\SubscriptionPricing();
$pricing->setType('STATIC');
$pricing->setPriceMoney($price_money);

$subscription_phase = new \Square\Models\SubscriptionPhase('MONTHLY');
$subscription_phase->setCadence('MONTHLY');
// $subscription_phase = new \Square\Models\SubscriptionPhase('DAILY');
// $subscription_phase->setCadence('DAILY');
$subscription_phase->setUid($owneruid);
$subscription_phase->setPricing($pricing);

$phases = [$subscription_phase];
$subscription_plan_data = new \Square\Models\CatalogSubscriptionPlan($owneruid);
$subscription_plan_data->setPhases($phases);

$object = new \Square\Models\CatalogObject('Abonnement','#' . $owneruid);
$object->setType('SUBSCRIPTION_PLAN');
$object->setSubscriptionPlanData($subscription_plan_data);
$key = generateUUIDv4();
$body = new \Square\Models\UpsertCatalogObjectRequest($key, $object);

$api_response = $client->getCatalogApi()->upsertCatalogObject($body);
if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
} else {
    $errors = $api_response->getErrors();
}

$catalogObjectId = $result->getCatalogObject()->getId();

$price_money = new \Square\Models\Money();
$price_money->setAmount($money);
$price_money->setCurrency('JPY');

$pricing = new \Square\Models\SubscriptionPricing();
$pricing->setType('STATIC');
$pricing->setPriceMoney($price_money);

$subscription_phase = new \Square\Models\SubscriptionPhase('MONTHLY');
$subscription_phase->setCadence('MONTHLY');
// $subscription_phase = new \Square\Models\SubscriptionPhase('DAILY');
// $subscription_phase->setCadence('DAILY');
$subscription_phase->setUid($owneruid);
$subscription_phase->setPricing($pricing);

$phases = [$subscription_phase];
$subscription_plan_variation_data = new \Square\Models\CatalogSubscriptionPlanVariation($owneruid, $phases);
$subscription_plan_variation_data->setSubscriptionPlanId($catalogObjectId);

$object = new \Square\Models\CatalogObject('Abonnement','#' . $owneruid);
$object->setType('SUBSCRIPTION_PLAN_VARIATION');
$object->setSubscriptionPlanVariationData($subscription_plan_variation_data);

$key2 = generateUUIDv4();
$body = new \Square\Models\UpsertCatalogObjectRequest($key2, $object);

$api_response = $client->getCatalogApi()->upsertCatalogObject($body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    // echo $result->getCatalogObject()->getId();
    $responseData = [
        'variation_id' => $result->getCatalogObject()->getId()
    ];
    echo json_encode($responseData);
    
} else {
    $errors = $api_response->getErrors();
    print_r($errors);
}


?>