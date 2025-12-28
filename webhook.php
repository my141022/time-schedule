<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
require __DIR__.'/vendor/autoload.php';
require __DIR__ . '/square/vendor/autoload.php';
use Square\SquareClient;
use Google\Cloud\Core\Timestamp;
use Ramsey\Uuid\Uuid;

$allowed_ips = array("54.245.1.154", "34.202.99.168","54.212.177.79","107.20.218.8"); 
$client_ip = $_SERVER['REMOTE_ADDR'];
if (!in_array($client_ip, $allowed_ips)) {
    http_response_code(403);
    echo "Access Forbidden";
    exit;
}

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


function acquireAuthToken($serviceAccountKeyPath)
{
    $serviceAccountKey = json_decode(file_get_contents(__DIR__ . $serviceAccountKeyPath), true);
    $client0 = new Google_Client();
    $client0->setAuthConfig($serviceAccountKey);
    $client0->setScopes(['https://www.googleapis.com/auth/datastore']);
    $client0->fetchAccessTokenWithAssertion();
    return $client0->getAccessToken();
}

$serviceAccountKeyFile = '/serviceAccountKey.json';
$projectId =  "identity-community-10a4b";
$firestoreBaseUrl = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)";
$authToken = acquireAuthToken($serviceAccountKeyFile);

function getDocument($firestoreBaseUrl, $authToken, $documentPath) {
  $url = "$firestoreBaseUrl/documents/$documentPath";
  $headers = [
    'Authorization: Bearer ' . $authToken['access_token'],
    'Content-Type: application/json'
];
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  $response = curl_exec($ch);
  curl_close($ch);

  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}

function getOrderDetails($client, $orderId) {
  try {
      // 注文 API を使用して注文の詳細情報を取得
      $response = $client->getOrdersApi()->retrieveOrder($orderId);

      // 取得した注文の詳細情報を返す
      return $response->getResult();
  } catch (Exception $e) {
      // エラーが発生した場合はエラーメッセージを出力
      echo 'Error retrieving order details: ' . $e->getMessage();
      return null;
  }
}

/**
 * Firestoreのドキュメントを作成する関数
 */
function createDocument($firestoreBaseUrl, $authToken, $collectionPath, $data) {
  $url = "$firestoreBaseUrl/documents/$collectionPath";
  $headers = [
    'Authorization: Bearer ' . $authToken['access_token'],
    'Content-Type: application/json'
  ];
  $payload = json_encode(['fields' => $data]);
  
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  $response = curl_exec($ch);
  curl_close($ch);

  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}

function createDocumentWithId($firestoreBaseUrl, $authToken, $collectionPath, $documentId, $data) {
  // POSTリクエストを作成
  $url = "$firestoreBaseUrl/documents/$collectionPath?documentId=\"$documentId\"&\"key=AIzaSyCCRpgSJij41XBmDt_EeV5lOppXGJp2LjI\"
  ";
  $headers = [
      'Authorization: Bearer ' . $authToken['access_token'],
      'Content-Type: application/json'
  ];
  $payload = json_encode(['fields' => $data]);
  // echo $url;
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  $response = curl_exec($ch);
  curl_close($ch);

  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}

function createCollection($firestoreBaseUrl, $authToken, $collectionPath) {
  // POSTリクエストを作成
  $url = "$firestoreBaseUrl/documents/$collectionPath";
  $headers = [
      'Authorization: Bearer ' . $authToken['access_token'],
      'Content-Type: application/json'
  ];
  
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  $response = curl_exec($ch);
  curl_close($ch);

  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}

/**
 * Firestoreのドキュメントを更新する関数
 */
function updateDocument($firestoreBaseUrl, $authToken, $documentPath, $data) {
  // PATCHリクエストを作成
  $url = "$firestoreBaseUrl/documents/$documentPath";
  $headers = [
    'Authorization: Bearer ' . $authToken['access_token'],
    'Content-Type: application/json'
  ];
  $payload = json_encode(['fields' => $data]);
  
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
  curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  $response = curl_exec($ch);
  curl_close($ch);

  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}

