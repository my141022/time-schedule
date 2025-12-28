import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import { getAuth, signInWithEmailAndPassword, signInAnonymously } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js';
import { getFirestore, collection, doc, getDoc, setDoc, enableIndexedDbPersistence } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
// import { initprofile } from "./profile.js";
import { initcontent9,initcontent10,initcontent14,initcontent14_2,initcontent15,initcontent17 } from "./setting.js";
import { initcancelsubscription } from "./cancelsubscription.js";
import * as home from "./home.js";
import { app, db, auth } from "./utils.js";
import HistoryManager from "./setting.js";



enableIndexedDbPersistence(db)
  .then(() => {
    console.log("Firestoreのオフラインサポートが有効になりました。");
  })
  .catch((error) => {
    console.error("Firestoreのオフラインサポートを有効にできませんでした:", error);
  });


async function initfirstdata(user) {
  const userData = {
    name: "noname",
    match: [],
    imageurl: "",
    membercoin: [500, 1500, 3000],
    profileimagepath: "",
    whatiam: "",
    follower: 0,
    interested: [""],
    API: ""
  };

  const promises = [
    setDoc(doc(db, 'users', user.uid), userData)
  ];

  try {
    await Promise.all(promises);
    console.log("データが正常に設定されました");
  } catch (error) {
    console.error("データの設定中にエラーが発生しました:", error);
    throw error;
  }
}


export async function getUserData(uid) {
  const userDocRef = doc(db, 'users', uid);

  try {
    const docSnapshot = await getDoc(userDocRef);
    if (docSnapshot.exists()) {
      return docSnapshot.data();
    } else {
      throw new Error('指定されたユーザーのデータは存在しません');
    }
  } catch (error) {
    console.error("ユーザーデータの取得中にエラーが発生しました:", error);
    throw error;
  }
}

var content1first = true;
var content5first = true;
var content8first = true;
var content11first = true;
var content12first = true;
var content14first = true;
var content16first = true;
var content17first = true;
let historyManager11;
let historyManager12;
let historyManager16;

export function showContent(contentId,info = {}) {
  window.scrollTo(0, 0);
  const floating_btn = document.getElementById('floating-btn');
  floating_btn.classList.add('hidden');
  const content = document.querySelector('.content:not(.hidden)');
  // console.log(content.id);
  const contents = document.querySelectorAll('.content');
  contents.forEach(content => {
    content.classList.add('hidden');
    content.classList.remove('before');
    content.classList.remove('before2');
  });
  content.classList.add('before');
  const contentToShow = document.getElementById(contentId);
  contentToShow.classList.remove('hidden');
  contentToShow.classList.add('before2');
  if (contentId === 'content1' && isMobileDevice()){
    floating_btn.classList.remove('hidden');
  }
  if (contentId === 'content1' && content1first) {
    home.inithome();
    content1first = false;
  }

  if (contentId === 'content4') {
    const content4top = document.getElementById('content4top');
    content4top.classList.add('hidden');
  }

  // if (contentId === 'content5' && content5first) {
  //   initprofile(auth);
  //   content5first = false;
  // }
  // if(contentId === 'content5'){
  //   const allowleft2 = document.getElementById('arrow-left2');
  //   const content = document.querySelector('.before');
  //   allowleft2.removeEventListener("click", handleClick);
  //   allowleft2.addEventListener("click", handleClick);
  //   function handleClick() {
  //       showContent(content.id);
  //   }
  // }

  if (contentId === 'content8' && content8first) {
    initcancelsubscription();
    content8first = false;
  }

  if (contentId === 'content9') {
    initcontent9();
  }

  if (contentId === 'content10') {
    initcontent10();
  }

  if (contentId === 'content14') {
    initcontent14_2();
  }

  if (contentId === 'content14' && content14first) {
    initcontent14(info);
    content14first = false;
  }

  if (contentId === 'content15') {
    initcontent15(info);
  }

  if (contentId === 'content17' && content17first){
    initcontent17();
  }



  if (contentId === 'content11' && content11first) {
    historyManager11 = new HistoryManager(db,auth);
    historyManager11.inithistory('history');
    content11first = false;
  }

  if (contentId === 'content12' && content12first) {
    historyManager12 = new HistoryManager(db,auth);
    historyManager12.inithistory('profithistory');
    content12first = false;
  }

  if (contentId === 'content16' && content16first) {
    historyManager16 = new HistoryManager(db,auth);
    historyManager16.inithistory('requesthistory');
    content16first = false;
  }



}

