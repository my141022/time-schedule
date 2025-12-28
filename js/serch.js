import { collection, query, where, getDocs,limit,startAfter } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { app, db, auth } from "./utils.js";
import * as profile from "./profile.js"

const batchSize = 5; // 1回のロードで表示する投稿の数
let isloading = false;
var lastDocument = null;

function isMobileDevice() {
    var userAgent = navigator.userAgent.toLowerCase();
    return userAgent.includes('mobile') || userAgent.includes('android') ||
      userAgent.includes('iphone') || userAgent.includes('ipad') ||
      userAgent.includes('windows phone') || window.innerWidth <= 600;
}


function showForm(){
    var contentToShow = document.getElementById('content2');
    
    var div = document.createElement("div");
    div.classList.add("image-input");
  
    // 画像要素を作成
    var img = document.createElement("img");
    img.classList.add("serchimg");
    img.src = "../img/search.svg";
    img.alt = "";
  
    // テキスト入力要素を作成
    var input = document.createElement("input");
    input.id = 'searchinput';
    input.classList.add("serchinput");
    input.type = "text";
    input.placeholder = "検索";

    function handleBlur() {
        var searchtable = document.getElementById("searchtable");
        if (!searchtable) {
            searchtable = document.createElement("div");
            searchtable.id = "searchtable"; 
        } else {
            while (searchtable.firstChild) {
                searchtable.removeChild(searchtable.firstChild);
            }
        }
        lastDocument = null;
        isloading = false;
        postDataFromFirebase(input.value);
        searchscrollevent();
    }

    input.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            input.blur();
        }
    });
    
    // input要素でblurイベントが発生したときにhandleBlur関数を実行する
    input.addEventListener('blur', handleBlur);
  
    // 作成した要素をdivに追加
    div.appendChild(img);
    div.appendChild(input);
    contentToShow.appendChild(div);
}

function setString(str2) {
    const str = [str2];
    const str3 = str2.replace(/ /g, "").replace(/　/g, "");
    const num = str3.length;
    for (let i = 3; i <= num; i++) {
        for (let j = 0; j <= num - i; j++) {
            const subs = str3.substring(j, j + i);
            str.push(subs);
        }
    }
    return str;
}


async function postDataFromFirebase(textContent) {
    isloading = true;
    var n = 0
    const searchTextValue = textContent || "";
    const arr = setString(searchTextValue);
    const num = Math.ceil(arr.length / 10); // 切り上げ
    const uniqueDocuments = new Set();
    const uniqueUids = new Set();
    for (let i = 0; i < num; i++) {
        const any = arr.slice(i * 10, (i + 1) * 10);
        var q = query(collection(db, "users"), where("match", "array-contains-any", any));
        try {
            if(lastDocument){
                q = query(collection(db, "users"), 
                    where("match", "array-contains-any", any),
                    startAfter(lastDocument),
                    limit(batchSize)
                );
            }else{
                q = query(collection(db, "users"), 
                    where("match", "array-contains-any", any),
                    limit(batchSize)
                );
            }
            const querySnapshot = await getDocs(q);
            if(querySnapshot.docs.length === 0){
                isloading = true;
                return;
            }
            console.log(querySnapshot.docs);
            querySnapshot.forEach(doc => {
                const data = doc.data();
                console.log(doc.id);
                if (!uniqueUids.has(doc.id)){
                    uniqueDocuments.add(doc);
                    uniqueUids.add(doc.id);
                }
            });
            isloading = false;
            lastDocument = querySnapshot.docs[querySnapshot.docs.length - 1];
        } catch (error) {
            console.error("Error fetching documents: ", error);
            return;
        }
    }
    processDocuments(Array.from(uniqueDocuments));
}

function searchscrollevent(){
    const searchinput = document.getElementById('searchinput');
    window.addEventListener("scroll", function () {
        if (!document.getElementById("content2").classList.contains("hidden")) {
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight;
            const scrollTop = document.documentElement.scrollTop;
            if (scrollHeight - clientHeight <= scrollTop + 1) {
                if (!isloading) {
                    postDataFromFirebase(searchinput.value);
                    return;
                }
            }
        }
    });
}

function processDocuments(documents) {
    const contentToShow = document.getElementById("content2");
    var searchtable = document.getElementById("searchtable");
    if (!searchtable) {
        searchtable = document.createElement("div");
        searchtable.id = "searchtable"; 
    } 
    documents.forEach(doc => {
        const data = doc.data();
        const newCell = document.createElement('div');
        newCell.classList.add('cell');
        newCell.addEventListener('click', function(event){
            event.stopPropagation();
            showContent('content6');
            profile.initprofile2(doc.id);
        });

        const newProfileImage = document.createElement('img');
        newProfileImage.classList.add('profile-image');
        newProfileImage.src = '../img/person-fill.svg';
        if (isURLUseful(data.imageurl)) {
            newProfileImage.src = data.imageurl;
        }

        const newProfileName = document.createElement('div');
        newProfileName.classList.add('profile-name');
        newProfileName.textContent = data.name;

        const newPostText = document.createElement('div');
        newPostText.classList.add('whatiam');
        newPostText.textContent = data.whatiam;

        newCell.appendChild(newProfileImage);
        newCell.appendChild(newProfileName);
        newCell.appendChild(newPostText);
        searchtable.appendChild(newCell);
    });
    contentToShow.appendChild(searchtable);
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



export function initserch(){
    showForm();
}





