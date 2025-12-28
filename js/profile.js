// import { collection, doc, getDoc, getDocs, serverTimestamp, startAfter, query, orderBy, limit, updateDoc, setDoc, addDoc, deleteDoc, where } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
// import { getStorage, ref, deleteObject } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-storage.js';
// import { app, db, auth } from "./utils.js";
// import { showContent } from './all.js';
// const storage = getStorage(app);
// var purchaselist = [];
// var ismember = false;
// let previousListener = null;
// let downgradeListener = null;
// let purchaselistener = null;
// let purchaselistener2 = null;


// export var isfirstdic = {
//   'profile-general-posts': true,
//   'profile-general-video': true,
//   'profile-general-works': true,
//   'profile-general-chat': true,
//   'profile-member-posts': true,
//   'profile-member-video': true,
//   'profile-member-works': true,
//   'profile-member-chat': true,
// }

// export var isfirstdic2 = {
//   'profile-general-posts2': true,
//   'profile-general-video2': true,
//   'profile-general-works2': true,
//   'profile-general-chat2': true,
//   'profile-member-posts2': true,
//   'profile-member-video2': true,
//   'profile-member-works2': true,
//   'profile-member-chat2': true,
// }

// var IDs1 = [
//   'profile-general-posts',
//   'profile-general-video',
//   'profile-general-works',
//   'profile-general-chat',
//   'profile-member-posts',
//   'profile-member-video',
//   'profile-member-works',
//   'profile-member-chat',
// ];

// var IDs2 = [
//   'profile-general-posts2',
//   'profile-general-video2',
//   'profile-general-works2',
//   'profile-general-chat2',
//   'profile-member-posts2',
//   'profile-member-video2',
//   'profile-member-works2',
//   'profile-member-chat2'
// ];

// var headerIDs1 = [
//   'profile-image-header',
//   'profile-name-header',
//   'profile-text-header',
//   'profile-follower-header'
// ];

// var headerIDs2 = [
//   'profile-image-header2',
//   'profile-name-header2',
//   'profile-text-header2',
//   'profile-follower-header2'
// ];

// export var selectedElement1 = ['profile-general-posts', 'profile-member-posts'];
// export var selectedElement2 = ['profile-general-posts2', 'profile-member-posts2'];

// var tabbar1 = [
//   'tabbar1',
//   'tabbar2'
// ];

// var tabbar2 = [
//   'tabbar3',
//   'tabbar4'
// ];

// export var scrollamount1 = {
//   'profile-general-posts': 0,
//   'profile-general-video': 0,
//   'profile-general-works': 0,
//   'profile-general-chat': 0,
//   'profile-member-posts': 0,
//   'profile-member-video': 0,
//   'profile-member-works': 0,
//   'profile-member-chat': 0,
//   'tabbarscrollamount': 0
// }

// export var scrollamount2 = {
//   'profile-general-posts2': 0,
//   'profile-general-video2': 0,
//   'profile-general-works2': 0,
//   'profile-general-chat2': 0,
//   'profile-member-posts2': 0,
//   'profile-member-video2': 0,
//   'profile-member-works2': 0,
//   'profile-member-chat2': 0,
//   'tabbarscrollamount': 0
// }

// var lastVisible = {
//   'profile-general-posts': null,
//   'profile-general-video': null,
//   'profile-general-works': null,
//   'profile-general-chat': null,
//   'profile-member-posts': null,
//   'profile-member-video': null,
//   'profile-member-works': null,
//   'profile-member-chat': null,
// }
// var lastVisible2 = {
//   'profile-general-posts2': null,
//   'profile-general-video2': null,
//   'profile-general-works2': null,
//   'profile-general-chat2': null,
//   'profile-member-posts2': null,
//   'profile-member-video2': null,
//   'profile-member-works2': null,
//   'profile-member-chat2': null,
// }
// const limitNumber = 5;
// var hasMoreData = {
//   'profile-general-posts': true,
//   'profile-general-video': true,
//   'profile-general-works': true,
//   'profile-general-chat': true,
//   'profile-member-posts': true,
//   'profile-member-video': true,
//   'profile-member-works': true,
//   'profile-member-chat': true,
// }
// var isFetching = {
//   'profile-general-posts': false,
//   'profile-general-video': false,
//   'profile-general-works': false,
//   'profile-general-chat': false,
//   'profile-member-posts': false,
//   'profile-member-video': false,
//   'profile-member-works': false,
//   'profile-member-chat': false,
// }
// var hasMoreData2 = {
//   'profile-general-posts2': true,
//   'profile-general-video2': true,
//   'profile-general-works2': true,
//   'profile-general-chat2': true,
//   'profile-member-posts2': true,
//   'profile-member-video2': true,
//   'profile-member-works2': true,
//   'profile-member-chat2': true,
// }

// var isFetching2 = {
//   'profile-general-posts2': false,
//   'profile-general-video2': false,
//   'profile-general-works2': false,
//   'profile-general-chat2': false,
//   'profile-member-posts2': false,
//   'profile-member-video2': false,
//   'profile-member-works2': false,
//   'profile-member-chat2': false,
// }

// function elementExists(element) {
//   return element !== null && element !== undefined;
// }

// export function inittopbutton(contentId, uid, IDs, selectedElement, tabbar, isfirstdic) {
//   var contentToShow = document.getElementById(contentId);
//   var topview = document.createElement('div');
//   topview.classList.add('topview');

//   var allowleft2 = document.createElement('img');
//   allowleft2.classList.add('arrow-left2');
//   allowleft2.id = 'arrow-left2';
//   allowleft2.src = "img/arrow-left.svg";
//   const content = document.querySelector('.before');
//   allowleft2.removeEventListener("click", handleClick);
//   allowleft2.addEventListener("click", handleClick);
//   function handleClick() {
//       showContent(content.id);
//   }
//   // 「一般」ボタンの作成
//   var generalButton = document.createElement('button');
//   generalButton.classList.add('topbutton');
//   generalButton.textContent = "一般"
//   generalButton.style.color = '#539eff';

//   // 「会員」ボタンの作成
//   var memberButton = document.createElement('button');
//   memberButton.classList.add('topbutton');
//   memberButton.textContent = '会員';
//   memberButton.style.color = 'white';



//   generalButton.addEventListener('click', function () {
//     var tabbar1 = document.getElementById(tabbar[0]);
//     var tabbar2 = document.getElementById(tabbar[1]);
//     tabbar1.classList.remove('hidden');
//     tabbar2.classList.add('hidden');
//     var tabbarelemet = document.getElementById(selectedElement[0]);
//     tabbarelemet.click();
//     generalButton.style.color = '#539eff';
//     memberButton.style.color = 'white';
//     changetable(contentId, '1', uid, IDs, selectedElement, isfirstdic);

//   });

//   // 「会員」ボタンのクリックイベントリスナーを追加
//   memberButton.addEventListener('click', function () {
//     var tabbar1 = document.getElementById(tabbar[0]);
//     var tabbar2 = document.getElementById(tabbar[1]);
//     tabbar1.classList.add('hidden');
//     tabbar2.classList.remove('hidden');
//     var tabbarelemet = document.getElementById(selectedElement[1]);
//     tabbarelemet.click();
//     generalButton.style.color = 'white';
//     memberButton.style.color = '#539eff';
//     changetable(contentId, '2', uid, IDs, selectedElement, isfirstdic);

//   });

//   // ボタンのスタイル設定
//   generalButton.style.marginRight = '10px'; // 右側にスペースを追加
//   memberButton.style.marginRight = '10px'; // 右側にスペースを追加

//   // topview 要素にボタンを追加
//   topview.appendChild(allowleft2);
//   topview.appendChild(generalButton);
//   topview.appendChild(memberButton);

//   // body 要素に topview を追加
//   contentToShow.appendChild(topview);

// }

// export function initheaderview(contentId, headerIDs, uid) {

//   var contentToShow = document.getElementById(contentId);


//   var headerview = document.createElement('div');
//   headerview.classList.add('header');


//   var newProfileImage = document.createElement('img');
//   // newProfileImage.classList.add('profile-image-header');
//   newProfileImage.id = headerIDs[0];
//   newProfileImage.src = '../img/person-fill.svg';

//   var newProfileName = document.createElement('div');
//   // newProfileName.classList.add('profile-name-header');
//   newProfileName.id = headerIDs[1];

//   var newProfiletext = document.createElement('div');
//   // newProfiletext.classList.add('profile-text-header');
//   newProfiletext.id = headerIDs[2];

//   var newProfilefollower = document.createElement('div');
//   newProfilefollower.style.fontFamily = 'Noto Serif JP, sans-serif';

//   // newProfilefollower.classList.add('profile-follower-header');
//   newProfilefollower.id = headerIDs[3]
//   newProfilefollower.textContent = "  フォロワー";

//   headerview.appendChild(newProfileImage);
//   headerview.appendChild(newProfileName);
//   headerview.appendChild(newProfiletext);
//   headerview.appendChild(newProfilefollower);

//   if(uid === auth.currentUser.uid){
//     var newProfilemember = document.createElement('div');
//     newProfilemember.style.fontFamily = 'Noto Serif JP, sans-serif';
//     newProfilemember.id = 'profile-member-header';
//     newProfilemember.textContent = "  メンバー";
//     headerview.appendChild(newProfilemember);
//   }

//   contentToShow.appendChild(headerview);

//   if (auth.currentUser.uid == uid) {
//     var edit = document.createElement('div');
//     edit.textContent = "編集";
//     edit.classList.add('edit_share');
//     var share = document.createElement('div');
//     share.textContent = "共有";
//     share.classList.add('edit_share');
//     var content = document.createElement('div');
//     content.classList.add("edit_share_content");
//     content.appendChild(share);
//     content.appendChild(edit);
//     headerview.appendChild(content);
//     edit.addEventListener('click', function (event) {
//       updateedit(uid);
//     });
//     share.addEventListener('click', function (event) {
//       updateshare(uid);
//       alert('urlがコピーされました');
//     });
//   } else {
//     var follow = document.createElement('div');
//     follow.textContent = "フォローする";
//     follow.classList.add('follow_owner');
//     var owner = document.createElement('div');
//     owner.textContent = "会員登録する";
//     owner.classList.add('follow_owner');
//     var content = document.createElement('div');
//     content.classList.add("follow_owner_content");
//     content.appendChild(follow);
//     content.appendChild(owner);
//     headerview.appendChild(content);
//     follow.addEventListener('click', function (event) {
//       updatefollow(uid, follow);
//     });
//     owner.addEventListener('click', function (event) {
//       updateowner(uid, owner);
//     });
//     const Ref = doc(collection(db, "users", auth.currentUser.uid, "follow"), "follow");
//     const Ref2 = doc(collection(db, "users", auth.currentUser.uid, "owner"), uid);

//     getDoc(Ref)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists() && docSnapshot.data()[uid] === true) {
//           follow.textContent = "フォロー中";
//         } else {
//           follow.textContent = "フォローする";
//         }
//       });
//       if(ismember){
//         owner.textContent = "会員登録中";
//       }
//   }
//   const squares = document.querySelectorAll('.square');
//   squares.forEach(square => {
//       square.addEventListener('click', () => {
//           squares.forEach(sq => sq.classList.remove('selected'));
//           square.classList.add('selected');
//       });
//   });
// }

// function updateedit(uid) {
//   const overlay_profile = document.getElementById('overlay_profile1-2');
//   overlay_profile.classList.remove('hidden');
//   const edit2 = document.getElementById('edit');
//   edit2.classList.remove('hidden');
// }

// function updateshare(uid) {
//   const element = document.createElement('input');
//   element.value = "https://oshikatsu.tech/main.html?uid=" + uid;
//   document.body.appendChild(element);
//   element.select();
//   document.execCommand('copy');
//   document.body.removeChild(element);
// }

// function updatefollow(uid, element) {
//   const selfuid = auth.currentUser.uid;
//   const Ref = doc(collection(db, "users", selfuid, "follow"), "follow");
//   const Ref2 = doc(collection(db, "users", uid, "follower"), "follower");

//   // 1. 更新処理（Ref）
//   let updatePromise1 = getDoc(Ref)
//     .then((docSnapshot) => {
//       if (docSnapshot.exists()) {
//         if (docSnapshot.data()[uid] === true) {
//           return updateDoc(Ref, { [uid]: false });
//         } else {
//           return updateDoc(Ref, { [uid]: true });
//         }
//       } else {
//         return setDoc(Ref, { [uid]: true });
//       }
//     })
//     .then(() => {
//       if (element) {
//         element.textContent = (element.textContent === "フォロー中") ? "フォローする" : "フォロー中";
//       }
//     })
//     .catch((error) => {
//       console.error("Error updating Ref:", error);
//     });