export function showPostContent(contentnum) {
  const contentToShow = document.getElementById('overlay_post1-' + contentnum);
  contentToShow.classList.remove('hidden');
  const post = document.getElementById('post' + contentnum);
  post.classList.remove('hidden');
  if (isMobileDevice()) {
    toggleNav2();
  }
}


export function showMemberContent(contentnum) {
  const contentToShow = document.getElementById('overlay_profile1-' + contentnum);
  contentToShow.classList.remove('hidden');
  const contentToShow3 = document.getElementById('post' + contentId);
  contentToShow3.classList.remove('hidden');
}

export function backfromvideo() {
  const overlay_video = document.getElementById('overlay_video');
  overlay_video.classList.add('hidden');
  var overlaycontent = document.getElementById('videoplayer');
  overlaycontent.classList.add('hidden');
  overlaycontent.src = '';
}

export function backfromsignin() {
  const overlay_SignIn = document.getElementById('overlay_SignIn');
  overlay_SignIn.classList.add('hidden');
}

export function backfromlogin() {
  const overlay_LogIn = document.getElementById('overlay_LogIn');
  overlay_LogIn.classList.add('hidden');
}

export function backfromworks() {
  const overlay_video = document.getElementById('overlay_works');
  overlay_video.classList.add('hidden');
  var overlaycontent = document.getElementById('worksscroll');
  overlaycontent.classList.remove();
  document.body.classList.remove('no-scroll');
  while (overlaycontent.firstChild) {
    overlaycontent.removeChild(overlaycontent.firstChild);
  }
  while (overlaycontent.classList.firstChild) {
    overlaycontent.classList.removeChild(overlaycontent.classList.firstChild);
  }

  overlaycontent.classList.add('hidden');
}

export function initprofileother(){
  const arrow_left4 = document.getElementById('arrow-left4');
  const arrow_left5 = document.getElementById('arrow-left5');
  const arrow_left6 = document.getElementById('arrow-left6');
  const arrow_left9 = document.getElementById('arrow-left9');
  arrow_left4.addEventListener('click', function (event) {
    showContent('content9');
  });

  arrow_left5.addEventListener('click', function (event) {
    showContent('content10');
  });

  arrow_left6.addEventListener('click', function (event) {
    showContent('content10');
  });

  arrow_left9.addEventListener('click', function (event) {
    showContent('content10');
  });


  const normalcell1 = document.getElementById('normalcell1');
  const normalcell2 = document.getElementById('normalcell2');
  const normalcell3 = document.getElementById('normalcell3');
  const normalcell4 = document.getElementById('normalcell4');

  normalcell1.addEventListener('click', function (event) {
    showContent('content11');
  });

  normalcell2.addEventListener('click', function (event) {
    showContent('content12');
  });

  normalcell3.addEventListener('click', function (event) {
    showContent('content13');
  });

  normalcell4.addEventListener('click', function (event) {
    showContent('content16');
  });


}

document.getElementById('numericInput2').addEventListener('input', function (event) {
  var input = event.target;
  var errorMessage = document.getElementById('error-message');
  var maxValue = 50000;

  // 入力値が数値かどうかをチェック
  if (/^\d*$/.test(input.value)) {
    input.classList.remove('error');
    errorMessage.style.display = 'none';

    if (parseInt(input.value, 10) > maxValue) {
      input.value = maxValue;
    }
  } else {
    input.classList.add('error');
    errorMessage.style.display = 'block';
    // 数値以外の部分を削除
    input.value = input.value.replace(/[^\d]/g, '');
  }
});


