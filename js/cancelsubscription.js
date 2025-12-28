import { collection, doc, getDoc, getDocs, query,updateDoc, orderBy, where,limit,startAfter} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { db, auth } from "./utils.js";
import * as profile from "./profile.js";
// import { getDocs, collection, query, where, orderBy } from "firebase/firestore";
const batchSize = 5; // 1回のロードで表示する投稿の数
let isloading = false;
var lastDocument = null;
var servertime;
let cancelistener = null;
let cancelistenerleft = null;


async function showcancelsubscriptiondata() {
    isloading = true;
    const spinner = document.getElementById('spinner2');
    let postsQuery;
    try {
        if(lastDocument){
            postsQuery = query(
                collection(db, "users",auth.currentUser.uid,'owner'),
                startAfter(lastDocument),
                limit(batchSize)
            );
        }else{
            postsQuery = query(
                collection(db, "users",auth.currentUser.uid,'owner'),
                limit(batchSize)
            );
        }

        let nosubscription = document.getElementById('nosubscription');
        var isfirst = true;
        const postsSnapshots = await getDocs(postsQuery);
        spinner.classList.add('hidden');
        nosubscription.classList.remove('hidden');
        if(postsSnapshots.docs.length === 0){
            isloading = true;
            return;
        }
        postsSnapshots.forEach(doc => {
            var data = doc.data();
            if(compareTimestamp(data)){
                profile.getUserData(data.uid).then((data0) => {
                        processDocument(data0,data);
                        if(isfirst){
                            nosubscription.classList.add('hidden');
                            isfirst = false;
                        }
                });
            }
        });
        isloading = false;
        lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
    } catch (error) {
        isloading = false;
        console.error("Error fetching documents: ", error);
    }
}


function cancelscrollevent(){
    window.addEventListener("scroll", function () {
        if (!document.getElementById("content8").classList.contains("hidden")) {
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight;
            const scrollTop = document.documentElement.scrollTop;
            if (scrollHeight - clientHeight <= scrollTop + 1) {
                if (!isloading) {
                    showcancelsubscriptiondata();
                    return;
                }
            }
        }
    });
}




function processDocument(data,ownerdata) {
    // dataを処理する
    const contentToShow = document.getElementById("content8");
    const newCell = document.createElement('div');
    newCell.classList.add('cancelsubscriptioncell');

    const newProfileImage = document.createElement('img');
    newProfileImage.classList.add('profile-image');
    newProfileImage.src = '../img/person-fill.svg';
    if(isURLUseful(data.imageurl)){
        newProfileImage.src = data.imageurl;
    }
    newProfileImage.addEventListener('click', function(event) {
        event.stopPropagation();
        showContent('content6');
        profile.initprofile2(ownerdata.uid);
      });

    const newProfileName = document.createElement('div');
    newProfileName.classList.add('profile-name');
    newProfileName.textContent = data.name;

    const newPostText = document.createElement('div');
    newPostText.classList.add('whatiam');
    newPostText.textContent = data.whatiam;

    const lebelcontainer = document.createElement('div');
    lebelcontainer.classList.add('lebelcontainer');

    const currenttext = document.createElement('div');
    currenttext.classList.add('currenttext');
    var current_text = '';
    if(ownerdata.subscriptionlebel && ownerdata.subscriptionlebel === '1'){
        current_text = '現在 : Tier1';
    }else if(ownerdata.subscriptionlebel && ownerdata.subscriptionlebel === '2'){
        current_text = '現在 : Tier2';
    }else if(ownerdata.subscriptionlebel && ownerdata.subscriptionlebel === '3'){
        current_text = '現在 : Tier3';
    }
    currenttext.textContent = current_text;

    const nexttext = document.createElement('div');
    nexttext.classList.add('nexttext');
    var next_text = '';
    if(ownerdata.next && ownerdata.next === '1'){
        next_text = '次回 : Tier1';
    }else if(ownerdata.next && ownerdata.next === '2'){
        next_text = '次回 : Tier2';
    }else if(ownerdata.next && ownerdata.next === '3'){
        next_text = '次回 : Tier3';
    }else if(ownerdata.next && ownerdata.next === 'cancel'){
        next_text = '次回 : キャンセル';
    }
    nexttext.textContent = next_text;

    // 新しい要素を配置します
    lebelcontainer.appendChild(currenttext);
    lebelcontainer.appendChild(nexttext);
    newCell.appendChild(lebelcontainer);
    newCell.appendChild(newProfileImage);
    newCell.appendChild(newProfileName);
    newCell.appendChild(newPostText);
    contentToShow.appendChild(newCell);
    
    


newCell.addEventListener('click', function(event) {
    const overlay_confarm2 = document.getElementById('overlay_confarm2');
    overlay_confarm2.classList.remove('hidden');
    const confarmbutton4 = document.getElementById('confarmbutton4');
    if (cancelistener){
        confarmbutton4.removeEventListener('click', cancelistener);
    }
    let newListener = () => {};
    if(ownerdata.next === 'cancel'){
        const comfarmtitle2 = document.getElementById('comfarmtitle2');
        comfarmtitle2.textContent = 'サブスクリプションの自動更新を再開します。';
        confarmbutton4.textContent = '再開する';
        newListener = () => {
            const subscriptionid = ownerdata.subscriptionid;
            resumesubscription(subscriptionid,ownerdata);
            const overlay_confarm2 = document.getElementById('overlay_confarm2');
            overlay_confarm2.classList.add('hidden');
        }
    }else{
        const comfarmtitle2 = document.getElementById('comfarmtitle2');
        comfarmtitle2.textContent = 'サブスクリプションの自動更新を停止します。';
        confarmbutton4.textContent = '停止する';
        newListener = () => {
            const subscriptionid = ownerdata.subscriptionid;
            cancelsubscription(subscriptionid,ownerdata);
            const overlay_confarm2 = document.getElementById('overlay_confarm2');
            overlay_confarm2.classList.add('hidden');
        }
    }

    cancelistener = newListener;
    confarmbutton4.addEventListener('click', newListener);
    });
}


