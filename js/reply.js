
import { collection, doc, getDoc, getDocs, query, orderBy, where } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { app, db, auth } from "./utils.js";
import { setDocuments,getUserData } from "./profile.js";
import {initprofilechat} from "./post.js";
// import * as all from "./all.js";
import {initchat} from "./post.js";

const batchSize = 5; // 1回のロードで表示する投稿の数
let isloading = false;
var lastDocument = null;
var blocklist = [];


function arrow_screenLeft(contentId) {
    const arrow_left = document.getElementById("arrow-left");
    arrow_left.removeEventListener("click", handleClick);
    arrow_left.addEventListener("click", handleClick);

    function handleClick() {
        showContent(contentId);
    }
}

async function showreplydata(uid,type,docid) {
    // const currentUserUid = auth.currentUser.uid;

    try {
        await getblockuser();
        let postsQuery;
        if(lastDocument){
            postsQuery = query(
                collection(db, "users",uid,type,docid,'reply'),
                orderBy("date", "desc"), 
                orderBy("score", "desc"), 
                startAfter(lastDocument),
                limit(batchSize)
            );
        }else{
            postsQuery = query(
                collection(db, "users",uid,type,docid,'reply'),
                orderBy("date", "desc"), 
                orderBy("score", "desc"), 
                limit(batchSize)
            );
        }
        if (blocklist.length > 0) {
            postsQuery = query(postsQuery, where("uid", "not-in", blocklist));
        }
        
        const postsSnapshots = await getDocs(postsQuery);
        // const newData = [];
        // postsSnapshots.forEach(doc => {
        //     const data = doc.data();
        //     if (!blocklist.includes(data.uid)) { 
        //         const newDataItem = {
        //             id: doc.id,
        //             ...data
        //         };
        //         newData.push(newDataItem);
        //     }
        // });
        const jsonString = JSON.stringify(newData);
        sessionStorage.setItem('HomeData', jsonString);
        setDocuments(postsSnapshots,"replytable",false);
        lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
        // sessionStorage.setItem('lastDocumentid', lastDocument.id);
        return postsSnapshots
    } catch (error) {
        console.error("Error fetching documents: ", error);
    }
}


function replyscrollevent(uid,type,docid){
    window.addEventListener("scroll", function () {
        if (!document.getElementById("content7").classList.contains("hidden")) {
            const scrollHeight = document.documentElement.scrollHeight;
            const clientHeight = window.innerHeight;
            const scrollTop = document.documentElement.scrollTop;
            if (scrollHeight - clientHeight <= scrollTop + 1) {
                if (!isloading) {
                    isloading = true;
                    showreplydata(uid,type,docid).then((postsSnapshots) => {
                        isloading = false;
                        if(postsSnapshots.docs.length === 0){
                            isloading = true;
                        }
                    }).catch(error => {
                        isloading = false;
                        if(postsSnapshots.docs.length === 0){
                            isloading = true;
                        }
                    });
                    return;
                }
            }
        }
    });
}

async function getblockuser(){
    const blocklistSnapshot = await getDoc(doc(collection(db, 'users',auth.currentUser.uid,'block'),'block'));
    if (blocklistSnapshot.exists()) {
        const blocklistData = blocklistSnapshot.data();
        blocklist = Object.keys(blocklistData).filter(key => blocklistData[key] === true);
    }
}

export async function updatereply(data,uid,type,docid,release,contentId) {
    arrow_screenLeft(contentId);
    const replytable = document.getElementById('replytable');
    while (replytable.firstChild) {
        replytable.removeChild(replytable.firstChild);
    }
    setDocuments([data],"replytable",false,true,true);
    const collectionRef = collection(db, 'users', uid, type,docid,'reply');
    getUserData(auth.currentUser.uid).then((data) => {
        initprofilechat(collectionRef, 'replytable', data,release);
    });
    showreplydata(uid,type,docid).then(() => {
        replyscrollevent(uid,type,docid);
    });

}
  