function updateDocument2($firestoreBaseUrl, $authToken, $documentPath, $data) {
  // ドキュメントのURLを作成
  $url = "$firestoreBaseUrl/documents/$documentPath";
  
  // ヘッダーを設定
  $headers = [
    'Authorization: Bearer ' . $authToken['access_token'],
    'Content-Type: application/json'
  ];
  
  // updateMaskの設定
  $updateMask = implode(',', array_keys($data));
  
  // データをJSON形式にエンコード
  $payload = json_encode(['fields' => $data]);
  
  // URLにupdateMaskを追加
  $url .= "?updateMask.fieldPaths=" . str_replace(',', '&updateMask.fieldPaths=', $updateMask);
  
  // cURLリクエストを初期化
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
  curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
  
  // cURLリクエストを実行
  $response = curl_exec($ch);
  
  // cURLセッションを閉じる
  curl_close($ch);
  // echo '<pre>';
  // echo print_r($response);
  // echo '</pre>';
    
  // レスポンスを解析してデータを返す
  return json_decode($response, true);
}


function documentExists($firestoreBaseUrl, $authToken, $collectionPath, $documentId) {
  $url = "$firestoreBaseUrl/documents/$collectionPath/$documentId";
  $headers = [
    'Authorization: Bearer ' . $authToken['access_token'],
    'Content-Type: application/json'
  ];

  $ch = curl_init($url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);

  $response = curl_exec($ch);
  $httpStatus = curl_getinfo($ch, CURLINFO_HTTP_CODE);

  curl_close($ch);
  if ($httpStatus == 200) {
      return true;
  } else {
      return false;
  }
}

function arrayToKeyValueString($array, $indent = '') {
  $result = '';
  foreach ($array as $key => $value) {
      if (is_array($value)) {
          $result .= $indent . $key . " => [\n";
          $result .= arrayToKeyValueString($value, $indent . '    ');
          $result .= $indent . "],\n";
      } else {
          $result .= $indent . $key . " => " . var_export($value, true) . ",\n";
      }
  }
  return $result;
}



// $client = new SquareClient([
//   'accessToken' => 'EAAAlwi5oUh6xJE0jwMRdg3ExeC4t4Ea4Q8XG-M6QqX9axUQFDHzI_CnEtuJUUzq', // アクセストークンを指定
//   'environment' => 'sandbox'
// ]);
$headers = [
  'Accept-Language' => 'ja'
];
$client = new SquareClient([
  'accessToken' => 'EAAAlxX0quVOfVV5IIzlkMWfZPkd2uXRVWGv0C1QsqVesIEpAzYpj_dw5LiYPIg6', // アクセストークンを指定
  'environment' => 'production',
  'additionalHeaders' => $headers
]);

