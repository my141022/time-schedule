import { collection, doc, getDoc, getDocs, query, orderBy, where,limit,startAfter} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { db, auth } from "./utils.js";



async function loadScriptIfExists(userId) {
    const scriptUrl = `user/${userId}/js/main.js`;
    
    try {
        const response = await fetch(scriptUrl, { method: 'HEAD' });
        
        if (response.ok) {
            const script = document.createElement('script');
            script.src = scriptUrl;
            script.type = 'module'; // Set the type to module
            document.head.appendChild(script);
            
            const nohome = document.getElementById('nohome');
            nohome.classList.add('hidden');
            console.log('Script loaded successfully.');
        } else {
            console.log('Script file does not exist.');
        }
    } catch (error) {
        console.error('Error checking script existence:', error);
    }
}



async function loadCssIfExists(userId) {
    const cssUrl = `user/${userId}/css/main.css`;
    
    try {
        // Check if the CSS file exists
        const response = await fetch(cssUrl, { method: 'HEAD' });
        
        if (response.ok) {
            // CSS file exists, append it to the document
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = cssUrl;
            document.head.appendChild(link);
            
            console.log('CSS loaded successfully.');
        } else {
            // CSS file does not exist, handle accordingly
            console.log('CSS file does not exist.');
        }
    } catch (error) {
        // Handle fetch error
        console.error('Error checking CSS existence:', error);
    }
}



// // import { getDocs, collection, query, where, orderBy } from "firebase/firestore";
// const batchSize = 5; // 1回のロードで表示する投稿の数
// let isloading = false;
// var lastDocument = null;
// var lastDocumentid;
// var blocklist = [];

// async function showhomedata() {
//     const currentUserUid = auth.currentUser.uid;

//     try {
//         await getblockuser();
//         let postsQuery;
//             postsQuery = query(
//                 collection(db, "home"),
//                 orderBy("date", "desc"), // Order by date in descending order
//                 orderBy("score", "desc"), // Order by score (default is ascending order)
//                 limit(batchSize)
//             );
        
//         const postsSnapshots = await getDocs(postsQuery);
//         const newData = [];
//         postsSnapshots.forEach(doc => {
//             const data = doc.data();
//             if (!blocklist.includes(data.uid)) { // blocklistに含まれていない場合にのみ処理を行う
//                 const newDataItem = {
//                     id: doc.id,
//                     ...data
//                 };
//                 newData.push(newDataItem);
//             }
//         });
//         const jsonString = JSON.stringify(newData);
//         sessionStorage.setItem('HomeData', jsonString);
//         setDocuments(newData,"hometable",true,true);
//         lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
//         sessionStorage.setItem('lastDocumentid', lastDocument.id);
//         return postsSnapshots
//         // 他のリセット処理
//     } catch (error) {
//         console.error("Error fetching documents: ", error);
//     }
// }

// async function showextrahomedata() {
//     const currentUserUid = auth.currentUser.uid;

//     try {
//         let postsQuery;
//         if(lastDocument != undefined && lastDocument != null){
//                 postsQuery = query(
//                     collection(db, "home"),
//                     orderBy("date", "desc"),
//                     orderBy("score", "desc"), 
//                     startAfter(lastDocument),
//                     limit(batchSize)
//                 );
//         }else{
//             // 最後のドキュメントのIDを取得
//             lastDocumentid = sessionStorage.getItem('lastDocumentid');
//             if (lastDocumentid) {
//                 let lastdocumentRef = doc(collection(db, 'home'), lastDocumentid);
//                 const docSnapshot = await getDoc(lastdocumentRef);
//                 if (docSnapshot.exists()) {
//                         postsQuery = query(
//                             collection(db, "home"),
//                             orderBy("date", "desc"),
//                             orderBy("score", "desc"),
//                             startAfter(docSnapshot),
//                             limit(batchSize)
//                         );
//                 }
//             }
//         }

//         // クエリが正常に作成された場合は実行
//         if (postsQuery) {
//             const postsSnapshots = await getDocs(postsQuery);
//             const newData = [];
//             postsSnapshots.forEach(doc => {
//                 const data = doc.data();
//                 if (!blocklist.includes(data.uid)) { // blocklistに含まれていない場合にのみ処理を行う
//                     const newDataItem = {
//                         id: doc.id,
//                         ...data
//                     };
//                     newData.push(newDataItem);
//                 }
//             });
//             const storedData = sessionStorage.getItem('HomeData');
//             let mergedArray = [];
//             if (storedData) {
//                 mergedArray = JSON.parse(storedData); // 既存のデータを配列に変換
//             }
//             mergedArray = mergedArray.concat(newData); // 既存のデータと新しいデータを結合
//             sessionStorage.setItem('HomeData', JSON.stringify(mergedArray)); // 結合後の配列を文字列に変換して保存        
//             setDocuments(newData,"hometable",true,true);
//             lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
//             sessionStorage.setItem('lastDocumentid', lastDocument.id);
//             return postsSnapshots;
//         }
//     } catch (error) {
//         console.error("Error fetching documents: ", error);
//     }
// }


// function homescrollevent(){
//     window.addEventListener("scroll", function () {
//         if (!document.getElementById("content1").classList.contains("hidden")) {
//             const scrollHeight = document.documentElement.scrollHeight;
//             const clientHeight = window.innerHeight;
//             const scrollTop = document.documentElement.scrollTop;
//             if (scrollHeight - clientHeight <= scrollTop + 1) {
//                 if (!isloading) {
//                     isloading = true;
//                     showextrahomedata().then((postsSnapshots) => {
//                         isloading = false;
//                         if(postsSnapshots.docs.length === 0){
//                             isloading = true;
//                         }
//                     }).catch(error => {
//                         isloading = false;
//                         if(postsSnapshots.docs.length === 0){
//                             isloading = true;
//                         }
//                     });
//                     return;
//                 }
//             }
//         }
//     });
// }

// async function getblockuser(){
//     const blocklistSnapshot = await getDoc(doc(collection(db, 'users',auth.currentUser.uid,'block'),'block'));
//     if (blocklistSnapshot.exists()) {
//         const blocklistData = blocklistSnapshot.data();
//         blocklist = Object.keys(blocklistData).filter(key => blocklistData[key] === true);
//     }
// }

export async function inithome() {
    const userId = auth.currentUser.uid;
    loadScriptIfExists(userId);
    loadCssIfExists(userId);
}