document.getElementById('numericInput2').addEventListener('keydown', function (event) {
  // 「e」や「E」など数値以外のキーを防止
  if (event.key === 'e' || event.key === 'E' || event.key === '-' || event.key === '+') {
    event.preventDefault();
  }
});

// フォームの送信を防止
document.getElementById('numericForm2').addEventListener('submit', function (event) {
  event.preventDefault();
});

// エンターキーによるフォーム送信を防止
document.getElementById('numericForm2').addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    event.preventDefault();
  }
});

const overlay_tosidenav = document.getElementById('overlay_tosidenav');
const overlay_tosidenav2 = document.getElementById('overlay_tosidenav2');


overlay_tosidenav.addEventListener('click', function (event) {
  toggleNav();
});

overlay_tosidenav2.addEventListener('click', function (event) {
  toggleNav2();
});

function toggleNav() {
  var sideNav = document.getElementById('sideNav');
  if (sideNav.style.left === '-500px') {
    sideNav.style.left = '0';
    overlay_tosidenav.classList.remove('hidden');
  } else {
    sideNav.style.left = '-500px';
    overlay_tosidenav.classList.add('hidden');
  }
}


function toggleNav2() {
  var sideNav = document.getElementById('sideNav2');
  if (sideNav.style.left === '601px') {
    sideNav.style.left = '200px';
    overlay_tosidenav2.classList.remove('hidden');
  } else {
    sideNav.style.left = '601px';
    overlay_tosidenav2.classList.add('hidden');
  }
}

window.toggleNav2 = toggleNav2;
window.toggleNav = toggleNav;
window.backfromworks = backfromworks;
window.showContent = showContent;
window.showPostContent = showPostContent;
window.showMemberContent = showMemberContent;
window.backfromvideo = backfromvideo;
window.backfromsignin = backfromsignin;
window.backfromlogin = backfromlogin;


export async function signInAnonymouslyIfNeeded() {
  return new Promise(async (resolve, reject) => {
    auth.onAuthStateChanged(async user => {
      if (user) {
        resolve(user);
      } else {
        try {
          const userCredential = await signInAnonymously(auth);
          await initfirstdata(userCredential.user);
          resolve(userCredential.user);
        } catch (error) {
          console.error("匿名ログイン中にエラーが発生しました:", error);
          reject(error);
        }
      }
    });
  });
}


function isMobileDevice() {
  var userAgent = navigator.userAgent.toLowerCase();
  return userAgent.includes('mobile') || userAgent.includes('android') ||
    userAgent.includes('iphone') || userAgent.includes('ipad') ||
    userAgent.includes('windows phone') || window.innerWidth <= 600;
}