$webhook_data = file_get_contents('php://input');
$decoded_data = json_decode($webhook_data, true);
$type = $decoded_data["type"];
if($type === 'payment.updated'){
  if (isset($decoded_data['data']['object']['payment']['refund_ids']) && !empty($decoded_data['data']['object']['payment']['refund_ids'])) {
    http_response_code(200); 
    exit;
  }
  $payment_data = $decoded_data['data']['object']['payment'];
  $payment_id = $payment_data['id'];
  $amount_money = $payment_data['amount_money']['amount'];
  $currency = $payment_data['amount_money']['currency'];
  $created_at = $payment_data['created_at'];
  $update_at = $payment_data['updated_at'];
  $merchant_id = $decoded_data["merchant_id"];
  $event_id = $decoded_data["event_id"];
  $data_id = $decoded_data['data']['id'];
  $receipt_url = $decoded_data['data']['object']['payment']['receipt_url'];
  $status = $decoded_data['data']['object']['payment']['status'];
  $order_id = $decoded_data['data']['object']['payment']['order_id'];
  $orderDetailsResponse = getOrderDetails($client, $order_id);
  $orderDetails = $orderDetailsResponse->getOrder();
  $uid = $orderDetails->getCustomerId();
  $orderDetails = $orderDetailsResponse->getOrder();
  $lineItems = $orderDetails->getLineItems();
  $metadata = $lineItems[0]->getMetadata();
  $name = $lineItems[0]->getName();
  $parts = explode(" ", $name);
  $owneruid = $parts[0]; // "uDYzLjDqRHPZLnuXInQuuBAC87J2"
  $issubscription = $parts[1]; // "Subscription"
  // $price = $lineItems[0]->getBasePriceMoney()->getAmount();
  $name2 = $orderDetails->getSource()->getName();
  $parts = explode(",", $name2);
  $memberuid = $parts[0];
  $lebel = $parts[1];


  if (isset($metadata['coin'])) {
    if ($status === "COMPLETED") {
      $firebaseDate = new DateTime();
      $collectionPath = "users/$uid/square/$payment_id";
      $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath);
      if (documentExists($firestoreBaseUrl, $authToken, "users/$uid/square",$payment_id) && isset($documentData2['fields']['paymentid'])){
        if($documentData2['fields']['paymentid']['stringValue'] === $payment_id){   
          return;
        }
      }
      $data = [
        "payment_id" => ["stringValue" => $payment_id],
        "coin" => ["integerValue" => $amount_money/1.04],
        "amount_money" => ["integerValue" => $amount_money],
        "currency" => ["stringValue" => $currency],
        "created_at" => ["stringValue" => $created_at],
        "update_at" => ["stringValue" => $update_at],
        "merchant_id" => ["stringValue" => $merchant_id],
        "type" => ["stringValue" => $type],
        "event_id" => ["stringValue" => $event_id],
        "data_id" => ["stringValue" => $data_id],
        "receipt_url" => ["stringValue" => $receipt_url],
        "status" => ["stringValue" => $status],
        "order_id" => ["stringValue" => $order_id]
    ];
    updateDocument($firestoreBaseUrl, $authToken, $collectionPath, $data);
    $collectionPath2 = "users/$uid/coin/coin";
    $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath2);
    $coin_value = $documentData['fields']['coin']['doubleValue'];
    $new_coin = $coin_value + ($amount_money/1.04);
    $data2 = [
        "coin" => ["doubleValue" => $new_coin] 
    ];
    updateDocument($firestoreBaseUrl, $authToken, $collectionPath2, $data2);
    $collectionPath3 = "users/$uid/history";
    $data3 = [
      "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
      "coin" => ["integerValue" => $amount_money/1.04],
      "amount" => ["integerValue" => $amount_money],
      "content" => ["stringValue" => "コイン購入"]
    ];
    createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data3);
    
    
    }
  }elseif($issubscription === "サブスクリプション" || $issubscription === "Subscription"){   
    $amount_money = floor($amount_money / 1.04);
    $collectionPath1 = "users/$memberuid/owner/$owneruid";
    $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
    if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/owner",$owneruid) && isset($documentData2['fields']['paymentid'])){
      if($documentData2['fields']['paymentid']['stringValue'] === $payment_id){
        return;
      }
    }

    $collectionPath = "users/$memberuid/owner/$owneruid";
    $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath);
    $customer_id = $payment_data['customer_id'];
    if (isset($documentData['fields']['date']) && isset($documentData['fields']['subscriptionlebel']) && isset($documentData['fields']['subscription']) && isset($documentData['fields']['amount']) && isset($documentData['fields']['paymentid']) && isset($documentData['fields']['next'])){
      $timestampValue = $documentData['fields']['date']['timestampValue'];
      $nowlebel = $documentData['fields']['subscriptionlebel']['stringValue'];
      $lebel = $documentData['fields']['next']['stringValue'];
      $nowsubscription = $documentData['fields']['subscription']['booleanValue'];
      $paymentid = $documentData['fields']['paymentid']['stringValue'];
      $amount =  $documentData['fields']['amount']['integerValue'];
      $date = new DateTime($timestampValue);
      $now = time();
      $nowlebel = $documentData['fields']['subscriptionlebel']['stringValue'];
      if($date->getTimestamp() > $now && $nowsubscription && intval($nowlebel) < intval($lebel)){
        refund($firestoreBaseUrl,$authToken,$owneruid,$memberuid,$paymentid,$amount,$date,$now,$client);
      }

    }
    subscription_normal($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$amount_money,$payment_id);
  }


}elseif($type === 'subscription.created'){
  $data_id = $decoded_data['data']['id'];
  $subscriptionid = $decoded_data['data']['object']['subscription']['id'];
  $plan_variation_id = $decoded_data['data']['object']['subscription']['plan_variation_id'];
  $name = $decoded_data['data']['object']['subscription']['source']['name'];
  $parts = explode(",", $name);
  $memberuid = $parts[0];
  $api_response = $client->getCatalogApi()->retrieveCatalogObject($plan_variation_id);
  $result = $api_response->getResult();
  $owneruid = $result->getObject()->getSubscriptionPlanVariationData()->getName();
  
  $collectionPath1 = "users/$memberuid/owner/$owneruid";
  $collectionPath2 = "users/$memberuid/subscriptionhistory";
  $collectionPath3 = "users/$memberuid/savesubscription/savesubscription";

  $data = [
    "subscriptionid"  => ["stringValue" => $subscriptionid],
  ];
  $data2 = [
    "subscriptionid"  => ["stringValue" => $subscriptionid],
    "owneruid" => ["stringValue" => $owneruid]
  ];
  $data3 = [
    $subscriptionid  => ["booleanValue" => $true],
  ];
  updateDocument2($firestoreBaseUrl, $authToken, $collectionPath1, $data);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath2, $data2);
  updateDocument2($firestoreBaseUrl, $authToken, $collectionPath3, $data3);


}
// elseif($type === 'subscription.updated'){
//   $status = $decoded_data['data']['object']['subscription']['status'];
//   $data_id = $decoded_data['data']['id'];
//   $subscriptionid = $decoded_data['data']['object']['subscription']['id'];
//   $plan_variation_id = $decoded_data['data']['object']['subscription']['plan_variation_id'];
//   $name = $decoded_data['data']['object']['subscription']['source']['name'];
//   $parts = explode(",", $name);
//   $memberuid = $parts[0];
//   $lebel = $parts[1];
//   $api_response = $client->getCatalogApi()->retrieveCatalogObject($plan_variation_id);
//   $result = $api_response->getResult();
//   $owneruid = $result->getObject()->getSubscriptionPlanVariationData()->getName();
//   if($status === 'CANCELED'){
//     subscription_expired($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel);
//   }