//   // 2. 更新処理（Ref2）
//   let updatePromise2 = getDoc(Ref2)
//     .then((docSnapshot) => {
//       if (docSnapshot.exists()) {
//         if (docSnapshot.data()[selfuid] === true) {
//           return updateDoc(Ref2, { [selfuid]: false });
//         } else {
//           return updateDoc(Ref2, { [selfuid]: true });
//         }
//       } else {
//         return setDoc(Ref2, { [selfuid]: true });
//       }
//     })
//     .catch((error) => {
//       console.error("Error updating Ref2:", error);
//     });

//   Promise.all([updatePromise1, updatePromise2])
//     .then(() => {
//     })
//     .catch((error) => {
//       console.error("Error updating:", error);
//     });
// }



// function updateowner(uid, element) {
//   const overlay_post = document.getElementById('overlay_profile1-1');
//   overlay_post.classList.remove('hidden');
//   const membership = document.getElementById('membership');
//   membership.classList.remove('hidden');

// }

// export function inittabbar(contentId, uid, IDs, selectedElement, scrollamount, tabbar, isfirstdic) {
//   var contentToShow = document.getElementById(contentId);

//   var navigationbar = document.createElement('nav');

//   var tabbar1 = document.createElement('div');
//   tabbar1.id = tabbar[0];
//   tabbar1.classList.add('tabbar');
//   var tabbar1element1 = document.createElement('button');
//   var tabbar1element2 = document.createElement('button');
//   var tabbar1element3 = document.createElement('button');
//   var tabbar1element4 = document.createElement('button');

//   var tabbar2 = document.createElement('div');
//   tabbar2.id = tabbar[1];
//   tabbar2.classList.add('tabbar');
//   tabbar2.classList.add('hidden');
//   var tabbar2element1 = document.createElement('button');
//   var tabbar2element2 = document.createElement('button');
//   var tabbar2element3 = document.createElement('button');
//   var tabbar2element4 = document.createElement('button');

//   tabbar1element1.classList.add('tabbarelement');
//   tabbar1element2.classList.add('tabbarelement');
//   tabbar1element3.classList.add('tabbarelement');
//   tabbar1element4.classList.add('tabbarelement');
//   tabbar2element1.classList.add('tabbarelement2');
//   tabbar2element2.classList.add('tabbarelement2');
//   tabbar2element3.classList.add('tabbarelement2');
//   tabbar2element4.classList.add('tabbarelement2');

//   tabbar1element1.style.color = '#539eff';
//   tabbar1element2.style.color = 'white';
//   tabbar1element3.style.color = 'white';
//   tabbar1element4.style.color = 'white';
//   tabbar2element1.style.color = '#539eff';
//   tabbar2element2.style.color = 'white';
//   tabbar2element3.style.color = 'white';
//   tabbar2element4.style.color = 'white';

//   tabbar1element1.textContent = "ポスト";
//   tabbar1element2.textContent = "動画";
//   tabbar1element3.textContent = "作品";
//   tabbar1element4.textContent = "チャット";

//   tabbar2element1.textContent = "ポスト";
//   tabbar2element2.textContent = "動画";
//   tabbar2element3.textContent = "作品";
//   tabbar2element4.textContent = "チャット";

//   tabbar1.appendChild(tabbar1element1);
//   tabbar1.appendChild(tabbar1element2);
//   tabbar1.appendChild(tabbar1element3);
//   tabbar1.appendChild(tabbar1element4);
//   tabbar2.appendChild(tabbar2element1);
//   tabbar2.appendChild(tabbar2element2);
//   tabbar2.appendChild(tabbar2element3);
//   tabbar2.appendChild(tabbar2element4);
//   navigationbar.appendChild(tabbar1);
//   navigationbar.appendChild(tabbar2);
//   contentToShow.appendChild(navigationbar);
//   updatetabbar(uid, tabbar1element1, tabbar1element2, tabbar1element3, tabbar1element4, tabbar2element1, tabbar2element2, tabbar2element3, tabbar2element4);


//   var buttons = document.querySelectorAll('.tabbarelement');
//   buttons.forEach(function (button) {
//     button.addEventListener('click', function () {
//       buttons.forEach(function (child) {
//         child.style.color = 'white';
//       });
//       button.style.color = '#539eff';
//       savescroll('1', selectedElement, scrollamount);
//       changeselectelement('1', button, IDs, selectedElement);
//       changetable(contentId, '1', uid, IDs, selectedElement, isfirstdic);
//       changescroll(contentId, '1', IDs, selectedElement, scrollamount);
//     });
//   });

//   var buttons2 = document.querySelectorAll('.tabbarelement2');
//   buttons2.forEach(function (button) {
//     button.addEventListener('click', function () {
//       buttons2.forEach(function (child) {
//         child.style.color = 'white';
//       });
//       button.style.color = '#539eff';
//       savescroll('2', selectedElement, scrollamount);
//       changeselectelement('2', button, IDs, selectedElement);
//       changetable(contentId, '2', uid, IDs, selectedElement, isfirstdic);
//       changescroll(contentId, '2', IDs, selectedElement, scrollamount);
//     });
//   });



//   let nomember5 = document.createElement('div');
//   nomember5.id = 'nomember5';
//   nomember5.classList.add('nomember');
//   nomember5.classList.add('hidden');
//   var nomembertext = document.createElement('div');
//   nomembertext.textContent = '会員のみが利用可能です';
//   nomember5.appendChild(nomembertext);
//   contentToShow.appendChild(nomember5);

// }

// function updatetabbar(uid, tabbar1element1, tabbar1element2, tabbar1element3, tabbar1element4, tabbar2element1, tabbar2element2, tabbar2element3, tabbar2element4) {
//   getUserData(uid).then((data) => {
//     if (data.publicpostnum) {
//       tabbar1element1.textContent = `ポスト(${data.publicpostnum})`
//     } else {
//       tabbar1element1.textContent = `ポスト(0)`
//     }
//     if (data.publicvideopostnum) {
//       tabbar1element2.textContent = `動画(${data.publicvideopostnum})`
//     } else {
//       tabbar1element2.textContent = `動画(0)`
//     }
//     if (data.publicworkspostnum) {
//       tabbar1element3.textContent = `作品(${data.publicworkspostnum})`
//     } else {
//       tabbar1element3.textContent = `作品(0)`
//     }
//     if (data.publicchatnum) {
//       tabbar1element4.textContent = `チャット(${data.publicchatnum})`
//     } else {
//       tabbar1element4.textContent = `チャット(0)`
//     }
//     if (data.memberpostnum) {
//       tabbar2element1.textContent = `ポスト(${data.memberpostnum})`
//     } else {
//       tabbar2element1.textContent = `ポスト(0)`
//     }
//     if (data.membervideopostnum) {
//       tabbar2element2.textContent = `動画(${data.membervideopostnum})`
//     } else {
//       tabbar2element2.textContent = `動画(0)`
//     }
//     if (data.memberworkspostnum) {
//       tabbar2element3.textContent = `作品(${data.memberworkspostnum})`
//     } else {
//       tabbar2element3.textContent = `作品(0)`
//     }
//     if (data.memberchatnum) {
//       tabbar2element4.textContent = `チャット(${data.memberchatnum})`
//     } else {
//       tabbar2element4.textContent = `チャット(0)`
//     }
//   });
// }

// function updateeditprofile(data){
//   const editprofileimg = document.getElementById('editprofileimg');
//   editprofileimg.style.backgroundColor = '#cccccc';
//   if (data.imageurl != "") {
//     editprofileimg.src = data.imageurl;
//     editprofileimg.style.filter = 'invert(0%)';
//     editprofileimg.style.backgroundColor = 'none';
//   }
//   var editnamefield = document.getElementById('editnamefield');
//   var editwhatiamfield = document.getElementById('editwhatiamfield');
//   var editmembertier1 = document.getElementById('editmembertier1');
//   var editmembertier2 = document.getElementById('editmembertier2');
//   var editmembertier3 = document.getElementById('editmembertier3');
//   editnamefield.value = data.name;
//   editwhatiamfield.value = data.whatiam;
//   editmembertier1.value = data.membercoin[0];
//   editmembertier2.value = data.membercoin[1];
//   editmembertier3.value = data.membercoin[2];
// }

// export async function updateheaderview(data, headerIDs,uid = '',ownerdata = null) {

//   var newProfileImage = document.getElementById(headerIDs[0]);
//   var newProfileName = document.getElementById(headerIDs[1]);
//   var newProfiletext = document.getElementById(headerIDs[2]);
//   var newProfilefollower = document.getElementById(headerIDs[3]);
//   if (data.imageurl != "") {
//     newProfileImage.src = data.imageurl;
//     newProfileImage.style.filter = 'invert(0%)';
//   }
//   newProfileName.textContent = data.name;
//   newProfiletext.textContent = data.whatiam;
//   var followerlist = [];
//   const followeruid = uid === '' ? auth.currentUser.uid : uid;
  
//   // フォロワーリストの取得
//   getDoc(doc(collection(db, 'users', followeruid, 'follower'), 'follower'))
//     .then(followerlistSnapshot => {
//       if (followerlistSnapshot.exists()) {
//         const followerlistData = followerlistSnapshot.data();
//         followerlist = Object.keys(followerlistData).filter(key => followerlistData[key] === true);
//       }
//       newProfilefollower.textContent = followerlist.length + "フォロワー";
//     });
  
//     if (uid === '') {
//       var newProfilemember = document.getElementById('profile-member-header');
//       var memberlist = [];
//       getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'member'), 'member'))
//         .then(memberlistSnapshot => {
//           if (memberlistSnapshot.exists()) {
//             const memberlistData = memberlistSnapshot.data();
//             memberlist = Object.keys(memberlistData).filter(key => memberlistData[key] === true);
//           }
//           newProfilemember.textContent = memberlist.length + "メンバー";
//         });
//     }else{
      
//   const membershipprofile = document.getElementById('membershipprofile');
//   membershipprofile.style.backgroundColor = '#cccccc';
//   if (data.imageurl != "") {
//     membershipprofile.src = data.imageurl;
//     membershipprofile.style.filter = 'invert(0%)';
//     membershipprofile.style.backgroundColor = 'none';
//   }else{
//     membershipprofile.src =　'../img/person-fill.svg';
//   }
//   const membershiptopname = document.getElementById('membershiptopname');
//   membershiptopname.textContent = data.name;
//   const membershipname = document.getElementById('membershipname');
//   membershipname.textContent = data.name + 'の会員登録';
//   const membershipdetail = document.getElementById('membershipdetail');
//   membershipdetail.textContent = "コミュニティに参加し、会員限定の特典をゲットしよう！コミュニティの一員となると" + data.name + "の会員限定の投稿欄の閲覧やコミュニティ内限定チャット欄の使用する事ができるようになります。"
//   const squareamout1 = document.getElementById('squareamout1');
//   const squareamout2 = document.getElementById('squareamout2');
//   const squareamout3 = document.getElementById('squareamout3');

//   squareamout1.textContent = '¥' + String(parseInt(data.membercoin[0]*1.04)) + '/月';
//   squareamout2.textContent = '¥' + String(parseInt(data.membercoin[1]*1.04)) + '/月';
//   squareamout3.textContent = '¥' + String(parseInt(data.membercoin[2]*1.04)) + '/月';

//   const membershipbutton = document.getElementById('membershipbutton');
//   const confarmbutton2 = document.getElementById('confarmbutton2');
//   const confarmbutton1 = document.getElementById('confarmbutton1');
//   const confarmbutton5 = document.getElementById('confarmbutton5');
//   const confarmbutton7 = document.getElementById('confarmbutton7');

//   confarmbutton1.addEventListener('click',
//   () => {
//     const overlay_confarm = document.getElementById('overlay_confarm');
//     overlay_confarm.classList.add('hidden');
//   }
//   );
//   confarmbutton5.addEventListener('click',
//   () => {
//     const overlay_confarm3 = document.getElementById('overlay_confarm3');
//     overlay_confarm3.classList.add('hidden');
//   }
//   );
//   confarmbutton7.addEventListener('click',
//   () => {
//     const overlay_confarm4 = document.getElementById('overlay_confarm4');
//     overlay_confarm4.classList.add('hidden');
//   }
//   );
    