export function setmobile() {
  var zoomLevel = window.innerWidth / 600;
  var zoomLebel2 = 100 * zoomLevel;
  var roundedZoomLevel2 = Math.round(zoomLebel2);

  if (isMobileDevice()) {
    document.body.style.zoom = roundedZoomLevel2 + '%';
    const ajustment = document.getElementById('ajustment');
    const left_panel = document.getElementById('left-panel');
    const right_panel = document.getElementById('right-panel');
    const left_panel_mobile = document.getElementById('left-panel-mobile');
    const top_bar = document.getElementById('top-bar');
    const bottom_bar = document.getElementById('bottom-bar');
    const floating_btn = document.getElementById('floating-btn');
    const sideNav = document.getElementById('sideNav');
    const sideNav2 = document.getElementById('sideNav2');
    var overlay_post1_1 = document.getElementById('overlay_post1-1');
    var overlay_post1_2 = document.getElementById('overlay_post1-2');
    var overlay_post1_3 = document.getElementById('overlay_post1-3');
    const cancelbutton5 = document.getElementById('cancelbutton5');
    const cancelbutton6 = document.getElementById('cancelbutton6');


    overlay_post1_1.innerHTML = htmlContent;
    overlay_post1_2.innerHTML = htmlContent2;
    overlay_post1_3.innerHTML = htmlContent3;



    floating_btn.classList.remove('hidden');
    bottom_bar.classList.remove('hidden');
    sideNav.classList.remove('hidden');
    sideNav2.classList.remove('hidden');
    ajustment.classList.remove('hidden');
    left_panel_mobile.classList.remove('hidden');
    top_bar.classList.remove('hidden');
    left_panel.classList.add('hidden');
    right_panel.classList.add('hidden');
    cancelbutton5.src = 'img/times2.svg';
    cancelbutton6.src = 'img/times2.svg';


    document.addEventListener('DOMContentLoaded', function() {
      const contentElement = document.querySelector('.content');
      if (contentElement) {
          contentElement.style.setProperty('--border', 'none');
      }
      document.documentElement.style.setProperty('--profileimagewidth', '70px');
      document.documentElement.style.setProperty('--profileimageborderradius', '35px');
      document.documentElement.style.setProperty('--profileimagemarginleft', '35px');
      document.documentElement.style.setProperty('--profilenamefontsize', '22px');
      document.documentElement.style.setProperty('--pisttextmarginleft', '130px');
      document.documentElement.style.setProperty('--bottomheight', '50px');
      document.documentElement.style.setProperty('--bottomitemheight', '30px');
      document.documentElement.style.setProperty('--bottomfontsize', '22px');
      document.documentElement.style.setProperty('--bottommarginleft', '30px');
      document.documentElement.style.setProperty('--workswidth', '90%');
      document.documentElement.style.setProperty('--worksmarginleft', '5%');
      document.documentElement.style.setProperty('--bottommargintop', '0px');
      document.documentElement.style.setProperty('--detailimagewidth', '60px');
      document.documentElement.style.setProperty('--detailimageheight', '45px');
      document.documentElement.style.setProperty('--profileimageheaderwidth', '100px');
      document.documentElement.style.setProperty('--profileimageheadercornerradius', '50px');
      document.documentElement.style.setProperty('--profileheaderfontsize', '28px');
      document.documentElement.style.setProperty('--headerfontsize', '22px');
      document.documentElement.style.setProperty('--editsharetop', '20px');
      document.documentElement.style.setProperty('--followownerpadding', '20px');
      document.documentElement.style.setProperty('--headerborderradius', '30px');
      document.documentElement.style.setProperty('--shopheight', '120px');
      document.documentElement.style.setProperty('--coinmarkheight', '90px');
      document.documentElement.style.setProperty('--coincellheight', '210px');
      document.documentElement.style.setProperty('--shopwidth', '80%');
      document.documentElement.style.setProperty('--membershipwidth', '100%');
      document.documentElement.style.setProperty('--membershipheight', '100%');
      document.documentElement.style.setProperty('--membershipborderradius', '0');
      document.documentElement.style.setProperty('--topfontsize', '26px');
      document.documentElement.style.setProperty('--membershiptopviewheight', '80px');
      document.documentElement.style.setProperty('--membershipprofilewidth', '110px');
      document.documentElement.style.setProperty('--membershipprofilecornerradius', '55px');
      document.documentElement.style.setProperty('--membershiptopimgheight', '300px');
      document.documentElement.style.setProperty('--profilenamefontsizelarge', '26px');
      document.documentElement.style.setProperty('--detailtext', '20px');
      document.documentElement.style.setProperty('--detailtext2', '18px');
      document.documentElement.style.setProperty('--squarewidth', '150px');
      document.documentElement.style.setProperty('--squareheight', '130px');
      document.documentElement.style.setProperty('--membershipbuttonheight', '40px');
      document.documentElement.style.setProperty('--membershipbuttonwidth', '200px');
      document.documentElement.style.setProperty('--profilenamefontsizesmall', '18px');
      document.documentElement.style.setProperty('--editprofileimgwidth', '150px');
      document.documentElement.style.setProperty('--editprofileimgborderradius', '75px');
      document.documentElement.style.setProperty('--profilechatimgwidth', '60px');
      document.documentElement.style.setProperty('--profilechatimgborderradius', '30px');
      document.documentElement.style.setProperty('--chatcontentheight', '200px');
      document.documentElement.style.setProperty('--chatpostwidth', '140px');
      document.documentElement.style.setProperty('--chatpostheight', '45px');
      document.documentElement.style.setProperty('--signincontainerwidth', '500px');
      document.documentElement.style.setProperty('--signincontainerheight', '630px');
      document.documentElement.style.setProperty('--signininputwidth', '320px');
      document.documentElement.style.setProperty('--logincontainerheight', '575px');
      document.documentElement.style.setProperty('--loginpaddingbottom', '95px');
      document.documentElement.style.setProperty('--EULAcontainerwidth', '100%');
      document.documentElement.style.setProperty('--EULAtitlefontsize', '32px');
      document.documentElement.style.setProperty('--EULAcontentwidth', '500px');
      document.documentElement.style.setProperty('--EULAcontentheight', '700px');
      document.documentElement.style.setProperty('--EULAButtonwidth', '170px');
      document.documentElement.style.setProperty('--EULAButtonheight', '60px');
      document.documentElement.style.setProperty('--EULAButtonmargin', '10px');
      document.documentElement.style.setProperty('--EULAButtonmargin2', '30px');
      document.documentElement.style.setProperty('--EULAfontsize', '24px');
      document.documentElement.style.setProperty('--mailsendcontainerwidth', '400px');
      document.documentElement.style.setProperty('--mailsendcontainerheight', '600px');
      document.documentElement.style.setProperty('--mailsendmessagefontsize', '30px');
      document.documentElement.style.setProperty('--resend-button', '22px');
      document.documentElement.style.setProperty('--serchinputheight', '50px');
      document.documentElement.style.setProperty('--serchinputborderradius', '25px');
      document.documentElement.style.setProperty('--topviewheight', '70px');
      document.documentElement.style.setProperty('--multiple-choicewidth', '170px');
      document.documentElement.style.setProperty('--deletebuttonheight', '40px');
      document.documentElement.style.setProperty('--cointextheight', '30px');
      document.documentElement.style.setProperty('--cointextmargintop', '2px');
      document.documentElement.style.setProperty('--confarmwidth', '500px');
      document.documentElement.style.setProperty('--confarmheight', '350px');
      document.documentElement.style.setProperty('--confarmheight2', '420px');
      document.documentElement.style.setProperty('--confarmtitlemargin', '60px 40px 0px 40px');
      document.documentElement.style.setProperty('--confarmbuttonheight', '50px');
      document.documentElement.style.setProperty('--confarmbuttonpadding', '30px');
      document.documentElement.style.setProperty('--confarmthumbnail3width', '230px');
      document.documentElement.style.setProperty('--comfarmtitle3marginleft', '40px');
      document.documentElement.style.setProperty('--confarmtitle4width', '200px');
      document.documentElement.style.setProperty('--confarmwidth2', '550px');
      document.documentElement.style.setProperty('--confarmheight4', '600px');
      document.documentElement.style.setProperty('--confarmthumbnail4width', '200px');
      document.documentElement.style.setProperty('--pccolor', '#fff');
      document.documentElement.style.setProperty('--pcbackgroundcolor', '#000');
      document.documentElement.style.setProperty('--pcbackgroundcolor2', '#fff');
      document.documentElement.style.setProperty('--pcborder', 'none');
      document.documentElement.style.setProperty('--pcborderradius', '0');
      // document.documentElement.style.setProperty('--opennav', '50px');
      // document.documentElement.style.setProperty('--opennav', '50px');

      // document.documentElement.style.setProperty('--bottommargintop', '0px');

      

  });



  }
};