// }



function subscription_normal($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$price,$payment_id){
  $expiresDate = new DateTime();
  $jst_timezone = new DateTimeZone('Asia/Tokyo');
  $expiresDate->setTimezone($jst_timezone);
  $expiresDate->modify('-9 hours');
  $expiresDate->modify('+1 month');
  $expiresDate->modify('+24 hours');
  $date = $expiresDate->format('Y-m-d\TH:i:s.u\Z'); 
  $profit_add = $price*0.90;
  
  $collectionPath = "users/$owneruid";
  $collectionPath1 = "users/$memberuid/owner/$owneruid";
  $collectionPath2 = "users/$owneruid/member/member";
  $collectionPath3 = "users/$memberuid/subscriptionhistory";
  $collectionPath4 = "users/$owneruid/profithistory";
  $collectionPath5 = "users/$owneruid/profit/profit";
  $collectionPath6 = "users/$memberuid/follow/follow";
  $collectionPath7 = "users/$owneruid/follower/follower";
  $collectionPath8 = "users/$memberuid/check/check";
  $collectionPath9 = "users/$owneruid/number/number";

  $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
  $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
  $documentData3 = getDocument($firestoreBaseUrl, $authToken, $collectionPath9);


  if (isset($documentData['fields']['profit'])){
    $profit_value = $documentData['fields']['profit']['integerValue'];
  }

  if (isset($documentData3['fields']['number'])){
    $ownernumber = $documentData3['fields']['number']['integerValue'];
  }else{
    $ownernumber = 1;
  }

  if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/owner",$owneruid) && isset($documentData2['fields']['paymentid'])){
    if($documentData2['fields']['paymentid']['stringValue'] === $payment_id){
      return;
    }
  }

  if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/owner",$owneruid) && isset($documentData2['fields']['next'])){
    $original_date = $documentData2['fields']['date']['timestampValue'];
    $current_date = new DateTime();
    $current_date->modify('-9 hours');
    $timestamp = strtotime($original_date);
    $date_diff_seconds = $timestamp - $current_date->getTimestamp();
    if($date_diff_seconds > 0){
      $lebel = $documentData2['fields']['next']['stringValue'];
    }
  }
  $firebaseDate = new DateTime();
  $firebaseDate->setTimezone($jst_timezone);
  $firebaseDate->modify('-9 hours');
  if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/owner",$owneruid) && isset($documentData2['fields']['date'])){
      if (isset($documentData2['fields']['restdate'])){
          if(isset($documentData2['fields']['firstdate'])){
              $first_date = $documentData2['fields']['firstdate']['timestampValue']; 
              $membernumber = $documentData2['fields']['membernumber']['integerValue']; 
          } else {
              $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
              $membernumber = $ownernumber;
              $ownernumber = $ownernumber + 1;
          }
          $rest_date  = $documentData2['fields']['restdate']['integerValue'];
      } else {
        $original_date = $documentData2['fields']['date']['timestampValue'];
        $current_date = new DateTime();
        $current_date->modify('-9 hours');
        $timestamp = strtotime($original_date);
        $date_diff_seconds = $timestamp - $current_date->getTimestamp();
        $rest_date = $date_diff_seconds;
        if(isset($documentData2['fields']['firstdate'])){
            $first_date = $documentData2['fields']['firstdate']['timestampValue']; 
            $membernumber = $documentData2['fields']['membernumber']['integerValue']; 
        } else {
            $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
            $membernumber = $ownernumber;
            $ownernumber = $ownernumber + 1;
        }
    }
  } else {
      $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
      $rest_date = 0;
      $membernumber = $ownernumber;
      $ownernumber = $ownernumber + 1;
  }