//   if (previousListener) {
//     membershipbutton.removeEventListener('click', previousListener);
//   }
//   if (downgradeListener){
//     confarmbutton2.removeEventListener('click', downgradeListener);
//   }
//   const membershipdetail2 = document.getElementById('membershipdetail2');
//   if(ownerdata && ownerdata['subscriptionlebel']){
//     membershipdetail2.textContent = `ステータス : Tier${ownerdata.subscriptionlebel}`
//   }



// // 新しいリスナーを定義
// const newListener = () => {
//     if (uid === '') { return; }
//     if(!auth.currentUser.emailVerified){
//       alert('メールが認証されている必要があります。');
//       const overlay_SignIn = document.getElementById('overlay_SignIn');
//       overlay_SignIn.classList.remove('hidden');
//       return;
//     }
//     const selectedSquare = getSelectedSquare();
//     let lebel = '';
//     let index = null;

//     switch (selectedSquare.id) {
//         case 'square1':
//             lebel = "1";
//             index = 0;
//             break;
//         case 'square2':
//             lebel = "2";
//             index = 1;
//             break;
//         case 'square3':
//             lebel = "3";
//             index = 2;
//             break;
//         default:
//             break;
//     }

//     if (lebel === '') { return; }
//     if (index === null) { return; }
//     if(ownerdata && ownerdata.subscriptionlebel && ownerdata.subscriptionlebel === lebel && (!ownerdata.next || (ownerdata.next && ownerdata.next === lebel))){
//       alert('すでに登録済みです。');
//       return;
//     }
//     if(ownerdata && ownerdata.subscriptionlebel && ownerdata.subscriptionlebel === lebel && ownerdata.next && ownerdata.next < lebel){
//       const overlay_confarm = document.getElementById('overlay_confarm');
//       overlay_confarm.classList.remove('hidden');
//       const comfarmtitle = document.getElementById('comfarmtitle');
//       const confarmbutton2 = document.getElementById('confarmbutton2');
//       comfarmtitle.textContent = 'ダウングレードしたサブスクリプションを元のグレードに戻します。';
//       confarmbutton2.textContent = 'グレードを戻す';
//       return;
//     }
//     if(ownerdata && ownerdata.subscriptionlebel && ownerdata.subscriptionlebel > lebel){
//       const overlay_confarm = document.getElementById('overlay_confarm');
//       overlay_confarm.classList.remove('hidden');
//       const comfarmtitle = document.getElementById('comfarmtitle');
//       const confarmbutton2 = document.getElementById('confarmbutton2');
//       comfarmtitle.textContent = 'サブスクリプションをダウングレードします。次の自動更新から金額が変更されます。';
//       confarmbutton2.textContent = 'ダウングレード';
//       return;
//     }
//     document.getElementById('owneruid').value = uid;
//     document.getElementById('memberuid').value = auth.currentUser.uid;
//     document.getElementById('lebel').value = lebel;
//     document.getElementById('money').value = parseInt(data.membercoin[index]*1.04);
//     document.getElementById('name').value = data.name;
//     document.getElementById('auth').value = auth;
//     document.getElementById('db').value = db;
    
//     document.getElementById('myForm').submit();
// };
// const newListener2 = () => {
//   const selectedSquare = getSelectedSquare();
//   let lebel = '';
//   let index = null;

//   switch (selectedSquare.id) {
//       case 'square1':
//           lebel = "1";
//           index = 0;
//           break;
//       case 'square2':
//           lebel = "2";
//           index = 1;
//           break;
//       case 'square3':
//           lebel = "3";
//           index = 2;
//           break;
//       default:
//           break;
//   }
//   const subscriptionid = ownerdata.subscriptionid;
//   const money = Math.floor(data.membercoin[index]*1.04,);
//   changesubscription(subscriptionid,money,lebel,uid);
//   const overlay_confarm = document.getElementById('overlay_confarm');
//   overlay_confarm.classList.add('hidden');
// }
// downgradeListener = newListener2;
// confarmbutton2.addEventListener('click', newListener2);
// membershipbutton.addEventListener('click', newListener);
// previousListener = newListener;

// }
// }

// async function changesubscription(subscriptionid, money,lebel,uid) {
//   const data = {
//     subscriptionid: subscriptionid,
//     money: money,
//     memberuid: auth.currentUser.uid,
//     lebel: lebel
//   };

//   try {
//     const paymentResponse = await fetch('../square/changesubscription.php', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(data),
//     });

//     if (paymentResponse.ok) {
//       alert('サブスクリプションが変更されました。次の更新から変更されます。');
//       const doc0 = doc(collection(db, "users",auth.currentUser.uid,'owner'), uid);
//       updateDoc(doc0, {'next': lebel });
//     } else {
//       // エラーが発生した場合の処理
//       console.error('Subscription change failed');
//     }
//   } catch (error) {
//     // fetchリクエストが失敗した場合の処理
//     console.error('Error during subscription change:', error);
//   }
// }


// function getSelectedSquare() {
//   const squares = document.querySelectorAll('.square');
//   let selectedSquare = null;
//   squares.forEach(square => {
//       if (square.classList.contains('selected')) {
//           selectedSquare = square;
//       }
//   });
//   return selectedSquare;
// }



// export function getUserData(uid) {
//   const userDocRef = doc(db, 'users', uid);

//   return new Promise((resolve, reject) => {
//     getDoc(userDocRef)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists()) {
//           // ドキュメントが存在する場合、そのデータを取得
//           const userData = docSnapshot.data();
//           resolve(userData);
//         } else {
//           // ドキュメントが存在しない場合
//           console.log('存在しない');
//           reject(new Error('指定されたユーザーのデータは存在しません'));
//         }
//       })
//       .catch((error) => {
//         reject(error);
//       });
//   });
// }

// async function getUsercoinData(uid) {
//   const userDocRef = doc(db, 'users', uid,'coin','coin');

//   return new Promise((resolve, reject) => {
//     getDoc(userDocRef)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists()) {
//           // ドキュメントが存在する場合、そのデータを取得
//           const userData = docSnapshot.data();
//           resolve(userData);
//         } else {
//           // ドキュメントが存在しない場合
//           console.log('存在しない');
//           reject(new Error('指定されたユーザーのデータは存在しません'));
//         }
//       })
//       .catch((error) => {
//         reject(error);
//       });
//   });
// }

// function initcells(contentId, IDs) {
//   var contentToShow = document.getElementById(contentId);
//   let cells = document.createElement('slider');
//   cells.id = IDs[0];
//   cells.classList.add('cells1');
//   contentToShow.appendChild(cells);

//   let cells2 = document.createElement('slider');
//   cells2.id = IDs[1];
//   cells2.classList.add('cells1');
//   cells2.classList.add('hidden');
//   contentToShow.appendChild(cells2);

//   let cells3 = document.createElement('slider');
//   cells3.id = IDs[2];
//   cells3.classList.add('cells1');
//   cells3.classList.add('hidden');
//   contentToShow.appendChild(cells3);

//   let cells4 = document.createElement('slider');
//   cells4.id = IDs[3];
//   cells4.classList.add('cells1');
//   cells4.classList.add('hidden');
//   contentToShow.appendChild(cells4);

//   let cells5 = document.createElement('slider');
//   cells5.id = IDs[4];
//   cells5.classList.add('cells2');
//   cells5.classList.add('hidden');
//   contentToShow.appendChild(cells5);

//   let cells6 = document.createElement('slider');
//   cells6.id = IDs[5];
//   cells6.classList.add('cells2');
//   cells6.classList.add('hidden');
//   contentToShow.appendChild(cells6);

//   let cells7 = document.createElement('slider');
//   cells7.id = IDs[6];
//   cells7.classList.add('cells2');
//   cells7.classList.add('hidden');
//   contentToShow.appendChild(cells7);

//   let cells8 = document.createElement('slider');
//   cells8.id = IDs[7];
//   cells8.classList.add('cells2');
//   cells8.classList.add('hidden');
//   contentToShow.appendChild(cells8);
// }

// // window.addEventListener('scroll', function() {
// // console.log(window.scrollY);
// // });

// //修正必要
// function initscrollamount(scrollamount, tabbar) {
//   const callback = (entries, observer) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         scrollamount['tabbarscrollamount'] = window.scrollY;
//       }
//     });
//   };

//   // Intersection Observerのインスタンス生成
//   const options = {
//     root: null, // ビューポート
//     rootMargin: '-1% 0% -99% 0%', // rootのマージン（top,right,bottom,left）
//     threshold: 0 // しきい値
//   };
//   const observer = new IntersectionObserver(callback, options);

//   // 監視対象の要素
//   const target = document.getElementById(tabbar[0]);
//   observer.observe(target);
// }

// function savescroll(number, selectedElement, scrollamount) {
//   if (number === '1') {
//     scrollamount[selectedElement[0]] = window.scrollY;
//   }
//   if (number === '2') {
//     scrollamount[selectedElement[1]] = window.scrollY;
//   }
// }

// function changescroll(number, IDs, selectedElement, scrollamount) {
//   var smallscroll;
//   var smallscrollbool = false;
//   if (window.scrollY <= scrollamount['tabbarscrollamount']) {
//     smallscroll = window.scrollY;
//     smallscrollbool = true;
//   }

//   if (number === '1') {
//     if (smallscrollbool) {
//       scrollamount[selectedElement[0]] = smallscroll;
//     } else {
//       scrollamount[selectedElement[0]] = Math.max(scrollamount[selectedElement[0]], scrollamount['tabbarscrollamount']);
//     }
//     window.scrollTo(0, scrollamount[selectedElement[0]]);
//     // switch (selectedElement[0]) {
//     //   case IDs[0]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[0]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[0]] = Math.max(scrollamount[selectedElement[0]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[0]]);
//     //     break;
//     //   case IDs[1]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[0]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[0]] = Math.max(scrollamount[selectedElement[0]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[0]]);
//     //     break;
//     //   case IDs[2]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[0]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[0]] = Math.max(scrollamount[selectedElement[0]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[0]]);
//     //     break;
//     //   case IDs[3]:
//     //       if (smallscrollbool) {
//     //         scrollamount[selectedElement[0]] = smallscroll;
//     //       } else {
//     //         scrollamount[selectedElement[0]] = Math.max(scrollamount[selectedElement[0]], scrollamount['tabbarscrollamount']);
//     //       }
//     //       window.scrollTo(0, scrollamount[selectedElement[0]]);
//     //       break;
//     //   default:
//     //     break;
//     // }
//   }
//   if (number === '2') {
//     if (smallscrollbool) {
//       scrollamount[selectedElement[1]] = smallscroll;
//     } else {
//       scrollamount[selectedElement[1]] = Math.max(scrollamount[selectedElement[1]], scrollamount['tabbarscrollamount']);
//     }
//     window.scrollTo(0, scrollamount[selectedElement[1]]);
//     // switch (selectedElement[1]) {
//     //   case IDs[4]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[1]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[1]] = Math.max(scrollamount[selectedElement[1]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[1]]);
//     //     break;
//     //   case IDs[5]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[1]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[1]] = Math.max(scrollamount[selectedElement[1]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[1]]);
//     //     break;
//     //   case IDs[6]:
//     //     if (smallscrollbool) {
//     //       scrollamount[selectedElement[1]] = smallscroll;
//     //     } else {
//     //       scrollamount[selectedElement[1]] = Math.max(scrollamount[selectedElement[1]], scrollamount['tabbarscrollamount']);
//     //     }
//     //     window.scrollTo(0, scrollamount[selectedElement[1]]);
//     //     break;
//     //   case IDs[7]:
//     //       if (smallscrollbool) {
//     //         scrollamount[selectedElement[1]] = smallscroll;
//     //       } else {
//     //         scrollamount[selectedElement[1]] = Math.max(scrollamount[selectedElement[1]], scrollamount['tabbarscrollamount']);
//     //       }
//     //       window.scrollTo(0, scrollamount[selectedElement[1]]);
//     //       break;
//     //   default:
//     //     break;
//     // }
//   }
// }


// function changeselectelement(number, button, IDs, selectedElement) {
//   const buttonText = button.textContent;
//   if (number === '1') {
//     if (buttonText.startsWith('ポスト')) {
//       selectedElement[0] = IDs[0];
//     } else if (buttonText.startsWith('動画')) {
//       selectedElement[0] = IDs[1];
//     } else if (buttonText.startsWith('作品')) {
//       selectedElement[0] = IDs[2];
//     } else if (buttonText.startsWith('チャット')) {
//       selectedElement[0] = IDs[3];
//     }

