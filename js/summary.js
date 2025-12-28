import {collection,doc,getDoc,getDocs,query,orderBy} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import {showContent} from "./all.js";
import { app, db, auth } from "./utils.js";
import * as profile from "./profile.js";

const imageCache = {};
var followlist = [];
var INDEX = 0;
var isloading = false;


async function getfollowuser(){
    const followlistSnapshot = await getDoc(doc(collection(db, 'users',auth.currentUser.uid,'follow'),'follow'));
    if (followlistSnapshot.exists()) {
        const followlistData = followlistSnapshot.data();
        followlist = Object.keys(followlistData).filter(key => followlistData[key] === true);
    }
}

function showFollowData() {
    isloading = true;
    if(followlist.length !== 0){
        let nofollow = document.getElementById('nofollow');
        nofollow.classList.add('hidden');
    }else{
        return;
    }
    for (let index = 0; index < 5; index++) {
        var useindex = INDEX < followlist.length ? INDEX : followlist.length;
        const uid = followlist[useindex];
        INDEX += 1;
        profile.getUserData(uid).then((data0) => {
            processDocument(data0,uid);
            if(INDEX > followlist.length){
                isloading = true;
                return;
            }
            if(index === 4){
                isloading = false;
            }
        });
    }
                
}

function summarylistener(){
    window.addEventListener("scroll", function () {
        if (!document.getElementById("content3").classList.contains("hidden")) {
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight;
            const scrollTop = document.documentElement.scrollTop;
            if (scrollHeight - clientHeight <= scrollTop + 1) {
                if (!isloading) {
                    isloading = true;
                    showFollowData();
                    return;
                }
            }
        }
    });
}

function processDocument(data,uid) {
    // dataを処理する
    const contentToShow = document.getElementById("content3");
    const newCell = document.createElement('div');
    newCell.classList.add('summarycell');

    const newProfileImage = document.createElement('img');
    newProfileImage.classList.add('profile-image');
    newProfileImage.src = '../img/person-fill.svg';
    if(isURLUseful(data.imageurl)){
        newProfileImage.src = data.imageurl;
    }

    const newProfileName = document.createElement('div');
    newProfileName.classList.add('profile-name');
    newProfileName.textContent = data.name;

    const newPostText = document.createElement('div');
    newPostText.classList.add('whatiam');
    newPostText.textContent = data.whatiam;

    // 新しい要素を配置します
    newCell.appendChild(newProfileImage);
    newCell.appendChild(newProfileName);
    newCell.appendChild(newPostText);
    contentToShow.appendChild(newCell);
    newCell.addEventListener('click', function(event) {
        showContent('content6');
        profile.initprofile2(uid);
      });
}

async function getImageAsync(url) {
    try {
        // キャッシュに画像があるか確認
        if (imageCache[url]) {
            console.log('キャッシュから画像を取得します');
            return imageCache[url];
        }

        // キャッシュにない場合は新しい画像を取得
        console.log('新しい画像を取得します');
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('画像の取得に失敗しました');
        }
        const blob = await response.blob();
        imageCache[url] = blob; // キャッシュに保存
        return blob;
    } catch (error) {
        console.error('画像の取得に失敗しました:', error);
        throw error;
    }
}

async function displayImageAsync(url,content) {
    try {
        const blob = await getImageAsync(url);
        content.src = URL.createObjectURL(blob);
    } catch (error) {
        console.error('画像の表示に失敗しました:', error);
    }
}



function getImage(url) {
    if (imageCache[url]) {
        // キャッシュに画像がある場合は、それを使用
        console.log('キャッシュ画像を取得します');
        return Promise.resolve(imageCache[url]);
    } else {
        // キャッシュに画像がない場合は、新しい画像をダウンロードしてキャッシュに保存
        console.log('新しい画像を取得します');
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = function() {
                imageCache[url] = img;
                resolve(img);
            };
            img.onerror = function() {
                reject(new Error("画像を読み込めませんでした"));
            };
            img.src = url;
        });
    }
}

function isURLUseful(url) {
    if (!url) {
        return false;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return false;
    }
    return true;
}



  export async function initsummary(){
    await getfollowuser();
    showFollowData();
    summarylistener();
  }