$data = [
  "uid" => ["stringValue" => $owneruid],
  "firstdate" => ["timestampValue" => $first_date],
  "date" => ["timestampValue" => $date],
  "membernumber" => ["integerValue" => $membernumber],
  "amount" => ["integerValue" => $price],
  "subscription" => ["booleanValue" => true],
  "subscriptionlebel" => ["stringValue" => $lebel],
  "restdate" => ["integerValue" => $rest_date],
  "type" => ["stringValue" => "square"],
  "paymentid"  => ["stringValue" => $payment_id],
  "next" => ["stringValue" => $lebel],
];

$data2 = [
  $memberuid => ["booleanValue" => true]
];

$data3 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
  "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
  "profit" => ["integerValue" => $profit_add],
  "memberuid" => ["stringValue" => $memberuid],
  "paymentid"  => ["stringValue" => $payment_id]
];

$data4 = [
  "profit" => ["integerValue" => $profit_value + $profit_add]
];

$data5 = [
  $owneruid => ["booleanValue" => true]
];

$data6 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
  "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
  "amount" => ["integerValue" => $price],
  "owneruid" => ["stringValue" => $owneruid],
  "paymentid" => ["stringValue" => $payment_id]
];

$data8 = [
  $owneruid => ["booleanValue" => false]
];

$data9 = [
  'number' => ["integerValue" => $ownernumber]
];

updateDocument2($firestoreBaseUrl, $authToken, $collectionPath1, $data);
createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
if (documentExists($firestoreBaseUrl, $authToken, "users/$owneruid/member","member")){
  updateDocument2($firestoreBaseUrl, $authToken, $collectionPath2, $data2);
}else{
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath2, $data2);
}
if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/follow","follow0")){
  updateDocument2($firestoreBaseUrl,$authToken,$collectionPath6,$data5);
}else{
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath6,$data5);
}

if (documentExists($firestoreBaseUrl, $authToken, "users/$owneruid/follower","follower")){
  updateDocument2($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
}else{
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
}

if (documentExists($firestoreBaseUrl, $authToken, "users/$owneruid/number","number")){
  updateDocument2($firestoreBaseUrl, $authToken, $collectionPath9, $data9);
}else{
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath9, $data9);
}

updateDocument($firestoreBaseUrl, $authToken, $collectionPath8, $data8);

}

function subscription_refund($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
  
  $collectionPath = "users/$owneruid";
  $collectionPath1 = "users/$memberuid/owner/$owneruid";
  $collectionPath2 = "users/$owneruid/member/member";
  $collectionPath3 = "users/$memberuid/subscriptionhistory";
  $collectionPath4 = "users/$owneruid/profithistory";
  $collectionPath5 = "users/$owneruid/profit/profit";

  $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
  $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);

  if (isset($documentData['fields']['profit'])){
    $profit_value = $documentData['fields']['profit']['integerValue'];
  }
  $firebaseDate = new DateTime();
  $jst_timezone = new DateTimeZone('Asia/Tokyo');
  $firebaseDate->setTimezone($jst_timezone);
  $firebaseDate->modify('-9 hours');
  $rest_date  = $documentData2['fields']['restdate']['integerValue'];
  if($rest_date > 0){
      $firebaseDate->add(new DateInterval('PT' . $rest_date . 'S'));
    }
  $price = $documentData2['fields']['amount']['integerValue'];
  $profit_sub = $price*0.90;
  $current_date = new DateTime();
  $current_date->setTimezone($jst_timezone);
  $current_date->modify('-9 hours');


  // $data = [
  //     "uid" => ["stringValue" => $owneruid],
  //     "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
  //     // "amount" => ["integerValue" => $price],
  //     "subscription" => ["booleanValue" => false],
  //     // "subscriptionlebel" => ["stringValue" => $lebel],
  //     "restdate" => ["integerValue" => 0],
  //   ];