//   }
//   if (number === '2') {
//     if (buttonText.startsWith('ポスト')) {
//       selectedElement[1] = IDs[4];
//     } else if (buttonText.startsWith('動画')) {
//       selectedElement[1] = IDs[5];
//     } else if (buttonText.startsWith('作品')) {
//       selectedElement[1] = IDs[6];
//     } else if (buttonText.startsWith('チャット')) {
//       selectedElement[1] = IDs[7];
//     }
//   }
// }

// function changetable(contentId, number, uid, IDs, selectedElement, isfirstdic) {
//   const contents = document.querySelectorAll('.cells1');
//   contents.forEach(content => {
//     content.classList.add('hidden');
//   });
//   const contents2 = document.querySelectorAll('.cells2');
//   contents2.forEach(content => {
//     content.classList.add('hidden');
//   });
//   let nomember5 = document.getElementById('nomember5');
//   if (number === '1') {
//     nomember5.classList.add('hidden');
//     switch (selectedElement[0]) {
//       case IDs[0]:
//         let generalposts = document.getElementById(selectedElement[0]);
//         generalposts.classList.remove('hidden');
//         break;
//       case IDs[1]:
//         let generalvideo = document.getElementById(selectedElement[0]);
//         generalvideo.classList.remove('hidden');
//         if (isfirstdic[selectedElement[0]]) {
//           var collectionRef = collection(db, 'users', uid, 'movie');
//           getUserData(uid).then((data) => {
//             showPostData(collectionRef, contentId, selectedElement[0], data, 'video', uid);
//           });
//           isfirstdic[selectedElement[0]] = false;
//         }
//         break;
//       case IDs[2]:
//         let generalworks = document.getElementById(selectedElement[0]);
//         generalworks.classList.remove('hidden');
//         if (isfirstdic[selectedElement[0]]) {
//           var collectionRef = collection(db, 'users', uid, 'works');
//           getUserData(uid).then((data) => {
//             showPostData(collectionRef, contentId, selectedElement[0], data, 'works', uid);
//           });
//           isfirstdic[selectedElement[0]] = false;
//         }
//         break;
//       case IDs[3]:
//         let generalchat = document.getElementById(selectedElement[0]);
//         generalchat.classList.remove('hidden');
//         if (isfirstdic[selectedElement[0]]) {
//           var collectionRef = collection(db, 'users', uid, 'chat');
//           getUserData(auth.currentUser.uid).then((data) => {
//             initprofilechat2(collectionRef, selectedElement[0], data, uid, 'general');
//             getUserData(uid).then((data) => {
//               showPostData(collectionRef, contentId, selectedElement[0], data, 'chat', uid);
//             });
//           });
//           isfirstdic[selectedElement[0]] = false;
//         }
//         break;
//       default:
//         break;
//     }
//   }
//   if (number === '2') {
//     switch (selectedElement[1]) {
//       case IDs[4]:
//         let memberposts = document.getElementById(selectedElement[1]);
//         memberposts.classList.remove('hidden');
//         if (ismember || uid === auth.currentUser.uid){
//           nomember5.classList.add('hidden');
//           if (isfirstdic[selectedElement[1]]) {
//             var collectionRef = collection(db, 'users', uid, 'composts');
//             getUserData(uid).then((data) => {

//               showPostData(collectionRef, contentId, selectedElement[1], data, 'posts', uid);
//             });
//             isfirstdic[selectedElement[1]] = false;
//           }
//         }else{
//           nomember5.classList.remove('hidden');
//         }
//         break;
//       case IDs[5]:
//         let membervideo = document.getElementById(selectedElement[1]);
//         membervideo.classList.remove('hidden');
//         nomember5.classList.add('hidden');
//         if (isfirstdic[selectedElement[1]]) {
//           var collectionRef = collection(db, 'users', uid, 'commovie');
//           getUserData(uid).then((data) => {
//             showPostData(collectionRef, contentId, selectedElement[1], data, 'video', uid);
//           });
//           isfirstdic[selectedElement[1]] = false;
//         }
//         break;
//       case IDs[6]:
//         let memberworks = document.getElementById(selectedElement[1]);
//         memberworks.classList.remove('hidden');
//         nomember5.classList.add('hidden');
//         if (isfirstdic[selectedElement[1]]) {
//           var collectionRef = collection(db, 'users', uid, 'comworks');
//           getUserData(uid).then((data) => {
//             showPostData(collectionRef, contentId, selectedElement[1], data, 'works', uid);
//           });
//           isfirstdic[selectedElement[1]] = false;
//         }
//         break;
//       case IDs[7]:
//         let memberchat = document.getElementById(selectedElement[1]);
//         memberchat.classList.remove('hidden');
//         if (ismember || uid === auth.currentUser.uid) {
//           nomember5.classList.add('hidden');
//           if (isfirstdic[selectedElement[1]]) {
//             var collectionRef = collection(db, 'users', uid, 'comchat');
//             getUserData(auth.currentUser.uid).then((data) => {
//               initprofilechat2(collectionRef, selectedElement[1], data, uid, 'member');
//               getUserData(uid).then((data) => {
//                 showPostData(collectionRef, contentId, selectedElement[1], data, 'chat', uid);
//               });
//             });
//             isfirstdic[selectedElement[1]] = false;
//           }
//         }else{
//           nomember5.classList.remove('hidden');
//         }
//         break;
//       default:
//         break;
//     }
//   }
// }


// function showPostData(Ref, contentId, cellsId, userdata, type, uid) {
//   fetchData(Ref, cellsId, uid, userdata, purchaselist, contentId);
//   const cells = document.getElementById(cellsId);
//   window.addEventListener('scroll', function () {
//     if (!cells.classList.contains("hidden")) {
//       const scrollHeight = document.documentElement.scrollHeight;
//       const clientHeight = window.innerHeight;
//       const scrollTop = document.documentElement.scrollTop;
//       if (scrollHeight - clientHeight <= scrollTop + 1) {
//         fetchData(Ref, cellsId, uid, userdata, purchaselist, contentId);
//       }
//     }
//   });
// }

// function fetchData(Ref, cellsId, uid, userdata, purchaselist, contentId) {
//   let querys;
//   if (uid === auth.currentUser.uid) {
//     if (isFetching[cellsId] || !hasMoreData[cellsId]) { return };
//     isFetching[cellsId] = true;
//     if (lastVisible[cellsId]) {
//       querys = query(Ref, orderBy('date', 'desc'), startAfter(lastVisible[cellsId]), limit(limitNumber));
//     } else {
//       querys = query(Ref, orderBy('date', 'desc'), limit(limitNumber));
//     }
//   } else {
//     if (isFetching2[cellsId] || !hasMoreData2[cellsId]) { return };
//     isFetching2[cellsId] = true;
//     if (lastVisible2[cellsId]) {
//       querys = query(Ref, orderBy('date', 'desc'), startAfter(lastVisible2[cellsId]), limit(limitNumber));
//     } else {
//       querys = query(Ref, orderBy('date', 'desc'), limit(limitNumber));
//     }
//   }

//   getDocs(querys)
//     .then((querySnapshot) => {
//       let cells = document.getElementById(cellsId);
//       querySnapshot.forEach((doc) => {
//         var data = doc.data();
//         var newCell = document.createElement('div');
//         newCell.classList.add('cell');
//         newCell.addEventListener('click', function (event) {
//           if (data.release === 'member' && !ismember) {
//             alert("会員のみが利用可能です");
//             return;
//           }
//           if (!event.target.closest('video')) {
//             event.stopPropagation();
//             var type = data.type;
//             var type0 = "";
//             if (data.release === "general") {
//               switch (type) {
//                 case "post":
//                   type0 = "posts";
//                   break;
//                 case "work":
//                   type0 = "works";
//                   break;
//                 case "video":
//                   type0 = "movie";
//                   break;
//                 case "chat":
//                   type0 = "chat";
//                   break;
//                 default:
//                   break;
//               }
//             } else {
//               switch (type) {
//                 case "post":
//                   type0 = "composts";
//                   break;
//                 case "work":
//                   type0 = "comworks";
//                   break;
//                 case "video":
//                   type0 = "commovie";
//                   break;
//                 case "chat":
//                   type0 = "comchat";
//                   break;
//                 default:
//                   break;
//               }
//             }
//             showContent('content7');
//             updatereply(data, data.uid, type0, doc.id, contentId);
//           }
//         });
//         var newProfileImage = document.createElement('img');
//         newProfileImage.classList.add('profile-image');
//         newProfileImage.src = '../img/person-fill.svg';

//         var newProfileName = document.createElement('div');
//         newProfileName.classList.add('profile-name');
//         newProfileName.textContent = userdata.name;

//         getUserData(data.uid).then((userdata) => {
//           if (isURLUseful(userdata.imageurl)) {
//             newProfileImage.src = userdata.imageurl;
//           }
//           newProfileName.textContent = userdata.name;
//         });

//         var newPostText = document.createElement('div');
//         newPostText.classList.add('posttext');
//         if (data.posttext !== null) {
//           newPostText.textContent = data.posttext;
//         } else {
//           newPostText.textContent = "";
//         }

//         var newdetailImage = document.createElement('img');
//         newdetailImage.classList.add('detail-image');
//         newdetailImage.src = '../img/dots.svg';
//         if (data.uid === auth.currentUser.uid) {
//           detailBUttonTapped(newdetailImage, data, doc.id, uid, data.type, data.release, newCell);
//         } else {
//           detailBUttonTapped2(newdetailImage, data, doc.id, data.uid, data.type, data.release);
//         }

//         // 新しい要素を配置します
//         newCell.appendChild(newProfileImage);
//         newCell.appendChild(newProfileName);
//         newCell.appendChild(newPostText);
//         newCell.appendChild(newdetailImage);
//         switch (data.type) {
//           case "post":
//             addScrollView(data, newCell);
//             break;
//           case "video":
//             addVideoView(data, newCell, doc.id);
//             break;
//           case "work":
//             addWorksView(data, newCell, doc.id);
//             break;
//           case "chat":
//             addScrollView(data, newCell);
//             break;
//           default:
//         }
//         addbottom(doc, data, newCell, cellsId, purchaselist);
//         cells.appendChild(newCell);
//       });

//       if (querySnapshot.docs.length > 0) {
//         if (uid === auth.currentUser.uid) {
//           lastVisible[cellsId] = querySnapshot.docs[querySnapshot.docs.length - 1];

//         } else {
//           lastVisible2[cellsId] = querySnapshot.docs[querySnapshot.docs.length - 1];
//         }
//       } else {
//         if (uid === auth.currentUser.uid) {
//           hasMoreData[cellsId] = false;
//         } else {
//           hasMoreData2[cellsId] = false;
//         }

//       }

//       if (uid === auth.currentUser.uid) {
//         isFetching[cellsId] = false;
//       } else {
//         isFetching2[cellsId] = false;
//       }

//     })
//     .catch((error) => {
//       console.log("データの取得に失敗しました: ", error);
//       if (uid === auth.currentUser.uid) {
//         isFetching[cellsId] = false;
//       } else {
//         isFetching2[cellsId] = false;
//       }
//     });
// }




// export function setDocuments(documents, tablename, goreply = true, session = false, insertfirst = false, reply = false, rootuid = '', roottype = '', root = '',owneruid = '') {
//   return new Promise((resolve, reject) => {
//     var table = document.getElementById(tablename);
//     documents.forEach(doc => {

//       var data = session ? doc : doc.data();
//       var newCell = document.createElement('div');
//       newCell.classList.add('cell');
//       newCell.addEventListener('click', function (event) {
//         if (data.release === 'member' && !ismember) {
//           alert("会員のみが利用可能です");
//           return;
//         }
//         if (!event.target.closest('video')) {
//           event.stopPropagation();
//           if (goreply) {
//             var type = data.type;
//             var type0 = "";
//             if (data.release === "general") {
//               switch (type) {
//                 case "post":
//                   type0 = "posts";
//                   break;
//                 case "work":
//                   type0 = "works";
//                   break;
//                 case "video":
//                   type0 = "movie";
//                   break;
//                 case "chat":
//                   type0 = "chat";
//                   break;
//                 default:
//                   break;
//               }
//             } else {
//               switch (type) {
//                 case "post":
//                   type0 = "composts";
//                   break;
//                 case "work":
//                   type0 = "comworks";
//                   break;
//                 case "video":
//                   type0 = "commovie";
//                 case "chat":
//                   type0 = "comchat";
//                   break;
//                 default:
//                   break;
//               }
//             }
//             // window.location.href = `https://identitysmallcommunity.com/reply.html?uid=${data.uid}?type=${type0}?docid=${data.id}`;
//             showContent('content7');
//             const parentElementId = table.parentNode.id;
//             updatereply(data, data.uid, type0, doc.id, parentElementId);
//           }
//         }
//       })

