import { app, db, auth } from "./utils.js";
export var amountdic = {
    '50yen': 52,
    '100yen': 104,
    '200yen': 208,
    '300yen': 312,
    '500yen': 520,
    '1000yen': 1040,
    '2000yen': 2080,
    '3000yen': 3120,
    '5000yen': 5200,
    '10000yen': 10400
  }

  export var amountandsrcarray = 
     [[50,'../img/butterfly.svg',"price_1Ou0FyKr0drYnVhZyRGCvx5S"],[100,'../img/bee.svg','price_1Ou0GjKr0drYnVhZDVrv8tAv'],[200,'../img/riss.svg','price_1Ou0IFKr0drYnVhZwcDn9klm'],[300,'../img/tartle.svg','price_1Ou0IoKr0drYnVhZ4XSWNk8o'],[500,'../img/bird.svg','price_1Ou0J2Kr0drYnVhZIIn3zJcl'],[1000,'../img/rabit.svg','price_1Ou0JDKr0drYnVhZY4o5ZLWN'],[2000,'../img/cats.svg','price_1Ou0JPKr0drYnVhZ8DIC3PeG'],[3000,'../img/horse.svg','price_1Ou0JcKr0drYnVhZIUqxMzCC'],[5000,'../img/shark.svg','price_1Ou0JvKr0drYnVhZk9EsSoss'],[10000,'../img/dinasor.svg','price_1Ou0KJKr0drYnVhZyKyw168Y']];



function initshopping(contentId,data){
        var contentToShow = document.getElementById(contentId);
        var productid = "";
        productid = data[2];

          var cell = document.createElement('cell');
          cell.classList.add('coincell');

                    // フォーム要素を作成
        var form = document.createElement('form');
        form.setAttribute('action', '/square/front.php');
        form.setAttribute('method', 'POST');
        form.setAttribute('target', '_blank');

        // 隠しフィールドを作成してフォームに追加
        var productIdInput = document.createElement('input');
        productIdInput.setAttribute('type', 'hidden');
        productIdInput.setAttribute('name', 'amount');
        productIdInput.setAttribute('value', data[0]);
        form.appendChild(productIdInput);

        var quantityInput = document.createElement('input');
        quantityInput.setAttribute('type', 'hidden');
        quantityInput.setAttribute('name', 'uid');
        quantityInput.setAttribute('value', auth.currentUser.uid);
        form.appendChild(quantityInput);

        var product_type = document.createElement('input');
        product_type.setAttribute('type', 'hidden');
        product_type.setAttribute('name', 'product_type');
        product_type.setAttribute('value', 'coin');
        form.appendChild(product_type);

        // ボタン要素を作成してフォームに追加
        var shop = document.createElement('button');
          shop.classList.add('shop');
          shop.setAttribute('type', 'submit');
          shop.setAttribute('id', 'checkout-button');
        form.appendChild(shop);

        shop.addEventListener('click', function(event) {
          event.preventDefault();
          if(!auth.currentUser.emailVerified){
            alert('メールが認証されている必要があります。');
            const overlay_SignIn = document.getElementById('overlay_SignIn');
            overlay_SignIn.classList.remove('hidden');
            return;
          }
          form.submit();
      });
      
          var coinmark = document.createElement('img');
          coinmark.classList.add('coinmark');
          coinmark.src = data[1];
      
          var coinName = document.createElement('div');
          coinName.classList.add('coinname');
          coinName.textContent = data[0] + 'coin';
          
          var price = document.createElement('div');
          price.classList.add('coinprice');
          price.textContent = '¥' + data[0]*1.04;
          
          shop.appendChild(coinmark);
          shop.appendChild(coinName);
          shop.appendChild(price);
          cell.appendChild(form);
          contentToShow.appendChild(cell);

}


export function initpurchase(){
    amountandsrcarray.forEach(amount => {
        initshopping('content4',amount);
    });
}