$data3 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月返金"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "profit" => ["integerValue" => -$profit_sub],
  "memberuid" => ["stringValue" => $memberuid]
];

$data4 = [
  "profit" => ["integerValue" => $profit_value - $profit_sub]
];

$data6 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月返金"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "amount" => ["integerValue" => -$profit_sub],
  "owneruid" => ["stringValue" => $owneruid]
];
// updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data);
createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);

}


function subscription_expired($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel){

$collectionPath1 = "users/$memberuid/owner/$owneruid";
$documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
$firebaseDate = new DateTime();
$jst_timezone = new DateTimeZone('Asia/Tokyo');
$firebaseDate->setTimezone($jst_timezone);
$firebaseDate->modify('-9 hours');
$rest_date  = $documentData2['fields']['restdate']['integerValue'];
$price = $documentData2['fields']['amount']['integerValue'];
if($rest_date > 0){
  $firebaseDate->add(new DateInterval('PT' . $rest_date . 'S'));
}

$data = [
  "uid" => ["stringValue" => $owneruid],
  // "firstdate" => ["nullValue" => null],
  "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
  // "amount" => ["integerValue" => $price],
  "subscription" => ["booleanValue" => false],
  // "subscriptionlebel" => ["stringValue" => $lebel],
  "restdate" => ["integerValue" => 0],
];
//   echo '<pre>';
//   print_r(deleteField($firestoreBaseUrl, $authToken, $collectionPath1, "firstdate"));
//   echo '</pre>';
echo '<pre>';
print_r(updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data));
echo '</pre>';



}

function subscription_upgrade($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
  $expiresDate = $transactionDecodedData->expiresDate/1000;
  $dateTime = new DateTime("@$expiresDate"); // UnixタイムスタンプをDateTimeオブジェクトに変換
  $dateTime->setTimezone(new DateTimeZone('Asia/Tokyo')); // タイムゾーンを設定
  $dateTime->modify('-9 hours');
  $date = $dateTime->format('Y-m-d\TH:i:s.u\Z'); 
  $price = $transactionDecodedData->price/1000;
  $profit_add = $price*0.90;

  $collectionPath = "users/$owneruid";
  $collectionPath1 = "users/$memberuid/owner/$owneruid";
  $collectionPath2 = "users/$owneruid/member/member";
  $collectionPath3 = "users/$memberuid/subscriptionhistory";
  $collectionPath4 = "users/$owneruid/profithistory";
  $collectionPath5 = "users/$owneruid/profit/profit";

  $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
  $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);

  
  if (isset($documentData['fields']['profit'])){
    $profit_value = $documentData['fields']['profit']['integerValue'];
  }
  $price = $documentData2['fields']['amount']['integerValue'];
  $profit_sub = $price*0.90;
  $current_date = new DateTime();
  $current_date->modify('-9 hours');
  $price_new = $transactionDecodedData->price/1000;
  $profit_add = $price_new*0.90;
  $first_date = $documentData2['fields']['firstdate']['timestampValue'];
  $membernumber = $documentData2['fields']['membernumber']['integerValue']; 
  $rest_date  = $documentData2['fields']['restdate']['integerValue'];


  $data = [
      "uid" => ["stringValue" => $owneruid],
      "firstdate" => ["timestampValue" => $first_date],
      "membernumber" => ["integerValue" => $membernumber],
      "date" => ["timestampValue" => $date],
      "amount" => ["integerValue" => $price_new],
      "subscription" => ["booleanValue" => true],
      "subscriptionlebel" => ["stringValue" => $lebel],
      "restdate" => ["integerValue" => $rest_date],
    ];
    
    $data3 = [
      "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
      "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
      "profit" => ["integerValue" => $profit_add],
      "memberuid" => ["stringValue" => $memberuid]
    ];
    
    $data4 = [
      "profit" => ["integerValue" => $profit_value + $profit_add - $profit_sub]
    ];
    
    $data6 = [
      "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
      "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
      "amount" => ["integerValue" => $price_new],
      "owneruid" => ["stringValue" => $owneruid]
    ];



