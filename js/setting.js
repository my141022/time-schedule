import { collection, doc,addDoc,setDoc, getDoc, getDocs, query,updateDoc, orderBy, where,limit,startAfter,serverTimestamp} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { db, auth } from "./utils.js";
import * as profile from "./profile.js";
import { showContent } from './all.js';

class HistoryManager {
    constructor(db,auth) {
        this.db = db;
        this.auth = auth;
        this.batchSize = 10; // 1回のロードで表示する投稿の数
        this.isLoading = false;
        this.lastDocument = null;
    }

    async showHistoryData(kind) {
        this.isLoading = true;
        let postsQuery;
        const nohistory = document.getElementById(this.getNoHistoryId(kind));
        try {
            const collectionName = this.getCollectionName(kind);
            if (this.lastDocument) {
                postsQuery = query(
                    collection(this.db, "users", this.auth.currentUser.uid, collectionName),
                    startAfter(this.lastDocument),
                    limit(this.batchSize)
                );
            } else {
                postsQuery = query(
                    collection(this.db, "users", this.auth.currentUser.uid, collectionName),
                    limit(this.batchSize)
                );
            }
            const postsSnapshots = await getDocs(postsQuery);
            if (postsSnapshots.docs.length === 0) {
                this.isLoading = false;
                return;
            }

            nohistory.classList.add('hidden');
            postsSnapshots.forEach(doc => {
                const data = doc.data();
                this.processDocument(data, kind);
            });
            
            this.isLoading = false;
            this.lastDocument = postsSnapshots.docs[postsSnapshots.docs.length - 1];
        } catch (error) {
            this.isLoading = false;
            console.error("Error fetching documents: ", error);
        }
    }

    getCollectionName(kind) {
        switch (kind) {
            case 'requesthistory':
                return 'requesthistory';
            case 'profithistory':
                return 'profithistory';
            default:
                return 'history';
        }
    }

    getNoHistoryId(kind) {
        switch (kind) {
            case 'requesthistory':
                return 'nohistory3';
            case 'profithistory':
                return 'nohistory2';
            default:
                return 'nohistory';
        }
    }

    processDocument(data, kind) {
        let contentToShow;
        switch (kind) {
            case 'requesthistory':
                contentToShow = document.getElementById("content16");
                break;
            case 'profithistory':
                contentToShow = document.getElementById("content12");
                break;
            default:
                contentToShow = document.getElementById("content11");
                break;
        }

        const newCell = document.createElement('div');
        newCell.classList.add('historycell');
        
        const historycontent = document.createElement('div');
        historycontent.classList.add('historycontent');
        if (kind === 'history') {
            historycontent.textContent = data.content;
        } else if (kind === 'requesthistory') {
            historycontent.textContent = data.status;
        } else {
            historycontent.textContent = data.memberuid + 'が' + data.content;
        }

        const historycoin = document.createElement('div');
        historycoin.classList.add('historycoin');
        if (kind === 'history') {
            historycoin.textContent = data.coin + 'coin';
        } else if (kind === 'requesthistory') {
            historycoin.textContent = data.requesttransfermoney + "円";
        } else {
            historycoin.textContent = data.profit + '円';
        }

        const historydate = document.createElement('div');
        historydate.classList.add('historydate');
        const timestamp = data.date;
        const jsDate = timestamp.toDate();
        const options = { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' };
        const formattedDate = new Intl.DateTimeFormat('ja-JP', options).format(jsDate);
        historydate.textContent = formattedDate;

        const detailtext = document.createElement('div');
        if (kind === 'requesthistory') {
            detailtext.textContent = '詳しくみる >';
            detailtext.classList.add('bottom-right-element');
        }

        newCell.appendChild(historycontent);
        newCell.appendChild(historycoin);
        newCell.appendChild(historydate);
        newCell.appendChild(detailtext);
        contentToShow.appendChild(newCell);

        newCell.addEventListener('click', () => {
            this.goconfirmrequest(data);
        });
    }

    historyScrollEvent(kind) {
        window.addEventListener("scroll", () => {
            if (document.getElementById("content11") && !document.getElementById("content11").classList.contains("hidden") ||
                document.getElementById("content12") && !document.getElementById("content12").classList.contains("hidden") ||
                document.getElementById("content16") && !document.getElementById("content16").classList.contains("hidden")) {
                const scrollHeight = document.documentElement.scrollHeight;
                const clientHeight = window.innerHeight;
                const scrollTop = document.documentElement.scrollTop;
                if (scrollHeight - clientHeight <= scrollTop + 1) {
                    if (!this.isLoading) {
                        this.showHistoryData(kind);
                    }
                }
            }
        });
    }

    goconfirmrequest(info) {
        document.getElementById('confirm-request-amount2').textContent = info["requesttransfermoney"];
        document.getElementById('confirm-transfer-amount2').textContent = info["transfermoney"];
        document.getElementById('confirm-bank2').textContent = info["bankname"];
        document.getElementById('confirm-account-type2').textContent = info["accounttype"];
        document.getElementById('confirm-branch-code2').textContent = info["branchcode"];
        document.getElementById('confirm-account-number2').textContent = info["accountnumber"];
        document.getElementById('confirm-account-name-sei2').textContent = info["accountnamesei"];
        document.getElementById('confirm-account-name-mei2').textContent = info["accountnamemei"];
        showContent('content17');
    }

    async inithistory(kind = 'history') {
        await this.showHistoryData(kind);
        this.historyScrollEvent(kind);
    }
}
export default HistoryManager;


export function initcontent9(){
    const cointoptext = document.getElementById('cointoptext');
    getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'coin'), 'coin'))
    .then(coinSnapshot => {
      if (coinSnapshot.exists()) {
        const profitData = coinSnapshot.data();
        const num = profitData['coin'];
        cointoptext.textContent = num;
      }
    });
}

