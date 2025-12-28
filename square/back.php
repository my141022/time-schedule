<?php
// JSON形式でデータを受け取る
$data = json_decode(file_get_contents('php://input'), true);
$nonce = $data['nonce'] ?? null;  // nonceの安全な取り出し

if (!$nonce) {
    http_response_code(400);
    echo 'エラー: トークンがありません。';
    error_log('Error: No token provided');
    exit;
}
require_once(__DIR__.'/../../../../wp-load.php');//ここはファイルの場所によってパスを変更してください
require __DIR__.'../../vendor/autoload.php';//ここはファイルの場所によってパスを変更してください

// $client = new \Square\SquareClient([
//     'accessToken' => 'EAAAlwi5oUh6xJE0jwMRdg3ExeC4t4Ea4Q8XG-M6QqX9axUQFDHzI_CnEtuJUUzq',
//     'environment' => \Square\Environment::SANDBOX
// ]);
$client = new SquareClient([
    'accessToken' => 'EAAAlxX0quVOfVV5IIzlkMWfZPkd2uXRVWGv0C1QsqVesIEpAzYpj_dw5LiYPIg6', // アクセストークンを指定
    'environment' => 'production',
    'additionalHeaders' => $headers
]);
$paymentsApi = $client->getPaymentsApi();
$reference_id = is_user_logged_in() ? wp_get_current_user()->ID : "Guest-" . uniqid();

$amountMoney = new \Square\Models\Money();
$amountMoney->setAmount(3000); // 金額の設定
$amountMoney->setCurrency("JPY"); // 通貨の設定

$idempotency_key = uniqid('idemp_');

// コンストラクタに必要な引数を渡す
$createPaymentRequest = new \Square\Models\CreatePaymentRequest($nonce, $idempotency_key);
$createPaymentRequest->setAmountMoney($amountMoney); // amount_moneyのセット
$createPaymentRequest->setReferenceId($reference_id); // reference_idのセット

$apiResponse = $paymentsApi->createPayment($createPaymentRequest);

if ($apiResponse->isSuccess()) {
    $payment = $apiResponse->getResult()->getPayment();
    echo '支払い成功！ Transaction ID: ' . $payment->getId();
} else {
    $errors = $apiResponse->getErrors();
    http_response_code(400);
    echo '支払いエラー: ';
    foreach ($errors as $error) {
        echo '<p>Error: ' . htmlspecialchars($error->getDetail()) . '</p>';
        error_log('Payment error: ' . $error->getDetail());
    }
}

?>