//       var newProfileImage = document.createElement('img');
//       newProfileImage.classList.add('profile-image');
//       newProfileImage.src = '../img/person-fill.svg';
//       newProfileImage.addEventListener('click', function (event) {
//         event.stopPropagation();
//         showContent('content6');
//         initprofile2(data.uid);
//       });

//       var newProfileName = document.createElement('div');
//       newProfileName.classList.add('profile-name');

//       var newdetailImage = document.createElement('img');
//       newdetailImage.classList.add('detail-image');
//       newdetailImage.src = '../img/dots.svg';
//       if (data.uid === auth.currentUser.uid) {
//         const topuid = owneruid === '' ? data.uid : owneruid;
//         detailBUttonTapped(newdetailImage, data, doc.id, topuid, data.type, data.release, newCell, reply, rootuid, roottype, root);
//       } else {
//         detailBUttonTapped2(newdetailImage, data, doc.id, data.uid, data.type, data.release, reply, rootuid, roottype, root);
//       }
//       var newPostText = document.createElement('div');
//       newPostText.classList.add('posttext');
//       if (data.posttext !== null) {
//         newPostText.textContent = data.posttext;
//       } else {
//         newPostText.textContent = "";
//       }
//       getUserData(data.uid).then((userdata) => {
//         if (isURLUseful(userdata.imageurl)) {
//           newProfileImage.src = userdata.imageurl;
//         }
//         newProfileName.textContent = userdata.name;
//       });

//       // 新しい要素を配置します
//       newCell.appendChild(newProfileImage);
//       newCell.appendChild(newProfileName);
//       newCell.appendChild(newPostText);
//       newCell.appendChild(newdetailImage);
//       switch (data.type) {
//         case "post":
//           addScrollView(data, newCell);
//           break;
//         case "video":
//           addVideoView(data, newCell, doc.id);
//           break;
//         case "work":
//           addWorksView(data, newCell, doc.id);
//           break;
//         default:
//       }
//       addbottom(doc, data, newCell, "")
//       if (insertfirst) {
//         table.insertBefore(newCell, table.firstChild);
//       } else {
//         if (owneruid !== '' && table.children.length >= 1) {
//           table.insertBefore(newCell, table.children[1]);
//         }else{
//           table.appendChild(newCell);
//         }
//       }
//     });
//     // homeDocuments関数の実行完了を通知
//     resolve();
//   });
// }

// function addScrollView(data, newCell) {
//   if (hasUrlKey(data)) {
//     var newScrollView = document.createElement('div');
//     newScrollView.classList.add('scroll-view');
//     newCell.appendChild(newScrollView);

//     if (isImageUrlPresent(data)) {
//       addImagesToScrollView(data, newScrollView);
//       autoscroll(newScrollView);
//       initpaging(newCell, newScrollView);

//     } else if (isMovieUrlPresent(data)) {
//       addVideo(data, newScrollView);
//     }
//   }
// }

// function addVideoView(data, newCell,docid) {
//   var newVideoView = document.createElement('img');
//   newVideoView.classList.add('video');
//   newVideoView.src = data.thumbnail;
//   newCell.appendChild(newVideoView);

//   newVideoView.addEventListener('click', async function (event) {
//     event.stopPropagation();
//     if (data.release === 'member' && !ismember) {
//       alert("会員のみが利用可能です");
//       return;
//     }
//     if(purchaselist.includes(docid) || parseInt(data.coin) === 0){
//     // if(purchaselist.includes(docid)){
//       event.stopPropagation();
//       var overlay = document.getElementById('overlay_video');
//       overlay.classList.remove('hidden');
//       var overlaycontent = document.getElementById('videoplayer');
//       overlaycontent.classList.remove('hidden');
//       overlaycontent.src = data.movieurl;
//     }else{
//       const overlay_confarm3 = document.getElementById('overlay_confarm3');
//       overlay_confarm3.classList.remove('hidden');
//       const confarmbutton6 = document.getElementById('confarmbutton6');
//       const comfarmthumbnail3 = document.getElementById('comfarmthumbnail3');
//       comfarmthumbnail3.src = data.thumbnail;
//       const comfarmtitle3 = document.getElementById('comfarmtitle3');
//       comfarmtitle3.textContent = data.posttext;
//       const comfarmdetail3_1 = document.getElementById('comfarmdetail3-1');
//       const comfarmdetail3_2 = document.getElementById('comfarmdetail3-2');
//       const comfarmdetail3_3 = document.getElementById('comfarmdetail3-3');
//       comfarmdetail3_1.textContent = '購入に必要なコイン : '+ data.coin +'coin';
//       const selfdata = await getUsercoinData(auth.currentUser.uid);
//       comfarmdetail3_2.textContent = '保有コイン : ' + selfdata.coin +'coin';
//       if(data.coin > selfdata.coin){
//         comfarmdetail3_3.classList.remove('hidden');
//         comfarmdetail3_3.textContent = (data.coin - selfdata.coin) +'coin足りません';
//       }else{
//         comfarmdetail3_3.classList.add('hidden');
//       }

//       if (purchaselistener){
//           confarmbutton6.removeEventListener('click', purchaselistener);
//       }

//       let newListener = () => {};
//       newListener = () => {
//         console.log(data.coin , selfdata.coin);
//         if(data.coin <= selfdata.coin){
//           const confirmed = window.confirm("こちらの商品を購入しますか？");
//           if (confirmed) {
//             purchaseitem(data, docid,data.coin);
//             const overlay_confarm3 = document.getElementById('overlay_confarm3');
//             overlay_confarm3.classList.add('hidden');
//           }
//         }else{
//           const allowleft3 = document.getElementById('arrow-left3');
//           if(allowleft3){
//             const content = document.querySelector('.before2');
//             allowleft3.removeEventListener("click", handleClick);
//             allowleft3.addEventListener("click", handleClick);
//             function handleClick() {
//                 showContent(content.id);
//             }
//           }
//           const overlay_confarm3 = document.getElementById('overlay_confarm3');
//           overlay_confarm3.classList.add('hidden');
//           showContent('content4');
//           const content4top = document.getElementById('content4top');
//           content4top.classList.remove('hidden');
//         }
//       }
//       purchaselistener = newListener;
//       confarmbutton6.addEventListener('click', newListener);
//     }


//   });
// }

// function addWorksView(data, newCell, docid){
//   var newWorksView = document.createElement('img');
//   newWorksView.classList.add('works');
//   newWorksView.src = data.thumbnail;
//   newCell.appendChild(newWorksView);
//   newWorksView.addEventListener('click', async function (event) {
//     event.stopPropagation();
//     if (data.release === 'member' && !ismember) {
//       alert("会員のみが利用可能です");
//       return;
//     }
//     if(purchaselist.includes(docid) || parseInt(data.coin) === 0){
//       var overlay = document.getElementById('overlay_works');
//       overlay.classList.remove('hidden');
//       var overlaycontent = document.getElementById('worksscroll');
//       overlaycontent.classList = [];
//       document.body.classList.add('no-scroll');
//       switch (data.direction) {
//         case "uptodown":
//           overlaycontent.classList.add('scroll-view-down');
//           break;
//         case "righttoleft":
//           overlaycontent.classList.add('scroll-view-left');
//           break;
//         case "lefttoright":
//           overlaycontent.classList.add('scroll-view');
//           break;
//         default:
//           overlaycontent.classList.add('scroll-view');
//           break;
//       }
//       addImagesToScrollView(data, overlaycontent)
//     }else{
//       const overlay_confarm4 = document.getElementById('overlay_confarm4');
//       overlay_confarm4.classList.remove('hidden');
//       const confarmbutton8 = document.getElementById('confarmbutton8');
//       const comfarmthumbnail4 = document.getElementById('comfarmthumbnail4');
//       comfarmthumbnail4.src = data.thumbnail;
//       const comfarmtitle4 = document.getElementById('comfarmtitle4');
//       comfarmtitle4.textContent = data.posttext;
//       const comfarmdetail4_1 = document.getElementById('comfarmdetail4-1');
//       const comfarmdetail4_2 = document.getElementById('comfarmdetail4-2');
//       const comfarmdetail4_3 = document.getElementById('comfarmdetail4-3');
//       comfarmdetail4_1.textContent = '購入に必要なコイン : '+ data.coin +'coin';
//       const selfdata = await getUsercoinData(auth.currentUser.uid);
//       comfarmdetail4_2.textContent = '保有コイン : ' + selfdata.coin +'coin';
//       if(data.coin > selfdata.coin){
//         comfarmdetail4_3.classList.remove('hidden');
//         comfarmdetail4_3.textContent = (data.coin - selfdata.coin) +'coin足りません';
//       }else{
//         comfarmdetail4_3.classList.add('hidden');
//       }

//       if (purchaselistener2){
//           confarmbutton8.removeEventListener('click', purchaselistener2);
//       }

//       let newListener = () => {};
//       newListener = () => {
//         console.log(data.coin , selfdata.coin);
//         if(data.coin <= selfdata.coin){
//           const confirmed = window.confirm("こちらの商品を購入しますか？");
//           if (confirmed) {
//             purchaseitem(data, docid,data.coin);
//             const overlay_confarm4 = document.getElementById('overlay_confarm4');
//             overlay_confarm4.classList.add('hidden');
//           }
//         }else{
//           const allowleft3 = document.getElementById('arrow-left3');
//           if(allowleft3){
//             const content = document.querySelector('.before2');
//             allowleft3.removeEventListener("click", handleClick);
//             allowleft3.addEventListener("click", handleClick);
//             function handleClick() {
//                 showContent(content.id);
//             }
//           }
//           const overlay_confarm4 = document.getElementById('overlay_confarm4');
//           overlay_confarm4.classList.add('hidden');
//           showContent('content4');
//           const content4top = document.getElementById('content4top');
//           content4top.classList.remove('hidden');
//         }
//       }
//       purchaselistener2 = newListener;
//       confarmbutton8.addEventListener('click', newListener);
//     }

//   });
// }

// function purchaseitem(data, docid,purchasecoin) {
//   const Ref = doc(collection(db, 'users', auth.currentUser.uid, 'purchase'), docid);
//   getDoc(Ref).then((doc) => {
//     if (doc.exists()) {
//     } else {
//       setDoc(Ref, data)
//       .then(() => {
//         updatebypurchase(data, docid,purchasecoin)
//       })
//       .catch((error) => {
//       });
//     }
//   }).catch((error) => {
//   });
// }

// function updatebypurchase(data,docid,purchasecoin){
//   var type0 = '';
//   var typeasja = '';
//   if(data.type === 'work'){
//     typeasja = '作品';
//     if(data.release === 'general'){
//       type0 = 'works';
//     }else{
//       type0 = 'comworks';
//     }
//   }else if(data.type === 'video'){
//     typeasja = '動画';
//     if(data.release === 'work'){
//       type0 = 'video';
//     }else{
//       type0 = 'comvideo';
//     }
//   }
//   purchaselist.push(docid);
//   const Ref = doc(collection(db, 'users', data.uid, type0), docid);
//   const coinRef = doc(collection(db, 'users', auth.currentUser.uid, 'coin'), 'coin');
//   const historyRef = collection(db, 'users', auth.currentUser.uid, 'history');
//   const profithistoryRef = collection(db, 'users', data.uid, 'profithistory');
//   const profitRef = doc(collection(db, 'users', data.uid, 'profit'), 'profit');
//   const purchaseRef2 = doc(collection(db, 'users', auth.currentUser.uid, 'purchase'), 'purchase');

//   getDoc(Ref).then((doc) => {
//     console.log(doc.data().bought,doc.data().score);
//     updateDoc(Ref, { 'bought': doc.data().bought + 1,"score":doc.data().score + 1});
//   });
//   getDoc(coinRef).then((doc) => {
//     updateDoc(coinRef, { 'coin': doc.data().coin - parseInt(purchasecoin)});
//   });
//   getDoc(profitRef).then((doc) => {
//     console.log(doc.data().profit,parseInt(purchasecoin)*0.90);
//     updateDoc(profitRef, {'profit': doc.data().profit + parseInt(purchasecoin)*0.90});
//   });
//   addDoc(historyRef, {"date": serverTimestamp(), "coin": -parseInt(purchasecoin), "content": data.posttext + "の" + typeasja + "を購入",'uid':data.uid});
//   setDoc(purchaseRef2, { [docid]: true }, { merge: true});
//   addDoc(profithistoryRef, {"content": auth.currentUser.uid + "が" + data.posttext + "の" + typeasja + "を購入", "date": serverTimestamp(),"profit":parseInt(purchasecoin)*0.90});
//   // console.log(doc.data().profit + purchasecoin*0.90);
//   // console.log(doc.data().profit + purchasecoin*0.90);
//   // console.log(doc.data().profit + purchasecoin*0.90);
// }

