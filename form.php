 <!DOCTYPE html>
 <html>
 <head>
   <link rel="stylesheet" type="text/css" href="css/form.css">
 </head>
 <body>
    <style>
        .txt2 {
          display: block;
          text-align: right;
          word-wrap: break-word;
        }
        hr {
          width: 80%;
          border: 0.3px solid #000; /* 線の色やスタイルを設定（適宜変更） */
        }
    	.container {
     　  position: relative;
          width: 100%;
  　　}
       .element {
         position: relative;
         top: 0;
	 right: 33%;
         width: 100px; /* 要素の幅（適宜変更） */
	 height: 100px;
       }
      </style>
 <?php 
   $error = []; // $error を初期化
   $nameerror = "";
   $phoneerror = "";
   $mailerror = "";
   $messageerror = "";
   $name = "";
   $mail = "";
   $phone = "";
   $message = "";

   if ($_SERVER["REQUEST_METHOD"] == "POST") {
       if(empty($_POST["name"])){
          $nameerror = "<div class='error'>氏名を入力してください</div>";
           $error["name"] = $nameerror; 
       }
       if( mb_strlen($_POST['name']) > 50 ){
        $nameerror = "<div class='error'>名前は50文字以内にしてください</div>";
        $error["name"] = $nameerror;
       }
       if (!is_numeric($_POST["phone"])) {
        $phoneerror = "<div class='error'>数値を入力してください</div>";
        $error["phone"] = $phoneerror;
        }
       if(empty($_POST["phone"])){
           $phoneerror = "<div class='error'>電話番号を入力してください</div>";
           $error["phone"] = $phoneerror;
       }

       if( mb_strlen($_POST['phone']) > 13 ){
        $phoneerror = "<div class='error'>電話番号は13桁以内にしてください</div>";
        $error["phone"] = $phoneerror;
       }

       if(empty($_POST["mail"])){
           $mailerror = "<div class='error'>メールアドレスを入力してください</div>";
           $error["mail"] = $mailerror;
       }
       if( mb_strlen($_POST['mail']) > 400 ){
        $mailerror = "<div class='error'>メールアドレスは400文字以内にしてください</div>";
        $error["mail"] = $mailerror;
       }
       if(empty($_POST["message"])){
          $messageerror = "<div class='error'>お問い合わせ内容を入力してください</div>";
           $error["message"] = $messageerror; 
       }
       if( mb_strlen($_POST['message']) > 2000 ){
        $messageerror = "<div class='error'>お問い合わせ内容は2000文字以内にしてください</div>";
        $error["message"] = $messageerror;
       }
       $name = $_POST["name"];
       $mail = $_POST["email"];
       $phone = $_POST["phone"];
       $message = $_POST["message"];
   }
   
   if ($_POST && empty($error)) { 
    ?>
           <div class="toi2">お問い合わせ</div>
           <div class="container">
               <img class="custom-image" src="check.png" alt="">
               <p>お問い合わせいただきありがとうございました。</p>
               <p>
                   お送りいただきました内容を確認の上、担当者より折り返しご連絡させていただきます。
               </p>
            </div>
   <?php } else { ?>

       <div class="Form">
           <div class="toi">お問い合わせ</div>
           <form action="./form.php" method="post">
            
           
               <div class="Form-Item">
               <?php if(!empty($error["name"])){echo $error["name"];} ?>
               <div class="flex">
                   <p class="Form-Item-Label"><span class="Form-Item-Label-Required">必須</span>氏名</p>
                   <input type="text" name="name" value="<?php echo $_POST['name'] ?>" class="Form-Item-Input" placeholder="例）山田太郎">
                   </div>
               </div>
               
               
               <div class="Form-Item">
               <?php if(!empty($error["phone"])){echo $error["phone"];} ?>
               <div class="flex">
                   <p class="Form-Item-Label"><span class="Form-Item-Label-Required">必須</span>電話番号</p>
                   <input type="text" name="phone" value="<?php echo $_POST['phone'] ?>" class="Form-Item-Input" placeholder="例）080123345678">
                   </div>
               </div>
               
               
               <div class="Form-Item">
               <?php if(!empty($error["mail"])){echo $error["mail"];} ?>
               <div class="flex">
                   <p class="Form-Item-Label"><span class="Form-Item-Label-Required">必須</span>メールアドレス</p>
                   <input type="email" name="mail" value="<?php echo $_POST['mail'] ?>" class="Form-Item-Input" placeholder="例）example@gmail.com">
                   </div>
               </div>
               
               
               <div class="Form-Item">
               <?php if(!empty($error["message"])){echo $error["message"];} ?>
               <div class="flex">
                   <p class="Form-Item-Label isMsg">
                       <span class="Form-Item-Label-Required">必須</span>お問い合わせ内容
                   </p>
                   <textarea class="Form-Item-Textarea" name="message"><?php echo $_POST['message'] ?></textarea>
                   </div>
               </div>
               
               <input type="submit" class="Form-Btn" value="送信する">
           </form>
       </div>
　　　<hr>
   <?php } ?>

    <div class="container">
        <div class="element">identitysmallcommunity@gmail.com</div>
    </div>

</body>
</html>



<?php
if ($_SERVER["REQUEST_METHOD"] == "POST" && empty($error)) {
    $name = $_POST["name"];
    $mail = $_POST["mail"];
    $phone = $_POST["phone"];
    $message = $_POST["message"];

    mb_language("Japanese"); 																						
    mb_internal_encoding("UTF-8");
    $to = 'info@identity.pecori.jp'; // ここにメールを受信するアドレスを指定
    $subject = "お問い合わせフォームからの新しいメッセージ";
    $message_body = "お名前: " . $name . "\n";
    $message_body .= "電話番号: " . $phone . "\n";
    $message_body .= "メールアドレス: " . $mail . "\n\n";
    $message_body .= "メッセージ:\n" . $message;
    $headers =  "From: " . $mail;
    $appParam = '-f' . $mail;
    // メールを送信
    mb_send_mail($to, $subject, $message_body, $headers, $appParam);
}
?>