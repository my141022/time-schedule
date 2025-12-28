<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);

// No need these 3 lines for Laravel
require_once './vendor/firebase/php-jwt/src/JWT.php';
require_once './vendor/firebase/php-jwt/src/JWK.php';
require_once './vendor/firebase/php-jwt/src/Key.php';
require __DIR__.'/vendor/autoload.php';

use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Google\Cloud\Core\Timestamp;

// Download the certificate -> https://www.apple.com/certificateauthority/AppleRootCA-G3.cer
// Convert it to .PEM file, run on macOS terminal ->  ```bash openssl x509 -in AppleRootCA-G3.cer -out apple_root.pem```


$serviceAccountKeyFile = '/serviceAccountKey.json';
$projectId =  "identity-community-10a4b";
$firestoreBaseUrl = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)";
$authToken = acquireAuthToken($serviceAccountKeyFile);


$pem = file_get_contents('apple_root.pem');
// $data = file_get_contents('notification.json');
$data = file_get_contents('php://input');
$json = json_decode($data);
$header_payload_secret = explode('.', $json->signedPayload);
// file_put_contents('filename.txt', $data);

//------------------------------------------
// Header
//------------------------------------------
$header = json_decode(base64_decode($header_payload_secret[0]));
$algorithm = $header->alg;
$x5c = $header->x5c; // array
$certificate = $x5c[0];
$intermediate_certificate = $x5c[1];
$root_certificate = $x5c[2];

$certificate =
      "-----BEGIN CERTIFICATE-----\n"
    . $certificate
    . "\n-----END CERTIFICATE-----";

$intermediate_certificate =
      "-----BEGIN CERTIFICATE-----\n"
    . $intermediate_certificate
    . "\n-----END CERTIFICATE-----";

$root_certificate =
      "-----BEGIN CERTIFICATE-----\n"
    . $root_certificate
    . "\n-----END CERTIFICATE-----";

//------------------------------------------
// Verify the notification request   
//------------------------------------------

if (openssl_x509_verify($intermediate_certificate, $root_certificate) != 1){ 
    $error_message = 'Intermediate and Root certificate do not match';
    exit;
}

// Verify again with Apple root certificate
if (openssl_x509_verify($root_certificate, $pem) == 1){
    $cert_object = openssl_x509_read($certificate);
    $pkey_object = openssl_pkey_get_public($cert_object);
    $pkey_array = openssl_pkey_get_details($pkey_object);
    $publicKey = $pkey_array['key'];

    //------------------------------------------
    // Payload
    //------------------------------------------
    $payload = json_decode(base64_decode($header_payload_secret[1]));
    $notificationType = $payload->notificationType;
    $subtype = $payload->subtype;
    $transactionInfo = $payload->data->signedTransactionInfo;
    $signedRenewalInfo = $payload->data->signedRenewalInfo;
    $transactionDecodedData = JWT::decode($transactionInfo, new Key($publicKey, $algorithm));
    $signedRenewalDecodedData = JWT::decode($signedRenewalInfo, new Key($publicKey, $algorithm));
    $transactionid = $transactionDecodedData->transactionId;
    $original_transactionid = $transactionDecodedData->originalTransactionId;
    $productId = $transactionDecodedData->productId;
    $lebel = getlebel($productId);
    $owneruid = $lastElement = substr($productId , strrpos($productId, '.') + 1);
    $memberuid = getMemberUid($firestoreBaseUrl, $authToken,$owneruid,$transactionid,$original_transactionid);
    $price = $transactionDecodedData->price;
    $currency = $transactionDecodedData->currency;

    
    if ($notificationType == "SUBSCRIBED") {
        subscription_normal($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData);
    }elseif($notificationType == "DID_RENEW"){
        subscription_update($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData);
    }elseif($notificationType == "EXPIRED"){
        if($subtype == "VOLUNTARY"){
            subscription_expired($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData);
        }
    }elseif($notificationType == "REFUND"){
        subscription_refund($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData);
    }elseif($notificationType == "DID_CHANGE_RENEWAL_PREF"){
        if ($subtype == "UPGRADE") {
            subscription_upgrade($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData);
        }
    }

    echo '<pre>';
    print_r($payload);
    print_r($transactionDecodedData);
    print_r($signedRenewalDecodedData);
    echo '</pre>';

} else {
    $error_message = 'Header is not valid';
    exit;
}
















function acquireAuthToken($serviceAccountKeyPath)
{
    $serviceAccountKey = json_decode(file_get_contents(__DIR__ . $serviceAccountKeyPath), true);
    $client = new Google_Client();
    $client->setAuthConfig($serviceAccountKey);
    $client->setScopes(['https://www.googleapis.com/auth/datastore']);
    $client->fetchAccessTokenWithAssertion();
    return $client->getAccessToken();
}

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

function updateDocument($firestoreBaseUrl, $authToken, $documentPath, $data){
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

function deleteDocument($firestoreBaseUrl, $authToken, $documentPath) {
    $url = "$firestoreBaseUrl/documents/$documentPath";
    $headers = [
        'Authorization: Bearer ' . $authToken['access_token'],
        'Content-Type: application/json'
    ];

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "DELETE");
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    // ステータスコードが成功を示すか確認
    if ($httpCode == 200) {
        return true;
    } else {
        // エラーハンドリング
        return false;
    }
}