// function addbottom(doc, data, newCell, cellsId = "", purchaselist = []) {
//   var bottom = document.createElement('div');
//   bottom.classList.add('bottom');

//   var comment = document.createElement('img');
//   comment.src = "../img/comment.svg";
//   comment.classList.add('comment');
//   comment.addEventListener('click', function (event) {

//   });

//   var commentnum = document.createElement('div');
//   commentnum.classList.add('bottomnum');
//   commentnum.textContent = String(data.comment);


//   var heartnum = document.createElement('div');
//   heartnum.classList.add('bottomnum');

//   var heart = document.createElement('img');
//   heart.classList.add('heart');

//   if (data.likedBy && data.likedBy[auth.currentUser.uid] === true) {
//     heart.src = "../img/heart-fill.svg";
//   } else {
//     heart.src = "../img/heart.svg";
//   }

//   heart.addEventListener('click', function (event) {
//     event.stopPropagation();
//     heartButtonTapped(doc, data, heart, heartnum, cellsId);

//   });


//   heartnum.textContent = String(data.likes);
//   bottom.appendChild(comment);
//   bottom.appendChild(commentnum);
//   bottom.appendChild(heart);
//   bottom.appendChild(heartnum);
//   newCell.appendChild(bottom);


//   if (data.type === 'work' || data.type === 'video') {
//     let cointext = document.createElement('div');
//     let coinimg = document.createElement('img');
//     let checkimg = document.createElement('img');
//     if (data.coin > 0) {
//       cointext.textContent = String(data.coin);
//       coinimg.src = '../img/coin.svg';
//       bottom.appendChild(coinimg);
//       bottom.appendChild(cointext);
//       cointext.classList.add('cointextnocheck');
//       coinimg.classList.add('coinimg');
//       if (purchaselist.includes(doc.id) || data.uid === auth.currentUser.uid) {
//         checkimg.src = '../img/check.png';
//         bottom.appendChild(checkimg);
//         cointext.classList.add('cointextwithcheck');
//         checkimg.classList.add('checkimg');
//       }
//     } else {
//       cointext.textContent = 'FREE';
//       bottom.appendChild(cointext);
//       cointext.classList.add('cointextfree');
//     }
//   }
// }

// function detailBUttonTapped(element, data, docid, uid, type, release, newCell, reply = false, rootuid = '', roottype = '', root = '') {
//   element.addEventListener("click", function (event) {
//     event.stopPropagation();
//     var rect = element.getBoundingClientRect();
//     var choicesDiv = document.getElementById('detailcontainer');
//     choicesDiv.style.left =  rect.left - 100 + "px";
//     choicesDiv.style.top = ((rect.top + window.scrollY) + 10) + "px";
//     choicesDiv.classList.remove('hidden');
//     var deletebutton = document.getElementById('deletebutton');
//     deletebutton.addEventListener("click", function (event) {
//       deletebutton.disabled = true;
//       event.stopPropagation();
//       choicesDiv.classList.add('hidden');
//       const type0 = gettype0(type, release);
//       const postname = getpostname(type, release);
//       const Ref = doc(collection(db, 'users', uid, type0), docid);
//       const Ref2 = doc(collection(db, 'home'), docid);
//       let n = 0;
//       if (reply) {
//         const docRef = doc(collection(db, "users", rootuid, roottype, root, 'reply'), docid);
//         deleteDoc(docRef).then(() => {
//           alert("削除が完了しました。");
//           newCell.parentNode.removeChild(newCell);
//           deletebutton.disabled = false;
//         }).catch((error) => {
//           alert("削除が失敗しました。時間を空けてもう一度お試しください");
//           deletebutton.disabled = false;
//         });
//       } else {
//         getDoc(Ref).then((docSnap) => {
//           if (docSnap.exists()) {
//             const data = docSnap.data();
//             if (data.release === 'member') { n += 1 }
//             deleteDoc(Ref).then(() => {
//               alert("削除が完了しました。");
//               deletebutton.disabled = false;
//               n += 1;
//               newCell.parentNode.removeChild(newCell);
//               if (data.type === 'post' || data.bought === 0 && n === 2) {
//                 Object.values(data).forEach(async (value) => {
//                   if (typeof value === "string" && (value.startsWith("http://") || value.startsWith("https://"))) {
//                     try {
//                       const desertRef = ref(storage, value);
//                       deleteObject(desertRef);
//                     } catch (error) {
//                     }
//                   }
//                 });
//               }
//               const userdoc = doc(collection(db, "users"), uid);
//               getDoc(userdoc)
//                 .then((docSnapshot) => {
//                   if (docSnapshot.exists()) {
//                     const data = docSnapshot.data();
//                     let num = 0;
//                     if (data[postname]) {
//                       num = data[postname];
//                     }
//                     num -= 1;
//                     if(num >= 0){
//                       updateDoc(userdoc, { [postname]: num });
//                     }
//                   }
//                 });
//             }).catch((error) => {
//               alert("削除が失敗しました。時間を空けてもう一度お試しください");
//               deletebutton.disabled = false;
//             });
//             deleteDoc(Ref2).then(() => {
//               n += 1;
//               if (data.type === 'post' || data.bought === 0 && n === 2) {
//                 Object.values(data).forEach(async (value) => {
//                   if (typeof value === "string" && (value.startsWith("http://") || value.startsWith("https://"))) {
//                     try {
//                       const desertRef = ref(storage, value);
//                       deleteObject(desertRef);
//                     } catch (error) {
//                     }
//                   }
//                 });
//               }
//             }).catch((error) => {
//               deletebutton.disabled = false;
//             });
//           }
//         });
//       }
//     });
//   });
// }

// function detailBUttonTapped2(element, data, docid, uid, type, release, reply = false, rootuid = '', roottype = '', root = '') {
//   const uid0 = uid
//   element.addEventListener("click", function (event) {
//     event.stopPropagation();
//     var rect = element.getBoundingClientRect();
//     var choicesDiv = document.getElementById('detailcontainer2');
//     choicesDiv.style.left =  rect.left - 100 + "px";
//     choicesDiv.style.top = ((rect.top + window.scrollY) + 10) + "px";
//     choicesDiv.classList.remove('hidden');
//     var deletebutton2 = document.getElementById('deletebutton2');
//     var deletebutton3 = document.getElementById('deletebutton3');
//     deletebutton2.addEventListener("click", function (event) {
//       event.stopPropagation();
//       choicesDiv.classList.add('hidden');
//       const type0 = gettype0(type, release);
//       const Ref = collection(db, 'report');
//       if (!reply) {
//         addDoc(Ref, {
//           'documentid': docid,
//           'reporteduid': auth.currentUser.uid,
//           'waycollection': type0,
//           'wayuid': uid0
//         }).then(() => {
//           alert("報告が完了しました");

//         }).catch((error) => {
//           alert("報告が失敗しました。時間を空けてもう一度お試しください");
//         });
//       } else {
//         addDoc(Ref, {
//           'documentid': docid,
//           'reporteduid': auth.currentUser.uid,
//           'waycollection': roottype,
//           'wayuid': rootuid,
//           'root': root,
//           'reply': true
//         }).then(() => {
//           alert("報告が完了しました");

//         }).catch((error) => {
//           alert("報告が失敗しました。時間を空けてもう一度お試しください");
//         });
//       }
//     });

//     deletebutton3.addEventListener("click", function (event) {
//       event.stopPropagation();
//       choicesDiv.classList.add('hidden');
//       const type0 = gettype0(type, release);
//       const Ref = doc(collection(db, 'users', auth.currentUser.uid, 'block'), 'block');
//       setDoc(Ref, { [uid0]: true }, { merge: true }).then(() => {
//         alert("ブロックをしました");
//       }).catch((error) => {
//         alert("ブロックが失敗しました。時間を空けてもう一度お試しください");
//       });
//       // getDoc(Ref).then((docSnapshot) => {
//       //   if (docSnapshot.exists()) {
//       //     return updateDoc(Ref, {
//       //       [uid0]: true
//       //     }).then(() => {
//       //       alert("ブロックをしました");
//       //     }).catch((error) => {
//       //       alert("ブロックが失敗しました。時間を空けてもう一度お試しください");
//       //     });
//       //   } else {
//       //     return setDoc(Ref, {
//       //       [uid0]: true
//       //     }).then(() => {
//       //       alert("ブロックをしました");
//       //     }).catch((error) => {
//       //       alert("ブロックが失敗しました。時間を空けてもう一度お試しください");
//       //     });
//       //   }
//       // });
//     });
//   });
// }

// function gettype0(type, release) {
//   var type0 = ''
//   if (release === "general") {
//     switch (type) {
//       case "post":
//         type0 = "posts";
//         break;
//       case "work":
//         type0 = "works";
//         break;
//       case "video":
//         type0 = "movie";
//         break;
//       case "chat":
//         type0 = "chat";
//         break;
//       default:
//         break;
//     }
//   } else {
//     switch (type) {
//       case "post":
//         type0 = "composts";
//         break;
//       case "work":
//         type0 = "comworks";
//         break;
//       case "video":
//         type0 = "commovie";
//         break;
//       case "chat":
//         type0 = "comchat";
//         break;
//       default:
//         break;
//     }
//   }
//   return type0;
// }

// function getpostname(type, release) {
//   var postname = ''
//   if (release === "general") {
//     switch (type) {
//       case "post":
//         postname = "publicpostnum";
//         break;
//       case "work":
//         postname = "publicvideopostnum";
//         break;
//       case "video":
//         postname = "publicworkspostnum";
//         break;
//       case "chat":
//         postname = "publicchatnum";
//         break;
//       default:
//         break;
//     }
//   } else {
//     switch (type) {
//       case "post":
//         postname = "memberpostnum";
//         break;
//       case "work":
//         postname = "membervideopostnum";
//         break;
//       case "video":
//         postname = "memberworkspostnum";
//         break;
//       case "chat":
//         postname = "memberchatnum";
//         break;
//       default:
//         break;
//     }
//   }
//   return postname;
// }



// function heartButtonTapped(Document, data, heart, heartnum, cellsId) {
//   var uid = data.uid;
//   if (heart.src.endsWith("heart.svg")) {
//     heart.src = "../img/heart-fill.svg";
//     heartnum.textContent = parseInt(heartnum.textContent) + 1;
//   } else {
//     heart.src = "../img/heart.svg";
//     heartnum.textContent = parseInt(heartnum.textContent) - 1;
//   }

//   var type = data.type;
//   var type0 = "";
//   if (data.release === "general") {
//     switch (type) {
//       case "post":
//         type0 = "posts";
//         break;
//       case "work":
//         type0 = "works";
//         break;
//       case "video":
//         type0 = "movie";
//         break;
//       default:
//         break;
//     }
//   } else {
//     switch (type) {
//       case "post":
//         type0 = "composts";
//         break;
//       case "work":
//         type0 = "comworks";
//         break;
//       case "video":
//         type0 = "commovie";
//         break;
//       default:
//         break;
//     }
//   }
//   sessionStorage.removeItem("HomeData");
//   sessionStorage.removeItem("homedate");
//   var documentRef = doc(collection(db, 'home'), Document.id);
//   var documentRef2 = doc(collection(db, 'users', uid, type0), Document.id);
//   getDoc(documentRef)
//     .then((docSnapshot) => {
//       if (docSnapshot.exists()) {
//         var newlikes = docSnapshot.data().likes;
//         var likedby = docSnapshot.data().likedBy || {};

//         if (likedby[auth.currentUser.uid] === false || !likedby[auth.currentUser.uid]) {
//           newlikes++;
//           likedby[auth.currentUser.uid] = true;
//         } else {
//           newlikes--;
//           likedby[auth.currentUser.uid] = false;
//         }
//         updateDoc(documentRef, { "likes": newlikes, "likedBy": likedby })
//           .then(() => {
//             console.log("Update successful");
//           })
//           .catch((error) => {
//             console.error("Error updating document: ", error);
//           });
//       }
//     })
//     .catch((error) => {
//       console.log(error);
//     });