async function cancelsubscription(subscriptionid, ownerdata) {
    const data = {
        subscriptionid: subscriptionid
    };

    try {
        const paymentResponse = await fetch('../square/cancelsubscription.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        const responseData = await paymentResponse.json();
        if (responseData.hasOwnProperty('canceled_date')) {
            alert('サブスクリプションがキャンセルされました。次回から更新はされません。');
            const doc0 = doc(collection(db, "users", auth.currentUser.uid, 'owner'), ownerdata.uid);
            updateDoc(doc0, { 'next': 'cancel' }).then(() => {
                const contentToShow = document.getElementById("content8");
                contentToShow.innerHTML = `<div class="nodata hidden" id="nosubscription">サブスクリプションはしていません</div><div id="spinner2" class="spinner"></div>`;
                isloading = false;
                lastDocument = null;
                showcancelsubscriptiondata();
            });
            const doc2 = doc(collection(db, "users", auth.currentUser.uid, 'savesubscription'), 'savesubscription');
            updateDoc(doc2, { [subscriptionid]: false }).then(() => {
            });
        } else {
            alert('サブスクリプションのキャンセルに失敗しました。');
        }

    } catch (error) {
        console.error('Error during subscription change:', error);
    }
}


async function resumesubscription(subscriptionid, ownerdata) {
    const data = {
        subscriptionid: subscriptionid
    };

    try {
        const paymentResponse = await fetch('../square/resumesubscription.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const responseData = await paymentResponse.json();
        if (responseData.hasOwnProperty('canceled_date')) {
            alert('サブスクリプションの再開に失敗しました。');
        } else {
            alert('サブスクリプションが再開されました。グレードは更新前のものとなります。ダウングレードしていた際は再び設定してください。');
            const doc0 = doc(collection(db, "users", auth.currentUser.uid, 'owner'), ownerdata.uid);
            updateDoc(doc0, { 'next': ownerdata.subscriptionlebel }).then(() => {
                const contentToShow = document.getElementById("content8");
                contentToShow.innerHTML = `<div class="nodata hidden" id="nosubscription">サブスクリプションはしていません</div><div id="spinner2" class="spinner"></div>`;
                isloading = false;
                lastDocument = null;
                showcancelsubscriptiondata();
            });
            const doc3 = doc(collection(db, "users", auth.currentUser.uid, 'savesubscription'), 'savesubscription');
            updateDoc(doc3, { [subscriptionid]: true }).then(() => {
            });
        }

    } catch (error) {
        console.error('Error during subscription change:', error);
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

function compareTimestamp(ownerdata) {
    try {

        var ownerDate = ownerdata.date.seconds;
        if(!ownerDate){
            return false;
        }
        if(!ownerdata.date){
            return false;
        }
        if (ownerDate > servertime) {
            return true;
        }else{
            return false;
        }
    } catch (error) {
        console.error("Error comparing timestamps:", error);
    }
  }
  
  async function getCurrentUnixTimestamp() {
    try {
        const response = await fetch('https://worldtimeapi.org/api/ip');
        const data = await response.json();
        const unixTimestamp = data.unixtime;
        const serverDate = new Date(unixTimestamp);
        const servertime = serverDate.getTime();
        return servertime;
    } catch (error) {
        throw error;
    }
  }


export async function initcancelsubscription() {
    servertime = await getCurrentUnixTimestamp();
    showcancelsubscriptiondata();
    cancelscrollevent();

    const confarmbutton3 = document.getElementById('confarmbutton3');
    confarmbutton3.addEventListener("click", function () {
        const overlay_confarm2 = document.getElementById('overlay_confarm2');
        overlay_confarm2.classList.add('hidden');
    });
}