function deletefield($firestoreBaseUrl, $authToken, $documentPath, $fieldname) {
    // Construct the full URL for the Firestore document
    $url = "$firestoreBaseUrl/documents/$documentPath?updateMask.fieldPaths=$fieldname";
    $headers = [
        'Authorization: Bearer ' . $authToken['access_token'],
        'Content-Type: application/json'
    ];

    $delete_field_request = [
        $fieldname => [
            "nullValue" => null
        ]
    ];

    
    $delete_field_json = json_encode(['fields' => $delete_field_request]);
    echo $delete_field_json;
    $delete_field_curl = curl_init();
    curl_setopt($delete_field_curl, CURLOPT_URL, $url);
    curl_setopt($delete_field_curl, CURLOPT_CUSTOMREQUEST, 'PATCH');
    curl_setopt($delete_field_curl, CURLOPT_POSTFIELDS, $delete_field_json);
    curl_setopt($delete_field_curl, CURLOPT_RETURNTRANSFER, true);
    $delete_field_response = curl_exec($delete_field_curl);
    curl_close($delete_field_curl);
    return $delete_field_response;
}


function subscription_normal($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
    $expiresDate = $transactionDecodedData->expiresDate/1000;
    $dateTime = new DateTime("@$expiresDate"); // UnixタイムスタンプをDateTimeオブジェクトに変換
    $dateTime->setTimezone(new DateTimeZone('Asia/Tokyo')); // タイムゾーンを設定
    $dateTime->modify('-9 hours');
    $date = $dateTime->format('Y-m-d\TH:i:s.u\Z'); 
    $price = $transactionDecodedData->price/1000;
    $profit_add = $price*0.72;
    
    $collectionPath = "users/$owneruid";
    $collectionPath1 = "users/$memberuid/owner/$owneruid";
    $collectionPath2 = "users/$owneruid/member/member";
    $collectionPath3 = "users/$memberuid/subscriptionhistory";
    $collectionPath4 = "users/$owneruid/profithistory";
    $collectionPath5 = "users/$owneruid/profit/profit";
    $collectionPath6 = "users/$memberuid/follow/follow";
    $collectionPath7 = "users/$owneruid/follower/follower";
  
    $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
    $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
  
    if (isset($documentData['fields']['profit'])){
      $profit_value = $documentData['fields']['profit']['integerValue'];
    }
  $firebaseDate = new DateTime();
  $jst_timezone = new DateTimeZone('Asia/Tokyo');
  $firebaseDate->setTimezone($jst_timezone);
  $firebaseDate->modify('-9 hours');
  if (documentExists($firestoreBaseUrl, $authToken, "users/$memberuid/owner",$owneruid)){
      if (isset($documentData2['fields']['restdate'])){
          if(isset($documentData2['fields']['firstdate'])){
              $first_date = $documentData2['fields']['firstdate']['timestampValue']; 
          } else {
              $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
          }
          $rest_date  = $documentData2['fields']['restdate']['integerValue'];
      } else {
        $original_date = $documentData2['fields']['date']['timestampValue'];
        $current_date = new DateTime();
        $current_date->modify('-9 hours');
        $timestamp = strtotime($original_date);
        echo $current_date->getTimestamp();
        $date_diff_seconds = $timestamp - $current_date->getTimestamp();
        $rest_date = $date_diff_seconds;
        if(isset($documentData2['fields']['firstdate'])){
            $first_date = $documentData2['fields']['firstdate']['timestampValue']; 
        } else {
            $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
        }
      }
  } else {
      $first_date = $firebaseDate->format('Y-m-d\TH:i:s.u\Z');
      $rest_date = 0;
  }
  
  $data = [
    "uid" => ["stringValue" => $owneruid],
    "firstdate" => ["timestampValue" => $first_date],
    "date" => ["timestampValue" => $date],
    "amount" => ["integerValue" => $price],
    "subscription" => ["booleanValue" => true],
    "subscriptionlebel" => ["stringValue" => $lebel],
    "restdate" => ["integerValue" => $rest_date],
  ];
  
  $data2 = [
    $memberuid => ["booleanValue" => true]
  ];
  
  $data3 = [
    "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
    "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
    "profit" => ["integerValue" => $profit_add],
    "memberuid" => ["stringValue" => $memberuid]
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
    "owneruid" => ["stringValue" => $owneruid]
  ];
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath2, $data2);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath6, $data5);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
  
}


