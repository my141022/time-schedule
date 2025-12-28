<?php
require 'vendor/autoload.php';

use Square\SquareClient;
use Ramsey\Uuid\Uuid;

function generateIdempotencyKey() {
    return Uuid::uuid4()->toString();
}

// if ($_SERVER["REQUEST_METHOD"] == "POST") {
//     $amount = $_POST['amount'];
//     $uid = $_POST['uid'];
//     $product_type = $_POST['product_type'];

// echo ''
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
// $metadata = ['uid' => 'uid1'];
$recurring_price_money = new \Square\Models\Money();
$recurring_price_money->setAmount(100);
$recurring_price_money->setCurrency('JPY');

$subscription_phase = new \Square\Models\SubscriptionPhase();
$subscription_phase->setCadence('MONTHLY');
$subscription_phase->setRecurringPriceMoney($recurring_price_money);

$phases = [$subscription_phase];
$subscription_plan_data = new \Square\Models\CatalogSubscriptionPlan('One-phase subscription plan for testing checkout  link.');
$subscription_plan_data->setPhases($phases);

$object = new \Square\Models\CatalogObject('#plan1');
$object->setType('SUBSCRIPTION_PLAN');
$object->setSubscriptionPlanData($subscription_plan_data);

$body = new \Square\Models\UpsertCatalogObjectRequest('ced406fe-b94b-4e4b-9769-b8031f8ebc93', $object);
$api_response = $client->getCatalogApi()->upsertCatalogObject($body);
if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
} else {
    $errors = $api_response->getErrors();
}
// $response = new \Square\Models\UpsertCatalogObjectResponse($result);
    $idMappings = $result->getIdMappings();
    // echo '<pre>';
    // print_r($idMappings[0]->getObjectId());
    // echo '</pre>';
    $squareObjectId = $idMappings[0]->getObjectId();
    echo $squareObjectId; 
    
    $price_money = new \Square\Models\Money();
    $price_money->setAmount(100);
    $price_money->setCurrency('JPY');
    
    $pricing = new \Square\Models\SubscriptionPricing();
    $pricing->setType('STATIC');
    $pricing->setPriceMoney($price_money);
    
    $subscription_phase = new \Square\Models\SubscriptionPhase();
    $subscription_phase->setCadence('MONTHLY');
    $subscription_phase->setPricing($pricing);
    
    $phases = [$subscription_phase];
    $subscription_plan_variation_data = new \Square\Models\CatalogSubscriptionPlanVariation('names', $phases);
    $subscription_plan_variation_data->setSubscriptionPlanId($squareObjectId);
    
    $object = new \Square\Models\CatalogObject('#plan2');
    $object->setType('SUBSCRIPTION_PLAN_VARIATION');
    $object->setSubscriptionPlanVariationData($subscription_plan_variation_data);
    
    $body = new \Square\Models\UpsertCatalogObjectRequest('6ae2b3fd-e62e-4f74-99b7-53db75469398', $object);
    
    $api_response = $client->getCatalogApi()->upsertCatalogObject($body);
    
    if ($api_response->isSuccess()) {
        $result = $api_response->getResult();
        echo '<pre>';
        print_r($result);
        echo '</pre>';
    } else {
        $errors = $api_response->getErrors();
    }

//     $price_money = new \Square\Models\Money();
//     $price_money->setAmount(500);
//     $price_money->setCurrency('JPY');
    
//     $pricing = new \Square\Models\SubscriptionPricing();
//     $pricing->setType('STATIC');
//     $pricing->setPriceMoney($price_money);
    
//     $subscription_phase = new \Square\Models\SubscriptionPhase('MONTHLY');
//     $subscription_phase->setCadence('MONTHLY');
//     $subscription_phase->setPricing($pricing);
    
//     $phases = [$subscription_phase];
//     $subscription_plan_variation_data = new \Square\Models\CatalogSubscriptionPlanVariation('lll', $phases);
//     $subscription_plan_variation_data->setSubscriptionPlanId($squareObjectId);
    
//     $object = new \Square\Models\CatalogObject('Abonnement','#4');
//     $object->setType('SUBSCRIPTION_PLAN_VARIATION');
//     $object->setSubscriptionPlanVariationData($subscription_plan_variation_data);
//     $idempotencyKey2 = generateIdempotencyKey();
//     $body = new \Square\Models\UpsertCatalogObjectRequest($idempotencyKey2, $object);
    
//     $api_response = $client->getCatalogApi()->upsertCatalogObject($body);
    
//     if ($api_response->isSuccess()) {
//         $result = $api_response->getResult();
//         // echo '<pre>';
//         // print_r($result);
//         // echo '</pre>';
//     } else {
//         $errors = $api_response->getErrors();
//         echo '<pre>';
//         print_r($errors);
//         echo '</pre>';
//     }

// // UpsertCatalogObjectResponseオブジェクトからcatalogObjectプロパティを取得
// $catalogObject = $result->getCatalogObject();
// $subscriptionPlanVariationData = $catalogObject->getSubscriptionPlanVariationData();
// $subscriptionPlanId = $subscriptionPlanVariationData->getSubscriptionPlanId();
// echo $subscriptionPlanId;










$price_money = new \Square\Models\Money();
$price_money->setAmount(1500);
$price_money->setCurrency('JPY');
$quick_pay = new \Square\Models\QuickPay(
    'Gym membership fees',
    $price_money,
    'L3RZHZ7N0CXBC'
);


$checkout_options = new \Square\Models\CheckoutOptions();
$checkout_options->setSubscriptionPlanId($squareObjectId);

$body = new \Square\Models\CreatePaymentLinkRequest();
$idempotencyKey2 = generateIdempotencyKey();
$body->setIdempotencyKey($idempotencyKey2);
$body->setQuickPay($quick_pay);
$body->setCheckoutOptions($checkout_options);

$api_response = $client->getCheckoutApi()->createPaymentLink($body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    echo '<pre>';
    print_r($result);
    echo '</pre>';
} else {
    $errors = $api_response->getErrors();
    echo '<pre>';
    print_r($errors);
    echo '</pre>';
}

// }

?>