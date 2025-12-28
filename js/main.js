  import * as all from "./all.js";
  // import * as summary from "./summary.js";
  // import * as serch from "./serch.js";
  // import * as home from "./home.js";
  // import * as profile from "./profile.js"
  // import * as purchase from "./purchase.js";
  // import * as post from "./post.js";
  import * as signin from "./signin.js";
  import { app, db, auth } from "./utils.js";


const urlParams = new URLSearchParams(window.location.search);
const uid = urlParams.get('uid');
  all.setmobile();
  all.signInAnonymouslyIfNeeded().then((user) => {
    // home.inithome();
    // if(uid !== null){
    //   if(uid !== auth.currentUser.uid){
    //     // all.showContent('content6');
    //     // profile.initprofile2(uid);
    //   }else{
    //     // all.showContent('content5');
    //     // profile.initprofile(auth);
    //   }
    // }else{
    //   all.showContent('content1');
    // }
    all.showContent('content1');

    // all.initprofileother();
    // summary.initsummary();
    // serch.initserch();
    // purchase.initpurchase();
    // post.initposts();
    signin.initsignin();
    // all.initsidebar();
  }).catch(error => {
    console.log(error);
  });


 window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    location.reload();
  }

  document.body.addEventListener("click", function onBodyClick(event) {
    if (!event.target.classList.contains('detail-image')) {
      var choicesDiv = document.getElementById('detailcontainer');
      choicesDiv.classList.add('hidden');
      var choicesDiv2 = document.getElementById('detailcontainer2');
      choicesDiv2.classList.add('hidden');
    }
  });

  window.addEventListener("scroll", function()  {
      var choicesDiv = document.getElementById('detailcontainer');
      choicesDiv.classList.add('hidden');
      var choicesDiv2 = document.getElementById('detailcontainer2');
      choicesDiv2.classList.add('hidden');
  });


  function isHalfWidthInteger(input) {
    return /^\d+$/.test(input);
  }
  function limitInputValue(input) {
    const numericValue = parseInt(input, 10);
    if (numericValue > 50000) {
        return '50000';
    }
    return input;
  }

  // 入力された文字列を数値に変換して、半角の整数であるかどうかをチェックし、50000を超える場合は修正する関数
  function validateInput(event) {
    let inputValue = event.target.value;
    const numericValue = parseInt(inputValue, 10);
    if (isNaN(numericValue) || !isHalfWidthInteger(inputValue)) { // 数値に変換できないか、半角の整数でない場合は入力を修正する
        event.target.value = inputValue.replace(/[^\d]/g, ''); // 入力された文字列から半角数字以外の文字を削除する
    } else if (numericValue > 50000) { // 入力された数値が50000より大きい場合は50000に置き換える
        event.target.value = limitInputValue(inputValue);
    }
  }

// 各 textarea 要素に対して、入力が半角の整数であるかどうかをチェックして、できない場合は入力を修正する
var editmembertier1 = document.getElementById('editmembertier1');
editmembertier1.addEventListener('input', validateInput);

var editmembertier2 = document.getElementById('editmembertier2');
editmembertier2.addEventListener('input', validateInput);

var editmembertier3 = document.getElementById('editmembertier3');
editmembertier3.addEventListener('input', validateInput);



  const editProfileImg = document.getElementById('editprofileimg');
  const cropperContainer = document.getElementById('cropper-container');
  const image = document.getElementById('image');
  const cropButton = document.getElementById('cropButton');
  const cropButton2 = document.getElementById('cropButton2');
  const hiddencontainer1 = this.document.getElementById('hiddencontainer1');

  var cropper;
  // ユーザーが画像をタップしたときの処理
  editProfileImg.addEventListener('click', function () {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = function (e) {

          cropperContainer.classList.remove('hidden');
          hiddencontainer1.classList.add('hidden');
          const file = e.target.files[0];
          if (file) {

              const selectedImage = URL.createObjectURL(file);
              image.src = selectedImage;
              if (cropper) {
                cropper.destroy();
            　}
              cropper = new Cropper(image, {
                  aspectRatio: 1,
                  viewMode: 1,
                  guides: false,
                  autoCropArea: 1,
                  dragMode: 'move', 
                  cropBoxResizable: true, 
                  crop: function(event) {
                      // ここで選択された領域の情報を取得できます
                  }
              });
          }
      };
      input.click();
  });

  // 切り取りボタンがクリックされたときの処理
  cropButton.addEventListener('click', function () {
      cropperContainer.classList.add('hidden');
      hiddencontainer1.classList.remove('hidden');
  });
  if (cropper) {
    cropper.destroy();
  }

  cropButton2.addEventListener('click', function () {
    cropperContainer.classList.add('hidden');
    hiddencontainer1.classList.remove('hidden');
    const canvas = cropper.getCroppedCanvas({
      width: 100, 
      height: 100, 
      fillColor: '#fff' 
    });
    editProfileImg.src = canvas.toDataURL();
  });
  if (cropper) {
    cropper.destroy();
  }

});