export function initsidebar(){
  getUserData(auth.currentUser.uid).then((data) => {
    const sideprofileimage = document.getElementById('sideprofileimage');
    const open_nav_btn = document.getElementById('open-nav-btn');
    const sidename = document.getElementById('sidename');
    if(data.imageurl && data.imageurl !== ''){
      sideprofileimage.src = data.imageurl;
      open_nav_btn.src = data.imageurl;
    }
    sidename.textContent = data.name;

  });
  const sidefollow = document.getElementById('sidefollow');
  var followerlist = [];  
  getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'follower'), 'follower'))
    .then(followerlistSnapshot => {
      if (followerlistSnapshot.exists()) {
        const followerlistData = followerlistSnapshot.data();
        followerlist = Object.keys(followerlistData).filter(key => followerlistData[key] === true);
      }
      sidefollow.textContent = followerlist.length + " フォロワー";
    });

  const coinnum = document.getElementById('sidecoin');
  getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'coin'), 'coin'))
    .then(followerlistSnapshot => {
      if (followerlistSnapshot.exists()) {
        const coinData = followerlistSnapshot.data();
        const num = coinData['coin'];
        coinnum.textContent = num + " コイン";
      }
    });

  const sideprofileimage = document.getElementById('sideprofileimage');
  sideprofileimage.addEventListener('click', function (event) {
    showContent('content5');
    toggleNav();
  });


}