function subscription_update($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
    $expiresDate = $transactionDecodedData->expiresDate/1000;
    $dateTime = new DateTime("@$expiresDate"); // UnixタイムスタンプをDateTimeオブジェクトに変換
    $dateTime->setTimezone(new DateTimeZone('Asia/Tokyo')); // タイムゾーンを設定
    $dateTime->modify('-9 hours');
    $date = $dateTime->format('Y-m-d\TH:i:s.u\Z'); 
    $price = $transactionDecodedData->price/1000;
    $profit_add = $price*0.72;
    
    $collectionPath = "users/$owneruid";
    $collectionPath1 = "users/$memberuid/owner/$owneruid";
    $collectionPath2 = "users/$owneruid/member/member";
    $collectionPath3 = "users/$memberuid/subscriptionhistory";
    $collectionPath4 = "users/$owneruid/profithistory";
    $collectionPath5 = "users/$owneruid/profit/profit";
    $collectionPath6 = "users/$memberuid/follow/follow";
    $collectionPath7 = "users/$owneruid/follower/follower";
  
    $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
    $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
    echo '<pre>';
    print_r($documentData2);
    echo '</pre>';
  
    if (isset($documentData['fields']['profit'])){
      $profit_value = $documentData['fields']['profit']['integerValue'];
    }
    $firebaseDate = new DateTime();
    $jst_timezone = new DateTimeZone('Asia/Tokyo');
    $firebaseDate->setTimezone($jst_timezone);
    $firebaseDate->modify('-9 hours');
    $first_date = $documentData2['fields']['firstdate']['timestampValue'];
    $rest_date  = $documentData2['fields']['restdate']['integerValue'];
  
  
  $data = [
    "uid" => ["stringValue" => $owneruid],
    "firstdate" => ["timestampValue" => $first_date],
    "date" => ["timestampValue" => $date],
    "amount" => ["integerValue" => $price],
    "subscription" => ["booleanValue" => true],
    "subscriptionlebel" => ["stringValue" => $lebel],
    "restdate" => ["integerValue" => $rest_date],
  ];
  
  $data3 = [
    "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
    "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
    "profit" => ["integerValue" => $profit_add],
    "memberuid" => ["stringValue" => $memberuid]
  ];
  
  $data4 = [
    "profit" => ["integerValue" => $profit_value + $profit_add]
  ];
  
  $data6 = [
    "content" => ["stringValue" => "サブスクリプション1ヶ月更新"],
    "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
    "amount" => ["integerValue" => $price],
    "owneruid" => ["stringValue" => $owneruid]
  ];
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
  
}

function subscription_refund($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
    
    $collectionPath = "users/$owneruid";
    $collectionPath1 = "users/$memberuid/owner/$owneruid";
    $collectionPath2 = "users/$owneruid/member/member";
    $collectionPath3 = "users/$memberuid/subscriptionhistory";
    $collectionPath4 = "users/$owneruid/profithistory";
    $collectionPath5 = "users/$owneruid/profit/profit";
    $collectionPath6 = "users/$memberuid/follow/follow";
    $collectionPath7 = "users/$owneruid/follower/follower";
  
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
    $profit_sub = $price*0.72;
    $current_date = new DateTime();
    $current_date->setTimezone($jst_timezone);
    $current_date->modify('-9 hours');

  
    $data = [
        "uid" => ["stringValue" => $owneruid],
        "date" => ["timestampValue" => $firebaseDate->format('Y-m-d\TH:i:s.u\Z')],
        // "amount" => ["integerValue" => $price],
        "subscription" => ["booleanValue" => false],
        // "subscriptionlebel" => ["stringValue" => $lebel],
        "restdate" => ["integerValue" => 0],
      ];
  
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
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath1, $data);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath3, $data6);
  createDocument($firestoreBaseUrl, $authToken, $collectionPath4, $data3);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath5, $data4);
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
  
}


function subscription_expired($firestoreBaseUrl, $authToken,$owneruid,$memberuid,$lebel,$transactionDecodedData){
  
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
    $profit_add = $price*0.72;

    $collectionPath = "users/$owneruid";
    $collectionPath1 = "users/$memberuid/owner/$owneruid";
    $collectionPath2 = "users/$owneruid/member/member";
    $collectionPath3 = "users/$memberuid/subscriptionhistory";
    $collectionPath4 = "users/$owneruid/profithistory";
    $collectionPath5 = "users/$owneruid/profit/profit";
    $collectionPath6 = "users/$memberuid/follow/follow";
    $collectionPath7 = "users/$owneruid/follower/follower";
  
    $documentData = getDocument($firestoreBaseUrl, $authToken, $collectionPath5);
    $documentData2 = getDocument($firestoreBaseUrl, $authToken, $collectionPath1);
  
    
    if (isset($documentData['fields']['profit'])){
      $profit_value = $documentData['fields']['profit']['integerValue'];
    }
    $price = $documentData2['fields']['amount']['integerValue'];
    $profit_sub = $price*0.72;
    $current_date = new DateTime();
    $current_date->modify('-9 hours');
    $price_new = $transactionDecodedData->price/1000;
    $profit_add = $price_new*0.72;
    $first_date = $documentData2['fields']['firstdate']['timestampValue'];
    $rest_date  = $documentData2['fields']['restdate']['integerValue'];

  
    $data = [
        "uid" => ["stringValue" => $owneruid],
        "firstdate" => ["timestampValue" => $first_date],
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
  updateDocument($firestoreBaseUrl, $authToken, $collectionPath7, $data2);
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