export function initcontent10(){
    const profittoptext = document.getElementById('profittoptext');
    getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'profit'), 'profit'))
    .then(followerlistSnapshot => {
      if (followerlistSnapshot.exists()) {
        const profitData = followerlistSnapshot.data();
        const num = profitData['profit'];
        profittoptext.textContent = '売上　' + num + '円';
      }
    });
}

export function initcontent14_2(){
    const profittoptext = document.getElementById('profittextinput');
    getDoc(doc(collection(db, 'users', auth.currentUser.uid, 'profit'), 'profit'))
    .then(followerlistSnapshot => {
      if (followerlistSnapshot.exists()) {
        const profitData = followerlistSnapshot.data();
        const num = profitData['profit'];
        profittoptext.value = num;
      }
    });
}

export function initcontent17(){
    const arrow_left17 = document.getElementById('arrow-left17');
    arrow_left17.addEventListener('click', function (event) {
        showContent('content16');
    });
}

export function initcontent14(info){
    const arrow_left7 = document.getElementById('arrow-left7');
    arrow_left7.addEventListener('click', function (event) {
        showContent('content13',info);
    });
      
    var info14 = info;

    const accountNumberInput = document.getElementById('accountNumberInput');
    const accountNumberError = document.getElementById('accountNumberError14');
    const profittotal = document.getElementById('profittotal');

    
    
    accountNumberInput.addEventListener('input', function(event) {
      const inputValue = accountNumberInput.value.trim();
      const numberPattern = /^[0-9]+$/;
    
      if (!numberPattern.test(inputValue)) {
        const filteredValue = inputValue.replace(/[^0-9]/g, '');
        accountNumberInput.value = filteredValue;
        accountNumberError.classList.remove('hidden');
      } else {
        profittotal.value = 0 >= inputValue - 200 ? 0 : inputValue - 200;
        accountNumberError.classList.add('hidden');
      }
    });

    // transferForm2.removeEventListener('submit', handleSubmit);
    const transferForm2 = document.getElementById('transferForm2');
    const profittextinput = document.getElementById('profittextinput');

    transferForm2.addEventListener('submit', function(event) {
        event.preventDefault(); 

        var errorcount = 0;
        resetErrorMessages();

        // Validate account number
        const numberPattern = /^[0-9]+$/;
        const accountNumberInput = transferForm2.querySelector('input[name="accountNumber"]');
        const accountNumber = accountNumberInput.value.trim();
        const profittext = profittextinput.value.trim();
        info14["requesttransfermoney"] = parseInt(accountNumber, 10);
        info14["transfermoney"] = parseInt(accountNumber, 10) - 200;

        
        if (!numberPattern.test(profittext)) {
            alert('エラーが発生しました。時間が経ってからもう一度お試しください');
            errorcount += 1;
        }
        
        if(parseInt(profittext, 10) < parseInt(accountNumber, 10)){
            displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額は売上金額までで申請可能です');
            errorcount += 1;
        }

        if (!numberPattern.test(accountNumber)) {
            displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額を正しく入力してください (数値のみ)');
            errorcount += 1;
        }

        if (!isValidAmount(accountNumber)) {
            displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額は201円以上から可能です');
            errorcount += 1;
          }

        if(errorcount !== 0){
            return;
        }
        
        showContent('content15',info14);

    });
}