function handleWidthChange() {
  // leftpanelの現在の幅を取得
  const leftPanel = document.getElementById('left-panel');
  const leftPanelWidth = leftPanel.offsetWidth;

  // leftpanelの幅が250以下の場合の処理
  if (leftPanelWidth <= 250) {
    adjustButtonWidth()
  } else {
    restoreButtonText()
  }
}

// テキストを消去してボタンの幅を画像の大きさに設定する関数
function adjustButtonWidth() {
  const buttons = document.querySelectorAll('.fixed button.mainbutton'); // 全てのボタンを取得
  buttons.forEach(button => {
    const img = button.querySelector('img'); // ボタン内の画像要素を取得
    if (img) {
      const imgWidth = img.width; // 画像の幅を取得
      button.innerHTML = ''; // テキストを消去
      button.style.width = imgWidth + 'px'; // ボタンの幅を画像の幅に設定
    }
  });
}

function restoreButtonText() {
  const buttons = document.querySelectorAll('.fixed button.mainbutton'); // 全てのボタンを取得
  buttons.forEach((button, index) => {
    const img = button.querySelector('img'); // ボタン内の画像要素を取得
    if (img) {
      const buttonText = ['ポスト', '動画', '作品', '配信'][index]; // ボタンに対応するテキストを取得
      button.innerHTML = `<img src="${img.src}" alt="${img.alt}">${buttonText}`; // 画像とテキストを再度設定
    }
  });
}

const htmlContent = `
<div id="post1" class="post_mobile hidden">
<div class="posttopview">
  <div class="posttitle">ポスト</div>
  <img id="cancelbutton1" class="cancelbutton" src="img/times2.svg">
</div>
<div class="firsttext">内容</div>
    <textarea id="textarea1" class="text-field" placeholder="テキストを入力"></textarea>
    <div class="firsttext">メディア(任意)</div>
    <button id="file-button1" class="file-button">ファイルを選択</button>
    <div id="drop-area1" class="">
    <div class="postscroll-view hidden" id="scroll-view1" style="display: none;"></div>
    <div id="selectfilecontent1">
      <div id="file-name1" class="file-name"></div>
      <input type="file" id="file-input1" style="display: none;" multiple>
    </div>
    <div class="errormessage" id="errormessage1"></div>
  </div>
    <div class="firsttext">公開</div>
    <div class="radioContainer">
      <label class="custom-radio" for="option1">
        <input type="radio" id="option1" name="options1-1" value="general" checked>
        <div class="custom-radio-label">一般公開</div>
      </label>
      
      <label class="custom-radio" for="option2">
        <input type="radio" id="option2" name="options1-1" value="member">
        <div class="custom-radio-label">会員限定</div>
      </label>
    </div>
    <div class="firsttext">視聴者</div>
    <div class="detailtext">成人向けコンテンツである場合、アプリなどでは公開されなくなり、子供向けには表示されなくなります。</div>
        <div class="radioContainer">
      <label class="custom-radio" for="option3">
        <input type="radio" id="option3" name="options1-2" value="canapp" checked>
        <div class="custom-radio-label2">成人向けでない</div>
      </label>
      <label class="custom-radio" for="option4">
        <input type="radio" id="option4" name="options1-2" value="cannotapp">
        <div class="custom-radio-label2">成人向けである</div>
      </label>
    </div>
    <button id="post-button1" class="postbutton" onclick="handleButtonClick(this)">投稿</button>
</div>
`;