//   getDoc(documentRef2)
//     .then((docSnapshot) => {
//       if (docSnapshot.exists()) {
//         var newlikes = docSnapshot.data().likes;
//         var likedby = docSnapshot.data().likedBy || {};

//         if (likedby[auth.currentUser.uid] === false || !likedby[auth.currentUser.uid]) {
//           newlikes++;
//           likedby[auth.currentUser.uid] = true;
//         } else {
//           newlikes--;
//           likedby[auth.currentUser.uid] = false;
//         }
//         // console.log(newlikes,likedby);
//         updateDoc(documentRef2, { "likes": newlikes, "likedBy": likedby })
//           .then(() => {
//             console.log("Update successful");
//           })
//           .catch((error) => {
//             console.error("Error updating document: ", error);
//           });
//       }
//     })
//     .catch((error) => {
//       console.log(error);
//     });

//   if (cellsId !== "") {
//     sessionStorage.removeItem(cellsId + uid);
//   }


// }


// //urlがあるかどうか
// function hasUrlKey(data) {
//   for (var key in data) {
//     if (key.toLowerCase().includes('url')) {
//       return true;
//     }
//   }
//   return false;
// }


// function isURLUseful(url) {
//   if (!elementExists(url)) {
//     return false;
//   }
//   if (!url) {
//     return false;
//   }

//   if (!url.startsWith('http://') && !url.startsWith('https://')) {
//     return false;
//   }
//   return true;
// }



// // scrollviewに画像を追加
// function addImagesToScrollView(data, scrollView) {
//   // キーをすべて取得し、それらを数字でソートします
//   var keys = Object.keys(data).filter(key => key.startsWith('imageurl')).sort((a, b) => {
//     // 数字を抽出して比較します
//     var numA = parseInt(a.replace('imageurl', ''));
//     var numB = parseInt(b.replace('imageurl', ''));
//     return numA - numB;
//   });
//   if(data.direction !== 'uptodown'){
//     keys.forEach(key => {
//       var imageUrl = data[key];
//       var image = document.createElement('img');
//       image.src = imageUrl;
//       image.classList.add("imageclass"); // 画像にクラスを適用
//       var page = document.createElement('div');
//       page.classList.add("page");
//       page.appendChild(image);
//       scrollView.appendChild(page); // 画像を scrollView に直接追加
//     });
//   }else{
//     keys.forEach(key => {
//       var imageUrl = data[key];
//       var image = document.createElement('img');
//       image.src = imageUrl;
//       image.classList.add("imageclass"); // 画像にクラスを適用
//       var page = document.createElement('div');
//       page.classList.add("page2");
//       page.appendChild(image);
//       scrollView.appendChild(page); // 画像を scrollView に直接追加
//     });
//   }
// }

// //scrollviewに動画を追加
// function addVideo(data, scrollView) {
//   // video要素を作成
//   let videoUrl = data.movieurl
//   var video = document.createElement('video');
//   video.src = videoUrl;
//   video.controls = true; // コントロールバーを表示する
//   // 動画をコンテナに追加
//   scrollView.appendChild(video);
//   video.classList.add("videoclass");
// }

// function isMovieUrlPresent(data) {
//   return "movieurl" in data;
// }

// function isImageUrlPresent(data) {
//   return "imageurl0" in data;
// }



// function autoscroll(scrollView) {
//   let isScrolling = false;
//   let scrollTimeout; // setTimeout の戻り値を格納する変数

//   scrollView.addEventListener('scroll', () => {
//     isScrolling = true;

//     // 前回の setTimeout をクリアして新しいものをセットする
//     clearTimeout(scrollTimeout);

//     // スクロールが停止しているかどうかを確認し、停止していれば scrollToClosestPage を実行
//     scrollTimeout = setTimeout(() => {
//       isScrolling = false;
//       scrollToClosestPage(scrollView);
//     }, 50); // 50ms 後にスクロールが停止しているか確認
//   });
// }



// function scrollToClosestPage(scrollView) {
//   const currentPageWidth = scrollView.offsetWidth;
//   const currentScrollLeft = scrollView.scrollLeft;
//   const currentPageIndex = Math.floor(currentScrollLeft / currentPageWidth);
//   const nextPageScrollLeft = (currentPageIndex + 1) * currentPageWidth;
//   const previousPageScrollLeft = currentPageIndex * currentPageWidth;

//   // 現在のスクロール位置から次のページと前のページまでの距離を計算し、近い方にスクロールする
//   const distanceToNextPage = Math.abs(nextPageScrollLeft - currentScrollLeft);
//   const distanceToPreviousPage = Math.abs(currentScrollLeft - previousPageScrollLeft);

//   if (distanceToNextPage < distanceToPreviousPage) {
//     scrollView.scrollTo({
//       left: nextPageScrollLeft,
//       behavior: 'smooth'
//     });
//   } else {
//     scrollView.scrollTo({
//       left: previousPageScrollLeft,
//       behavior: 'smooth'
//     });
//   }
// }


// function initpaging(newCell, scrollView) {
//   let numPages = scrollView.childElementCount;
//   const paginationContainer = document.createElement('div');
//   paginationContainer.classList.add('pagination-container');

//   for (let i = 0; i < numPages; i++) {
//     const pageIndicator = document.createElement('div');
//     pageIndicator.classList.add('page-indicator');
//     if (i === 0) {
//       pageIndicator.classList.add('active');
//     }
//     paginationContainer.appendChild(pageIndicator);
//   }
//   newCell.appendChild(paginationContainer);

//   scrollView.addEventListener('scroll', () => {
//     const currentPageNumber = getCurrentPageNumber(scrollView);
//     updatePageIndicators(paginationContainer, currentPageNumber);
//   });
// }

// function updatePageIndicators(paginationContainer, currentPageNumber) {
//   const pageIndicators = paginationContainer.querySelectorAll('.page-indicator');

//   // すべてのページインジケーターからactiveクラスを削除
//   pageIndicators.forEach(indicator => {
//     indicator.classList.remove('active');
//   });

//   // 現在のページ番号に対応するページインジケーターにactiveクラスを追加
//   pageIndicators[currentPageNumber].classList.add('active');
// }


// function getCurrentPageNumber(scrollView) {
//   const currentPageWidth = scrollView.offsetWidth; // 各ページの幅
//   const scrollViewCenter = scrollView.scrollLeft + scrollView.offsetWidth / 2; // 現在のスクロール位置の中央位置

//   // 現在のスクロール位置からページ番号を計算
//   const currentPageNumber = Math.floor(scrollViewCenter / currentPageWidth);

//   return currentPageNumber;
// }


// export function initprofile(auth) {
//   var collectionRef = collection(db, 'users', auth.currentUser.uid, 'posts');
//   inittopbutton("content5", auth.currentUser.uid, IDs1, selectedElement1, tabbar1, isfirstdic);
//   initheaderview("content5", headerIDs1, auth.currentUser.uid);
//   inittabbar("content5", auth.currentUser.uid, IDs1, selectedElement1, scrollamount1, tabbar1, isfirstdic);
//   initcells("content5", IDs1);
//   getUserData(auth.currentUser.uid).then((data) => {
//     updateheaderview(data, headerIDs1);
//     updateeditprofile(data);
//     showPostData(collectionRef, 'content5', 'profile-general-posts', data, 'posts', auth.currentUser.uid);
//     initscrollamount(scrollamount1, tabbar1);
//   });
// }

// async function getpurchasedocid() {
//   const purchaseSnapshot = await getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'purchase'), 'purchase'));
//   if (purchaseSnapshot.exists()) {
//     const purchaseData = purchaseSnapshot.data();
//     purchaselist = Object.keys(purchaseData).filter(key => purchaseData[key] === true);
//   }
// }

// async function getownerdata(uid) {
//   const OwnerSnapshot = await getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'owner'), uid));
//   if (OwnerSnapshot.exists()) {
//     return OwnerSnapshot.data();
//   } else {
//     return null;
//   }
// }

// var content6uid = null;

// export async function initprofile2(uid) {
//   const allowleft2 = document.getElementById('arrow-left2');
//   if(allowleft2){
//     const content = document.querySelector('.before');
//     allowleft2.removeEventListener("click", handleClick);
//     allowleft2.addEventListener("click", handleClick);
//     function handleClick() {
//         showContent(content.id);
//     }
//   }

//   if (content6uid !== null && content6uid === uid) {
//     return;
//   }

//   purchaselist = [];
//   ismember = false;
//   content6uid = uid;
//   var parentElement = document.getElementById("content6");
//   while (parentElement.firstChild) {
//     parentElement.removeChild(parentElement.firstChild);
//   }
//   isfirstdic2 = {
//     'profile-general-posts2': true,
//     'profile-general-video2': true,
//     'profile-general-works2': true,
//     'profile-general-chat2': true,
//     'profile-member-posts2': true,
//     'profile-member-video2': true,
//     'profile-member-works2': true,
//     'profile-member-chat2': true,
//   }


//   scrollamount2 = {
//     'profile-general-posts2': 0,
//     'profile-general-video2': 0,
//     'profile-general-works2': 0,
//     'profile-general-chat2': 0,
//     'profile-member-posts2': 0,
//     'profile-member-video2': 0,
//     'profile-member-works2': 0,
//     'profile-member-chat2': 0,
//     'tabbarscrollamount': 0
//   }
//   lastVisible2 = {
//     'profile-general-posts2': null,
//     'profile-general-video2': null,
//     'profile-general-works2': null,
//     'profile-general-chat2': null,
//     'profile-member-posts2': null,
//     'profile-member-video2': null,
//     'profile-member-works2': null,
//     'profile-member-chat2': null,
//   }

//   hasMoreData2 = {
//     'profile-general-posts2': true,
//     'profile-general-video2': true,
//     'profile-general-works2': true,
//     'profile-general-chat2': true,
//     'profile-member-posts2': true,
//     'profile-member-video2': true,
//     'profile-member-works2': true,
//     'profile-member-chat2': true,
//   }

//   isFetching2 = {
//     'profile-general-posts2': false,
//     'profile-general-video2': false,
//     'profile-general-works2': false,
//     'profile-general-chat2': false,
//     'profile-member-posts2': false,
//     'profile-member-video2': false,
//     'profile-member-works2': false,
//     'profile-member-chat2': false,
//   }


//   await getpurchasedocid();
//   var ownerdata = await getownerdata(uid);
//   if(ownerdata){
//     await compareTimestamp(ownerdata,uid);
//   }


//   var collectionRef = collection(db, 'users', uid, 'posts');
//   inittopbutton("content6", uid, IDs2, selectedElement2, tabbar2, isfirstdic2);
//   initheaderview("content6", headerIDs2, uid);
//   inittabbar("content6", uid, IDs2, selectedElement2, scrollamount2, tabbar2, isfirstdic2);
//   initcells("content6", IDs2);
//   getUserData(uid).then((data) => {
//     updateheaderview(data, headerIDs2,uid,ownerdata);
//     showPostData(collectionRef, 'content6', 'profile-general-posts2', data, 'posts', uid);
//     initscrollamount(scrollamount2, tabbar2);
//   });
// }

// function initprofilechat2(collectionRef, cellsId, data, uid, release) {
//   var newProfileImage = document.createElement('img');
//   newProfileImage.src = '../img/person-fill.svg';
//   newProfileImage.classList.add('profile-image2');
//   if (data.imageurl != "") {
//     newProfileImage.src = data.imageurl;
//     newProfileImage.style.filter = 'invert(0%)';
//   }
//   let cells = document.getElementById(cellsId);
//   const chatcontent = document.createElement('div');
//   chatcontent.classList.add('chatcontent');
//   const chattextarea = document.createElement('textarea');
//   chattextarea.classList.add('chattextarea');
//   chattextarea.rows = 1;
//   chattextarea.placeholder = "チャットを送る";
//   chatcontent.appendChild(newProfileImage);
//   chatcontent.appendChild(chattextarea);
//   cells.appendChild(chatcontent);
//   chattextarea.style.height = 'auto';
//   chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
//   // chattextarea.scrollHeight = chattextarea.style.height;
//   chattextarea.addEventListener('input', function () {
//     chattextarea.style.height = 'auto';
//     chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
//     chatcontent.style.height = 'auto';
//     chatcontent.style.height = (chatcontent.scrollHeight) + 'px';
//   });