export function fillInfo(info) {
    document.getElementById('confirm-request-amount').textContent = info["requesttransfermoney"];
    document.getElementById('confirm-transfer-amount').textContent = info["transfermoney"];
    document.getElementById('confirm-bank').textContent = info["bankname"];
    document.getElementById('confirm-account-type').textContent = info["accounttype"];
    document.getElementById('confirm-branch-code').textContent = info["branchcode"];
    document.getElementById('confirm-account-number').textContent = info["accountnumber"];
    document.getElementById('confirm-account-name-sei').textContent = info["accountnamesei"];
    document.getElementById('confirm-account-name-mei').textContent = info["accountnamemei"];
}

initcontent13();
function initcontent13(){

var info = {};
const transferForm = document.getElementById('transferForm');
    transferForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        var errorcount = 0;
        resetErrorMessages();

        // Validate bank name selection
        const bankName = transferForm.querySelector('select[name="bankName"]').value;
        info['bankname'] = bankName;
        if (bankName === '') {
            displayErrorMessage('bankName', 'bankNameError', '銀行名を選択してください。');
            errorcount += 1;
        }

        // Validate account type selection
        const bankType = transferForm.querySelector('select[name="bankType"]').value;
        info['accounttype'] = bankType;
        if (bankType === '') {
            displayErrorMessage('bankType', 'bankTypeError', '口座種別を選択してください。');
            errorcount += 1;
        }

        // Validate branch code
        const branchCodeInput = transferForm.querySelector('input[name="branchCode"]');
        const branchCode = branchCodeInput.value.trim();
        info['branchcode'] = parseInt(branchCode, 10);
        if (!/^\d{3}$/.test(branchCode)) {
            displayErrorMessage('branchCode', 'branchCodeError', '支店コードを正しく入力してください (数字3桁)。');
            errorcount += 1;
        }
        if (branchCode.length > 3) {
            branchCode = branchCode.slice(0, 3);
        }

        // Validate account number
        const accountNumberInput = transferForm.querySelector('input[name="accountNumber"]');
        const accountNumber = accountNumberInput.value.trim();
        info['accountnumber'] = parseInt(accountNumber, 10);
        if (!/^\d{7}$/.test(accountNumber)) {
            displayErrorMessage('accountNumber', 'accountNumberError', '口座番号を正しく入力してください (数字7桁)。');
            errorcount += 1;
        }
    

        // Validate account holder's name (sei)
        const accountHolderSei = transferForm.querySelector('input[name="accountHolderSei"]').value;
        info['accountnamesei'] = accountHolderSei;
        if (accountHolderSei.trim() === '') {
            displayErrorMessage('accountHolderSei', 'accountHolderSeiError', '口座名義(セイ)を入力してください。');
            errorcount += 1;
        }

        // Validate account holder's name (mei)
        const accountHolderMei = transferForm.querySelector('input[name="accountHolderMei"]').value;
        info['accountnamemei'] = accountHolderMei;
        if (accountHolderMei.trim() === '') {
            displayErrorMessage('accountHolderMei', 'accountHolderMeiError', '口座名義(メイ)を入力してください。');
            errorcount += 1;
        }

        if(errorcount !== 0){
            return;
        }
        
        console.log(info);
        showContent('content14',info);
    });


    const accountNumber = document.getElementById('accountNumber');

    accountNumber.addEventListener('input', function(event) {
      const inputValue = accountNumber.value.trim();

      if (inputValue.length > 7) {
        accountNumber.value = inputValue.slice(0, 7); // 最初の7桁のみを保持
      }
    });

    const branchCode = document.getElementById('branchCode');
    branchCode.addEventListener('input', function(event) {
        const inputValue = branchCode.value.trim();
        if (inputValue.length > 3) {
            branchCode.value = inputValue.slice(0, 3); // 最初の7桁のみを保持
        }
    });

}
    // const transferForm2 = document.getElementById('transferForm2');
    // const profittextinput = document.getElementById('profittextinput');
    
    
    // function handleSubmit(event) {
    //     event.preventDefault(); 
    
    //     var errorcount = 0;
    //     resetErrorMessages();
    
    //     // Validate account number
    //     const numberPattern = /^[0-9]+$/;
    //     const accountNumberInput = transferForm2.querySelector('input[name="accountNumber"]');
    //     const accountNumber = accountNumberInput.value.trim();
    //     const profittext = profittextinput.value.trim();
    
        
    //     if (!numberPattern.test(profittext)) {
    //         alert('エラーが発生しました。時間が経ってからもう一度お試しください');
    //         errorcount += 1;
    //     }
        
    //     if(parseInt(profittext, 10) < parseInt(accountNumber, 10)){
    //         displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額は売上金額までで申請可能です');
    //         errorcount += 1;
    //     }
    
    //     if (!numberPattern.test(accountNumber)) {
    //         displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額を正しく入力してください (数値のみ)');
    //         errorcount += 1;
    //     }
    
    //     if (!isValidAmount(accountNumber)) {
    //         displayErrorMessage('accountNumber', 'accountNumberError14', '振込申請金額は201円以上から可能です');
    //         errorcount += 1;
    //       }
    
    //     if(errorcount !== 0){
    //         return;
    //     }
    //     console.log('errorsubmit');
    // }
    
    // transferForm2.addEventListener('submit', handleSubmit);


    export function initcontent15(info) {
        const arrow_left8 = document.getElementById('arrow-left8');
        const confirm_button = document.getElementById('confirm-button');
      
        // arrow-left8 のクリックイベントを設定
        addOrReplaceEventListener(arrow_left8, 'click', handleArrowLeftClick);
      
        // confirm-button のクリックイベントを設定
        addOrReplaceEventListener(confirm_button, 'click', handleConfirmButtonClick);
      
        // info を埋め込む関数
        fillInfo(info);
      
        function handleArrowLeftClick(event) {
          // arrow-left8 がクリックされた時の処理
          showContent('content14', info);
        }
      
        function handleConfirmButtonClick(event) {
          // confirm-button がクリックされた時の処理
          Execute(info);
        }
      
        // イベントリスナーを追加または置き換える関数
        function addOrReplaceEventListener(element, eventName, handler) {
          if (element) {
            // すでに同じイベントが登録されている場合は削除
            element.removeEventListener(eventName, handler);
            // 新しいイベントを追加
            element.addEventListener(eventName, handler);
          }
        }
      }

    function resetErrorMessages() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(function(errorMessage) {
            errorMessage.classList.add('hidden');
        });
    }

    function displayErrorMessage(inputName, errorId, message) {
        const errorMessage = document.getElementById(errorId);
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    function isValidAmount(inputValue) {
        // 正規表現で数値のみをチェック
        const numberPattern = /^[0-9]+$/;
        if (!numberPattern.test(inputValue)) {
          return false; // 数値でない場合は無効
        }
      
        // 数値に変換して201以上かどうかを判定
        const amount = parseInt(inputValue, 10); // 10進数の整数に変換
        return amount >= 201;
      }



    const selectElements = document.querySelectorAll('.dynamic-width');

    selectElements.forEach(function(selectElement) {
        // 初期の幅を設定する
        const initialWidth = calculateMaxWidth(selectElement);
        // 最初に設定した幅を適用する
        selectElement.style.width = initialWidth + 'px';
        const selectedOption = selectElement.options[selectElement.selectedIndex];
        const selectedOptionWidth = calculateTextWidth(selectedOption.textContent);
        selectElement.style.width = (selectedOptionWidth + 20) + 'px'; 
        // 選択されたオプションが変更された時に幅を調整する
        selectElement.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const selectedOptionWidth = calculateTextWidth(selectedOption.textContent);
            this.style.width = (selectedOptionWidth + 20) + 'px'; 
        });
    });

    function calculateMaxWidth(selectElement) {
        let maxWidth = 0;
        Array.from(selectElement.options).forEach(function(option) {
            const optionWidth = calculateTextWidth(option.textContent);
            if (optionWidth > maxWidth) {
                maxWidth = optionWidth;
            }
        });
        return maxWidth + 20; // 必要に応じて余白を追加
    }

    function calculateTextWidth(text) {
        const tempElement = document.createElement('span');
        tempElement.style.visibility = 'hidden';
        tempElement.style.whiteSpace = 'nowrap'; // 文字が折り返されないようにする
        tempElement.style.position = 'absolute'; // DOMから外れた位置に配置する
        tempElement.textContent = text;
        if(isMobileDevice){
            tempElement.style.fontSize = '22px';
        }
        document.body.appendChild(tempElement);
        const width = tempElement.offsetWidth;
        document.body.removeChild(tempElement);

        return width;
    }

    function isMobileDevice() {
        var userAgent = navigator.userAgent.toLowerCase();
        return userAgent.includes('mobile') || userAgent.includes('android') ||
          userAgent.includes('iphone') || userAgent.includes('ipad') ||
          userAgent.includes('windows phone') || window.innerWidth <= 600;
      }

    function Execute(info){
        const result = window.confirm("申請をします。");
      
        if (result) {
            const confirm_button =  document.getElementById('confirm-button');
            confirm_button.disabled = true;
            complete(info);
        }
      }
    

    function complete(info) {
        const requestHistoryRef = doc(collection(db, 'users', auth.currentUser.uid, 'requesthistory'));
        const requestRef = doc(collection(db, 'request'));
        const profitRef = doc(collection(db, 'users', auth.currentUser.uid, 'profit'),"profit");
        getDoc(profitRef)
        .then(profitSnapshot => {
            if (profitSnapshot.exists()) {
                const profitData = profitSnapshot.data();
                const profit2 = profitData['profit'];
                const profit = profit2 - parseInt(info["requesttransfermoney"]);
                info.profit = profit2;
                info.uid = auth.currentUser.uid;
                info.documentid = requestHistoryRef.id;
                info.requestdocumentid = requestRef.id;
                info.status = "申請中";
                info.date = serverTimestamp();
                setDoc(requestHistoryRef, info);
                updateDoc(profitRef, { 'profit': profit });
                setDoc(requestRef, info)  .then(() => {
                    
                    window.alert('申請が完了しました。');
                    showContent('content1');
                    initializeContents();
                  })
                  .catch((error) => {
                    window.alert('申請が失敗しました。');
                    confirm_button.disabled = false;
                  });
            }
        });
      }

