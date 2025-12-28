<?php
// header('Access-Control-Allow-Origin: *');
// header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept');
// header("Content-type: application/json; charset=UTF-8");
require_once './vendor/autoload.php';
require_once './secrets.php';
// $request_raw_data = file_get_contents('php://input');
// $data = json_decode($request_raw_data);
// $response = $data;
// echo json_encode($response); 
if ($_SERVER["REQUEST_METHOD"] == "POST") {
  $product_id = $_POST['product_id'];
  $uid = $_POST['uid'];
  $product_type = $_POST['product_type'];
\Stripe\Stripe::setApiKey($stripeSecretKey);
header('Content-Type: application/json');

$YOUR_DOMAIN = 'http://localhost:4242';

$checkout_session = \Stripe\Checkout\Session::create([
  'line_items' => [[
    # Provide the exact Price ID (e.g. pr_1234) of the product you want to sell
    'price' => $product_id,
    'quantity' => 1,
  ]],
  'mode' => 'payment',
  'metadata' => [
    'uid' => $uid,
    'product_type' => $product_type
  ],
  'success_url' => $YOUR_DOMAIN . '/success.html',
  // 'cancel_url' => $YOUR_DOMAIN . '/cancel.html',
  'client_reference_id' => $uid,
  'automatic_tax' => [
    'enabled' => true,
  ],
]);
}
header("HTTP/1.1 303 See Other");
header("Location: " . $checkout_session->url);