//   const chatpost = document.createElement('button');
//   chatpost.classList.add('chatpost');
//   chatpost.textContent = 'ポスト';
//   chatcontent.appendChild(chatpost);

//   chatpost.addEventListener('click', function () {
//     handleButtonClick4(collectionRef, release, chatpost, chattextarea, cellsId, uid);
//   });

// }

// async function compareTimestamp(ownerdata,uid) {
//   try {
//       var ownerDate = ownerdata.date.seconds;
//       var serverUnixTimestamp = await getCurrentUnixTimestamp();
//       if (ownerDate > serverUnixTimestamp) {
//           ismember = true;
//       }else{
//         const Ref = doc(collection(db, "users", auth.currentUser.uid, "member"), "member");
//         updateDoc(Ref, { [uid]: false });
//         if(ownerDate.subscription === true){
//           const Ref = doc(collection(db,'users',auth.currentUser.uid,'owner'),uid);
//           const data = {
//             'uid':uid,
//             'subscription':false,
//             'restdate' : 0
//         };
//           if(ownerdata.restdate && ownerdata.restdate > 0){
//             const tenMinutesLater = new Date(serverUnixTimestamp*1000 + ownerdata.restdate);
//             data['date'] = tenMinutesLater;
//             data['subscriptionlebel'] = '1';
//           }else{
//             data['date'] = new Date(serverUnixTimestamp*1000);
//           }
//           await setDoc(Ref, data)
//           .catch((error) => {
//           });
//         }
//       }
//   } catch (error) {
//       console.error("Error comparing timestamps:", error);
//   }
// }

// async function getCurrentUnixTimestamp() {
//   try {
//       const response = await fetch('https://worldtimeapi.org/api/ip');
//       const data = await response.json();
//       const unixTimestamp = data.unixtime;
//       return unixTimestamp;
//   } catch (error) {
//       throw error;
//   }
// }


// async function handleButtonClick4(collectionRef, release, button, textarea, cellsId, uid) {
//   button.disabled = true;

//   const textareaValue = textarea.value;

//   if (textareaValue === null || textareaValue === '' || textareaValue === undefined) {
//     button.disabled = false;
//     alert("投稿が失敗しました");
//     return;
//   }

//   const postdata = {
//     'posttext': textareaValue,
//     'date': serverTimestamp(),
//     'likes': 0,
//     'comment': 0,
//     'interested': [],
//     'uid': auth.currentUser.uid,
//     'release': release,
//     'canapp': 'canapp',
//     'score': 0,
//     'impression': 0,
//     'coin': 0,
//     'interested': [],
//     'type': 'chat',
//     'bought': 0
//   };

//   textarea.value = '';
//   button.disabled = false;
//   addDoc(collectionRef, postdata)
//     .then((docRef) => {
//       alert("投稿が完了しました");
//       postdata['id'] = docRef.id;
//       setDocuments([postdata], cellsId, false, true, false, false,'','','',uid);
//       // sessionStorage.removeItem('replydate');
//     })
//     .catch((error) => {
//       console.log(error);
//       return;
//     });

//   const postname = release === 'general' ? 'publicchatnum' : 'memberchatnum';
//   const userdoc = doc(collection(db, "users"), uid);
//   getDoc(userdoc)
//     .then((docSnapshot) => {
//       if (docSnapshot.exists()) {
//         const data = docSnapshot.data();
//         let num = 0;
//         if (data[postname]) {
//           num = data[postname];
//         }
//         num += 1;
//         updateDoc(userdoc, { [postname]: num });
//       }
//     });
// }



// export function initchat(contentId, data, topdata, topdocid) {
//   var newProfileImage = document.createElement('img');
//   newProfileImage.src = '../img/person-fill.svg';
//   newProfileImage.classList.add('profile-image2');
//   if (data.imageurl != "") {
//     newProfileImage.src = data.imageurl;
//     newProfileImage.style.filter = 'invert(0%)';
//   }
//   const chatcontent = document.createElement('div');
//   chatcontent.classList.add('chatcontent');
//   const chattextarea = document.createElement('textarea');
//   chattextarea.classList.add('chattextarea');
//   chattextarea.rows = 1;
//   chattextarea.placeholder = "チャットを送る";
//   chatcontent.appendChild(newProfileImage);
//   chatcontent.appendChild(chattextarea);
//   const contentView = document.getElementById(contentId);
//   contentView.appendChild(chatcontent);
//   chattextarea.style.height = 'auto';
//   chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
//   // chattextarea.scrollHeight = chattextarea.style.height;
//   chattextarea.addEventListener('input', function () {
//     chattextarea.style.height = 'auto';
//     chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
//     chatcontent.style.height = 'auto';
//     chatcontent.style.height = (chatcontent.scrollHeight) + 'px';
//   });


//   const chatpost = document.createElement('button');
//   chatpost.classList.add('chatpost');
//   chatpost.textContent = 'ポスト';
//   chatcontent.appendChild(chatpost);

//   chatpost.addEventListener('click', function () {
//     handleButtonClick3(chattextarea, chatpost, topdata, topdocid);
//   });

// }


// async function handleButtonClick3(textarea, button, topdata, topdocid) {
//   button.disabled = true;

//   var rootuid = '';
//   var roottype = '';
//   var root = '';
//   const textareaValue = textarea.value;
//   if (topdata.hasOwnProperty("root")) {
//     rootuid = topdata.rootuid;
//     root = topdata.root;
//     roottype = topdata.roottype;
//   } else {
//     rootuid = topdata.uid;
//     root = topdocid;
//     roottype = findtype(topdata);
//   }

//   const postdata = {
//     'posttext': textareaValue,
//     'date': serverTimestamp(),
//     'likes': 0,
//     'comment': 0,
//     'interested': [],
//     'uid': auth.currentUser.uid,
//     'type': 'post',
//     'canapp': topdata.canapp,
//     'score': 0,
//     'impression': 0,
//     'roottype': roottype,
//     'rootuid': rootuid,
//     'root': root,
//     'parent': topdocid
//   };

//   textarea.value = '';
//   button.disabled = false;
//   const userPostCollectionRef = collection(db, "users", rootuid, roottype, root, 'reply');
//   let userPostCollectionRef2 = doc(collection(db, "users", rootuid, roottype), root);
//   let userPostCollectionRef3 = doc(collection(db, "users", rootuid, roottype, root, 'reply'), topdocid);
//   let userPostCollectionRef4 = doc(collection(db, "home"), root);
//   addDoc(userPostCollectionRef, postdata)
//     .then((docRef) => {
//       alert("投稿が完了しました");
//       setDocuments([postdata], "replytable", false, true, false, true, rootuid, roottype, root);
//     })
//     .catch((error) => {
//       console.log(error);
//       return;
//     });
//   if (root = topdocid) {
//     getDoc(userPostCollectionRef2)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists()) {
//           const data = docSnapshot.data();
//           var comment = data.comment;
//           var score = data.score;
//           comment = comment + 1;
//           score = score + 5;
//           updateDoc(userPostCollectionRef2, { "comment": comment, "score": score });
//         }
//       });
//     getDoc(userPostCollectionRef4)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists()) {
//           const data = docSnapshot.data();
//           var comment = data.comment;
//           var score = data.score;
//           comment = comment + 1;
//           score = score + 5;
//           updateDoc(userPostCollectionRef4, { "comment": comment, "score": score });
//         }
//       });
//   } else {
//     getDoc(userPostCollectionRef3)
//       .then((docSnapshot) => {
//         if (docSnapshot.exists()) {
//           const data = docSnapshot.data();
//           var comment = data.comment;
//           var score = data.score;
//           comment = comment + 1;
//           score = score + 5;
//           updateDoc(userPostCollectionRef3, { "comment": comment, "score": score });
//         }
//       });
//   }


// }

// function findtype(topdata) {
//   var type = topdata.type;
//   var release = topdata.release;
//   var type0 = "";
//   if (release === "general") {
//     switch (type) {
//       case "post":
//         type0 = "posts";
//         break;
//       case "work":
//         type0 = "works";
//         break;
//       case "video":
//         type0 = "movie";
//         break;
//       case "chat":
//         type0 = "chat";
//         break;
//       default:
//         break;
//     }
//   } else {
//     switch (type) {
//       case "post":
//         type0 = "composts";
//         break;
//       case "work":
//         type0 = "comworks";
//         break;
//       case "video":
//         type0 = "commovie";
//         break;
//       case "chat":
//         type0 = "comchat";
//         break;
//       default:
//         break;
//     }
//   }

//   return type0;
// }


// const batchSize = 5; // 1回のロードで表示する投稿の数
// let isloading = false;
// var lastDocument = null;
// var blocklist = [];


// function arrow_screenLeft(contentId) {
//   const arrow_left = document.getElementById("arrow-left");
//   arrow_left.addEventListener("click", function () {
//     showContent(contentId);
//   });
// }

// async function showreplydata(uid, type, docid,reply = false, rootuid = '', roottype = '', root = '') {
//   try {
//     let postsQuery;
//     if (lastDocument) {
//       postsQuery = query(
//         collection(db, "users", uid, type, docid, 'reply'),
//         orderBy("date", "desc"),
//         startAfter(lastDocument),
//         limit(batchSize)
//       );
//     } else {
//       postsQuery = query(
//         collection(db, "users", uid, type, docid, 'reply'),
//         orderBy("date", "desc"),
//         limit(batchSize)
//       );
//     }
//     // if (blocklist.length > 0) {
//     //     postsQuery = query(postsQuery, where("uid", "not-in", blocklist));
//     // }

//     const postsSnapshots = await getDocs(postsQuery);
//     if (postsSnapshots && postsSnapshots.docs.length !== 0) {
//       setDocuments(postsSnapshots, "replytable", false,false,false,reply, rootuid, roottype, root);
//     }
//     lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
//     return postsSnapshots
//   } catch (error) {
//     console.error("Error fetching documents: ", error);
//   }
// }


// function handleScroll(uid, type, docid, reply = false, rootuid = '', roottype = '', root = '') {
//   if (!document.getElementById("content7").classList.contains("hidden")) {
//     const scrollHeight = document.documentElement.scrollHeight;
//     const clientHeight = window.innerHeight;
//     const scrollTop = document.documentElement.scrollTop;
//     if (scrollHeight - clientHeight <= scrollTop + 1) {
//       if (!isloading) {
//         isloading = true;
//         showreplydata(uid, type, docid,true, rootuid, roottype, root).then((postsSnapshots) => {
//           isloading = false;
//           if (postsSnapshots.docs.length === 0) {
//             isloading = true;
//           }
//         }).catch(error => {
//           isloading = false;
//           if (!postsSnapshots || postsSnapshots.docs.length === 0) {
//             isloading = true;
//           }
//         });
//         return;
//       }
//     }
//   }
// }

// function replyscrollevent(uid, type, docid,reply = false, rootuid = '', roottype = '', root = '') {
//   const scrollHandler = () => handleScroll(uid, type, docid,reply = false, rootuid = '', roottype = '', root = '');
//   window.addEventListener("scroll", scrollHandler);
//   return scrollHandler; // Return the handler to be able to remove it later
// }

// function removeReplyScrollEvent(scrollHandler) {
//   window.removeEventListener("scroll", scrollHandler);
// }

// async function getblockuser() {
//   const blocklistSnapshot = await getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'block'), 'block'));
//   if (blocklistSnapshot.exists()) {
//     const blocklistData = blocklistSnapshot.data();
//     blocklist = Object.keys(blocklistData).filter(key => blocklistData[key] === true);
//   }
// }

// let scrollHandler;
// export async function updatereply(data, uid, type, docid, contentId) {
//   removeReplyScrollEvent(scrollHandler);
//   arrow_screenLeft(contentId);
//   replytable.innerHTML = '';
//   isloading = false;
//   lastDocument = null;
//   var rootuid = '';
//   var roottype = '';
//   var root = '';
//   if (data.hasOwnProperty("root")) {
//     rootuid = data.rootuid;
//     root = data.root;
//     roottype = data.roottype;
//   } else {
//     rootuid = data.uid;
//     root = docid;
//     roottype = findtype(data);
//   }
//   setDocuments([data], "replytable", false, true, true, true, rootuid, roottype, root);
//   getUserData(auth.currentUser.uid).then((data0) => {
//     initchat('replytable', data0, data, docid);
//   });
//   await getblockuser();
//   showreplydata(uid, type, docid, true, rootuid, roottype, root).then(() => {
//     scrollHandler = replyscrollevent(uid, type, docid, true, rootuid, roottype, root);
//   });

// }