const htmlContent2 = `
<div id="post2" class="post_mobile hidden">
<div class="posttopview">
  <div class="posttitle">動画</div>
  <img id="cancelbutton2" class="cancelbutton" src="img/times2.svg">
</div> 
    <div class="firsttext">内容(任意)</div>
    <textarea id="textarea2-1" class="text-field" placeholder="タイトルを入力"></textarea>
    <div class="firsttext">詳細(任意)</div>
    <textarea id="textarea2-2" class="text-field" placeholder="動画の内容を入力"></textarea>
    <div class="firsttext">メディア(必須)</div>
    <div class="detailtext2">サムネイル</div>
    <button id="file-button2-1" class="file-button">ファイルを選択</button>
    <div id="thumbnail-area2" class="">
      <div class="postscroll-view" id="scroll-view2-1" style="display: none;"></div>
      <div id="selectfilecontent2-1">
        <div class="dragText"></div>
        <div id="file-name2-1" class="file-name"></div>
        <input type="file" id="file-input2-1" style="display: none;">
      </div>
      <div class="errormessage" id="errormessage2"></div>
    </div>

    <div class="detailtext2">動画</div>
    <button id="file-button2-2" class="file-button">ファイルを選択</button>
    <div id="drop-area2" class="">
      <div class="postscroll-view" id="scroll-view2-2" style="display: none;"></div>
      <div id="selectfilecontent2-2">
        <div class="dragText"></div>
        <div id="file-name2-2" class="file-name"></div>
        <input type="file" id="file-input2-2" style="display: none;">
        
      </div>
    </div>

    <div class="firsttext">公開</div>
    <div class="radioContainer">
      <label class="custom-radio" for="option5">
        <input type="radio" id="option5" name="options2-1" value="general" checked>
        <div class="custom-radio-label">一般公開</div>
      </label>
      
      <label class="custom-radio" for="option6">
        <input type="radio" id="option6" name="options2-1" value="member">
        <div class="custom-radio-label">会員限定</div>
      </label>
    </div>
    <div class="firsttext">視聴者</div>
    <div class="detailtext">成人向けコンテンツである場合、アプリなどでは公開されなくなり、子供向けには表示されなくなります。</div>
    <div class="radioContainer">
    <label class="custom-radio" for="option7">
      <input type="radio" id="option7" name="options2-2" value="canapp" checked>
      <div class="custom-radio-label2">成人向けでない</div>
    </label>
    <label class="custom-radio" for="option8">
      <input type="radio" id="option8" name="options2-2" value="cannotapp">
      <div class="custom-radio-label2">成人向けである</div>
    </label>
    </div>
    <div class="firsttext">コイン</div>
    <form id="numericForm2" class="radioContainer">
      <label for="numericInput">購入に必要なコインを入力してください:　</label><br>
      <input type="text" id="numericInput2" name="numericInput" value="0"><div class='cointext'>coin</div>
      <p id="error-message" style="color: red; display: none;">数値のみを入力してください。</p>
    </form>
  <button id="post-button2" class="postbutton" onclick="handleButtonClick2(this)">投稿</button>
  </div>
`;