$data7 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月返金(アップグレードのため)"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "profit" => ["integerValue" => -$profit_sub],
  "memberuid" => ["stringValue" => $memberuid]
];

$data8 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月返金(アップグレードのため)"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "amount" => ["integerValue" => -$profit_sub],
  "owneruid" => ["stringValue" => $owneruid]
];

updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data);
createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data7);
createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data8);

}

function getMemberUid($firestoreBaseUrl, $authToken, $ownerUid, $transactionId, $originalTransactionId) {
  $collectionPath = "users/$ownerUid/transaction/$originalTransactionId";
  $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath);
  if (empty($documentData) || !isset($documentData['fields']['uid']['stringValue'])) {
      $collectionPath = "users/$ownerUid/transaction/$transactionId";
      $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath);
  }
  
  return isset($documentData['fields']['uid']['stringValue']) ? $documentData['fields']['uid']['stringValue'] : null;
}



function getlebel($productId){
  $elements = explode('.', $productId); // ドットで文字列を分割して配列に格納する
  $count = count($elements); // 配列の要素数を取得

  if ($count >= 2) {
      $secondLastElement = $elements[$count - 2]; // 最後から2番目の要素を取得
      return $secondLastElement; // Output: 1
  } else {
      echo "There are not enough elements.";
}

}

function refund($firestoreBaseUrl,$authToken,$owneruid,$memberuid,$paymentid,$amount,$date,$now,$client){
  $amount_money = new \Square\Models\Money();
  $month = 3600 * 24 * 31;
  $date->modify('-1day');
  $pastratio = ($date->getTimestamp() - $now)/$month;
  $amount_money->setAmount(floor($amount*$pastratio));
  $amount_money->setCurrency('JPY');

  $body = new \Square\Models\RefundPaymentRequest(generateUUIDv4(), $amount_money);
  $body->setPaymentId($paymentid);
  $body->setUnlinked(false);
  $body->setTeamMemberId('');

  $api_response = $client->getRefundsApi()->refundPayment($body);
  if ($api_response->isSuccess()) {
      $result = $api_response->getResult();
  } else {
      $errors = $api_response->getErrors();
      return;
  }
    
  $collectionPath = "users/$owneruid";
  $collectionPath1 = "users/$memberuid/owner/$owneruid";
  $collectionPath3 = "users/$memberuid/subscriptionhistory";
  $collectionPath4 = "users/$owneruid/profithistory";
  $collectionPath5 = "users/$owneruid/profit/profit";

  $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
  $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);

  if (isset($documentData['fields']['profit'])){
    $profit_value = $documentData['fields']['profit']['integerValue'];
  }
  $firebaseDate = new DateTime();
  $jst_timezone = new DateTimeZone('Asia/Tokyo');
  $firebaseDate->setTimezone($jst_timezone);
  $firebaseDate->modify('-9 hours');
  $rest_date  = $documentData2['fields']['restdate']['integerValue'];
  if($rest_date > 0){
    $firebaseDate->add(new DateInterval('PT' . $rest_date . 'S'));
  }
  $price = $amount;
  $profit_sub = $price*0.90*$pastratio;
  $current_date = new DateTime();
  $current_date->setTimezone($jst_timezone);
  $current_date->modify('-9 hours');

$data3 = [
  "content" => ["stringValue" => "サブスクリプション未使用分返金(アップグレード)"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "profit" => ["integerValue" => -$profit_sub],
  "memberuid" => ["stringValue" => $memberuid]
];

$data4 = [
  "profit" => ["integerValue" => $profit_value - $profit_sub]
];

$data6 = [
  "content" => ["stringValue" => "サブスクリプション1ヶ月返金"],
  "date" => ["timestampValue" => $current_date->format('Y-m-d\TH:i:s.u\Z')],
  "amount" => ["integerValue" => -floor($amount*$pastratio)],
  "owneruid" => ["stringValue" => $owneruid]
];

createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
}


http_response_code(200);
?>