// 各コンテンツエリアを初期化する関数
function initializeContents() {
    // content13の初期化
    const content13 = document.getElementById('content13');
    if (content13) {
        const transferForm = document.getElementById('transferForm');
        if (transferForm) {
            transferForm.reset(); // フォームのリセット
            const bankNameSelect = transferForm.querySelector('select[name="bankName"]');
            const bankTypeSelect = transferForm.querySelector('select[name="bankType"]');
            if (bankNameSelect) bankNameSelect.selectedIndex = 0; // 初期値に設定
            if (bankTypeSelect) bankTypeSelect.selectedIndex = 0; // 初期値に設定
            const errorMessages = transferForm.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.classList.add('hidden')); // エラーメッセージを非表示にする
        }
    }

    // content14の初期化
    const content14 = document.getElementById('content14');
    if (content14) {
        const transferForm2 = document.getElementById('transferForm2');
        if (transferForm2) {
            transferForm2.reset(); // フォームのリセット
            const profittextinput = document.getElementById('profittextinput');
            const accountNumberInput = document.getElementById('accountNumberInput');
            const profittotal = document.getElementById('profittotal');
            if (profittextinput) profittextinput.value = ''; // 値をリセット
            if (accountNumberInput) accountNumberInput.value = ''; // 値をリセット
            if (profittotal) profittotal.value = ''; // 値をリセット
            const errorMessages = transferForm2.querySelectorAll('.error-message');
            errorMessages.forEach(msg => msg.classList.add('hidden')); // エラーメッセージを非表示にする
        }
    }

    // content15の初期化
    const content15 = document.getElementById('content15');
    if (content15) {
        const confirmValues = content15.querySelectorAll('.confirm-value');
        confirmValues.forEach(span => {
            span.textContent = ''; // 値をリセット
        });
    }

    // content16の初期化
    const content16 = document.getElementById('content16');
    if (content16) {
        // 特にリセットする内容がない場合もある
    }

    // content17の初期化
    const content17 = document.getElementById('content17');
    if (content17) {
        const confirmValues2 = content17.querySelectorAll('.confirm-value');
        confirmValues2.forEach(span => {
            span.textContent = ''; // 値をリセット
        });
    }
}