const htmlContent3 = `
<div id="post3" class="post_mobile hidden">
      <div class="posttopview">
        <div class="posttitle">作品</div>
        <img id="cancelbutton3" class="cancelbutton" src="img/times2.svg">
      </div>
      <div class="firsttext">内容(任意)</div>
          <textarea id="textarea3-1" class="text-field" placeholder="タイトルを入力"></textarea>
          <div class="firsttext">詳細(任意)</div>
          <textarea id="textarea3-2" class="text-field" placeholder="動画の内容を入力"></textarea>
          <div class="firsttext">メディア(必須)</div>
          <div class="detailtext2">サムネイル</div>
          <button id="file-button3-1" class="file-button">ファイルを選択</button>
          <div id="thumbnail-area3" class="">
            <div class="postscroll-view" id="scroll-view3-1" style="display: none;"></div>
            <div id="selectfilecontent3-1">
              <div class="dragText"></div>
              <div id="file-name3-1" class="file-name"></div>
              <input type="file" id="file-input3-1" style="display: none;">
              
            </div>
            <div class="errormessage" id="errormessage3"></div>
          </div>
          <div class="detailtext2">写真</div>
          <button id="file-button3-2" class="file-button">ファイルを選択</button>
          <div id="drop-area3" class="">
            <div class="postscroll-view" id="scroll-view3-2" style="display: none;"></div>
            <div id="selectfilecontent3-2">
              <div class="dragText"></div>
              <div id="file-name3-2" class="file-name"></div>
              <input type="file" id="file-input3-2" style="display: none;" multiple>
              
            </div>
          </div>

          <div class="firsttext">公開</div>
          <div class="radioContainer">
          <label class="custom-radio" for="option9">
            <input type="radio" id="option9" name="options3-1" value="general" checked>
            <div class="custom-radio-label">一般公開</div>
          </label>
          
          <label class="custom-radio" for="option10">
            <input type="radio" id="option10" name="options3-1" value="member">
            <div class="custom-radio-label">会員限定</div>
          </label>
        </div>
          <div class="firsttext">視聴者</div>
          <div class="detailtext">成人向けコンテンツである場合、アプリなどでは公開されなくなり、子供向けには表示されなくなります。</div>
          <div class="radioContainer">
          <label class="custom-radio" for="option11">
            <input type="radio" id="option11" name="options3-2" value="canapp" checked>
            <div class="custom-radio-label2">成人向けでない</div>
          </label>
          <label class="custom-radio" for="option12">
            <input type="radio" id="option12" name="options3-2" value="cannotapp">
            <div class="custom-radio-label2">成人向けである</div>
          </label>
          </div>
          <div class="firsttext">追加する方向</div>
          <div class="radioContainer">
          <label class="custom-radio" for="option13">
            <input type="radio" id="option13" name="options3-3" value="lefttoright" checked>
            <div class="custom-radio-label">右に追加</div>
          </label>
          <label class="custom-radio" for="option14">
            <input type="radio" id="option14" name="options3-3" value="righttoleft">
            <div class="custom-radio-label">左に追加</div>
          </label>
          <label class="custom-radio" for="option15">
            <input type="radio" id="option15" name="options3-3" value="uptodown">
            <div class="custom-radio-label">下に追加</div>
          </label>
          </div>

          <div class="firsttext">コイン</div>
          <form id="numericForm3" class="radioContainer">
            <label for="numericInput">購入に必要なコインを入力してください:　</label><br>
            <input type="text" id="numericInput3" name="numericInput" value="0"><div class='cointext'>coin</div>
            <p id="error-message" style="color: red; display: none;">数値のみを入力してください。</p>
          </form>

      <button id="post-button2" class="postbutton" onclick="handleButtonClick4(this)">投稿</button>
    </div>
`;
