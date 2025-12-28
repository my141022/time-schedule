<?php
require 'vendor/autoload.php';

use Square\SquareClient;
use Ramsey\Uuid\Uuid;

function generateIdempotencyKey() {
    return Uuid::uuid4()->toString();
}
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $amount = $_POST['amount'];
    $uid = $_POST['uid'];
    $product_type = $_POST['product_type'];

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
$metadata = ['coin' => 'true'];
$base_price_money = new \Square\Models\Money();
$base_price_money->setAmount($amount*1.04);
$base_price_money->setCurrency('JPY');

$order_line_item = new \Square\Models\OrderLineItem('1');
// $order_line_item->setUid($uid);
$order_line_item->setName($amount . 'coin');
$order_line_item->setMetadata($metadata);
$order_line_item->setBasePriceMoney($base_price_money);

$line_items = [$order_line_item];
$order = new \Square\Models\Order('L3RZHZ7N0CXBC');
// $order = new \Square\Models\Order('LWEA62NZ2M2KF');

$order->setCustomerId($uid);
$order->setLineItems($line_items);

$idempotencyKey = generateIdempotencyKey();

$body = new \Square\Models\CreatePaymentLinkRequest();
$body->setIdempotencyKey($idempotencyKey);
$body->setOrder($order);

$api_response = $client->getCheckoutApi()->createPaymentLink($body);

if ($api_response->isSuccess()) {
    $result = $api_response->getResult();
    $payment_link_url = $result->getPaymentLink()->getUrl();
    header("Location: $payment_link_url");
    exit;
} else {
    $errors = $api_response->getErrors();
    echo json_encode($errors);
}
}

?>