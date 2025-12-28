import { initializeApp} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js';
import { getFirestore ,collection,doc,getDoc,updateDoc, setDoc} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { app, db, auth } from "./utils.js";

let subscriptionid;
let savenext;

export async function signIn() {
    return new Promise(async (resolve, reject) => {
      auth.onAuthStateChanged(async user => {
        if(auth.currentUser.uid !== memberuid){
            alert("エラーが発生しました。");
            reject('error');
            window.history.back();
            return;
        }
        if (user) {
          resolve(user);
        } else {
            alert("サインインしてからもう一度お試しください");
        }
      });
    });
  }
const appId = 'sq0idp-OJzNxlLl5SaDlmbtE2EDEA';
const locationId = 'LWEA62NZ2M2KF';

async function retrieveCustomerById(customerid) {
    const response = await fetch('../square/retrieve_customer.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ customerid: customerid })
    });

    if (response.ok) {
        const data = await response.json();
        return data; 
    } else {
        throw new Error('Failed to retrieve customer');
    }
}


async function initializeCard(payments) {
    const card = await payments.card();
    await card.attach('#card-container');
    return card;
}

function validateEmail(email) {
    // メールアドレスの正規表現
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 基本的な形式のみを検証
    return emailRegex.test(email);
}

function validatePhoneNumber(phoneNumber) {
    // 電話番号の正規表現（9桁から13桁の数字）
    const phoneRegex = /^\d{9,12}$/; // 9桁から13桁の数字
    return phoneRegex.test(phoneNumber);
}

document.addEventListener('DOMContentLoaded', async function () {
    let card;
    let customerdb;
    let customerid;
    var savedcustomerid = false;
    // const phoneNumberInput = document.querySelector('input[name="phone"]');
    // const emailInput = document.querySelector('input[name="email"]');
    // const firstNameInput = document.querySelector('input[name="firstName"]');
    // const lastNameInput = document.querySelector('input[name="lastName"]');
    try {
        const user = await signIn();
        if(!await getchecker()){
            alert("エラーが発生しました。");
            window.history.back();
        }
        // customerdb = doc(db, "users", user.uid, 'squareinfo', 'customerid');
        // const postsSnapshot = await getDoc(customerdb);

        // if (postsSnapshot.exists()) {
        //     savedcustomerid = true;
        //     customerid = postsSnapshot.data().customerid;
        //     retrieveCustomerById(customerid)
        //         .then(data => {
        //                 const customer = data.customer;
        //                 const givenName = customer.given_name; // 名前
        //                 const familyName = customer.family_name; // 名字
        //                 const emailAddress = customer.email_address; // メールアドレス
        //                 const phoneNumber = customer.phone_number; // 電話番号
        //                 phoneNumberInput.value = phoneNumber;
        //                 emailInput.value = emailAddress;
        //                 firstNameInput.value = givenName;
        //                 lastNameInput.value = familyName;
                      
        //         })
        //         .catch(error => {
        //             savedcustomerid = false;
        //             console.error('Error retrieving customer:', error);
        //         });

        // } else {
        //     savedcustomerid = false;
        // }

        if (!window.Square) {
            throw new Error('Square.js failed to load properly');
        }
        const payments = window.Square.payments(appId, locationId);        
        try {
            card = await initializeCard(payments);
        } catch (e) {
            alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
            console.error('Initializing Card failed', e);
            return;
        }

    } catch (error) {
        alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
        alert(error.message);
    }

    
    async function handlePaymentMethodSubmission(event, paymentMethod,customerdb,customerid0) {
        event.preventDefault();
        const phoneNumberInput = document.querySelector('input[name="phone"]');
        const emailInput = document.querySelector('input[name="email"]');
        const firstNameInput = document.querySelector('input[name="firstName"]');
        const lastNameInput = document.querySelector('input[name="lastName"]');
        const phonealart = document.getElementById('phone-form-alart');
        const emailalart = document.getElementById('mail-form-alart');
        const namealart = document.getElementById('name-form-alart');
        const phonealart2 = document.getElementById('phone-form-alart2');
        const emailalart2 = document.getElementById('mail-form-alart2');
        const namealart2 = document.getElementById('name-form-alart2');

        var error = false;
        if(phoneNumberInput.value === ''){
            phonealart.classList.remove('hidden');
            phonealart2.textContent = '電話番号を入力してください';
            error = true;
        }else{
            if(!validatePhoneNumber(phoneNumberInput.value)){
                phonealart.classList.remove('hidden');
                phonealart2.textContent = '正しい電話番号を入力してください';
                error = true;
            }else{
                phonealart.classList.add('hidden');
            }
        }
        if(emailInput.value === ''){
            emailalart.classList.remove('hidden');
            emailalart2.textContent = 'メールアドレスを入力してください';
            error = true;
        }else{
            if(!validateEmail(emailInput.value)){
                emailalart.classList.remove('hidden');
                emailalart2.textContent = '正しいメールアドレス形式で入力してください';
                error = true;
            }else{
                emailalart.classList.add('hidden');
            }
        }
        if(firstNameInput.value === ''){
            namealart.classList.remove('hidden');
            namealart2.textContent = '氏名を入力してください';
            error = true;
        }else{
            namealart.classList.add('hidden');
        }
        if(lastNameInput.value === ''){
            namealart.classList.remove('hidden');
            namealart2.textContent = '氏名を入力してください';
            error = true;
        }else{
            namealart.classList.add('hidden');
        }




        if(error){
            return;
        }

        try {
            if(!await getchecker()){
                alert("エラーが発生しました。");
                window.history.back();
            }
            
            cardButton.disabled = true;
            const token = await tokenize(paymentMethod);
            const customerid = await getcustomer(savedcustomerid,customerdb,customerid0);
            var card_id = await setcard(token,customerid);
            // const customerdata = await retrieveCustomerById(customerid);
            // const customer = customerdata.customer;
            // const cards = customer.cards;
            // const lastCard = cards[cards.length - 1];
            // card_id = lastCard.id;
            const subsc_vari_id = await getvariationid();
            await savecancelsubscriptiontoupgrade();
            await setnext();
            await createsubscription(customerid,card_id,subsc_vari_id);
            await setchecker();
            
            displayPaymentResults('SUCCESS');
        } catch (e) {
            // alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
            await resetnext();
            cardButton.disabled = false;
            displayPaymentResults('FAILURE');
            console.error(e.message);
        }
    }


    const cardButton = document.getElementById('card-button');
    cardButton.classList.add('card-button');
    cardButton.addEventListener('click', async function (event) {
        await handlePaymentMethodSubmission(event, card,customerdb,customerid);
    });

});


function checkCardExist(customerId, inputCard) {
    retrieveCustomerById(customerId)
        .then(data => {
            const cards = data.customer.cards;
            
            // 入力されたカード情報と顧客のカード情報を比較する
            const isCardExist = cards.some(card => {
                return (
                    card.card_brand === inputCard.card_brand &&
                    card.exp_month === inputCard.exp_month &&
                    card.exp_year === inputCard.exp_year &&
                    card.last_4 === inputCard.last_4
                );
            });

            if (isCardExist) {
                console.log('同じカードが存在します');
            } else {
                console.log('同じカードは存在しません');
            }
        })
        .catch(error => {
            console.error('顧客情報の取得中にエラーが発生しました:', error);
        });
}

async function createsubscription(customerid,card_id,subsc_vari_id){
    const data = {
        customerid: customerid,
        card_id: card_id,
        subsc_vari_id:subsc_vari_id,
        memberuid:memberuid,
        lebel:lebel
        };
    
        const paymentResponse = await fetch('../square/createsubscription.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        const responseData = await paymentResponse.json(); 
        if(!paymentResponse.ok){
            alert("サブスクリプションに失敗しました");
        }
}


async function getvariationid(){
    const data = {
        money: money,
        owneruid: owneruid
        };
    
        const paymentResponse = await fetch('../square/variation.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        const responseData = await paymentResponse.json(); 
        return responseData.variation_id;
}

async function getcustomer(savedcustomerid,customerdb,customerid) {
    const phoneNumberInput = document.querySelector('input[name="phone"]');
    const emailInput = document.querySelector('input[name="email"]');
    const firstNameInput = document.querySelector('input[name="firstName"]');
    const lastNameInput = document.querySelector('input[name="lastName"]');
    const phoneNumberValue = phoneNumberInput.value;
    const emailValue = emailInput.value;
    const firstNameValue = firstNameInput.value;
    const lastNameValue = lastNameInput.value;
    const data = {
        givenName: firstNameValue,
        familyName: lastNameValue,
        emailAddress: emailValue,
        phoneNumber: phoneNumberValue,
        uid: memberuid
        };
    
    if(!savedcustomerid){
        const paymentResponse = await fetch('../square/createcustomer.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
    if (paymentResponse.ok) {
        const responseData = await paymentResponse.json(); 
        if (responseData.success) {
            // setDoc(customerdb,{'customerid':responseData.id});
            return responseData.id; // 顧客IDを返す
        } else {
            // alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
            throw new Error('Failed to create customer: ' + responseData.errors); // エラーメッセージを含めてエラーをスローする
        }
    } else {
        // alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
        throw new Error('Failed to fetch: ' + paymentResponse.status); // エラーメッセージを含めてエラーをスローする
    }
    }else{
        // data['customerid'] = customerid;
        // const paymentResponse = await fetch('../square/createcustomer2.php', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify(data),
        // });
        // return customerid;
    }
}

async function setcard(token, customerid) {
    const data = {
        token: token,
        customerid: customerid
    };

    try {
        const response = await fetch('../square/createcard.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const responseData = await response.json();
        if (responseData.error) {
            console.error('Error:', responseData.error);
            return null; // エラーが発生した場合は何らかの対処を行う
        } else {
            const cardId = responseData.card_id;
            console.log('Card ID:', cardId);
            return cardId;
        }
    } catch (error) {
        console.error('Fetch Error:', error);
        return null; // エラーが発生した場合は何らかの対処を行う
    }
}


async function tokenize(paymentMethod) {
    const tokenResult = await paymentMethod.tokenize();
    if (tokenResult.status === 'OK') {
        return tokenResult.token;
    } else {
        let errorMessage = `Tokenization failed-status: ${tokenResult.status}`;
        if (tokenResult.errors) {
            errorMessage += ` and errors: ${JSON.stringify(
                tokenResult.errors
            )}`;
        }
        // alert("処理に失敗しました。もう一度ご確認の上、お試しください。");
        throw new Error(errorMessage);
    }
}


async function getchecker(){
    const Doc = await getDoc(doc(collection(db,'users',auth.currentUser.uid,'check'),'check'));
    if (Doc.exists()) {
        const checkdata = Doc.data();
        if(checkdata[owneruid] && checkdata[owneruid] === true){
            return false;
        }
    }
    const checkerlistSnapshot = await getDoc(doc(collection(db, 'users',auth.currentUser.uid,'owner'),owneruid));
    if (checkerlistSnapshot.exists()) {
        const ownerdata = checkerlistSnapshot.data();
        if(ownerdata['subscriptionlebel'] && ownerdata['subscriptionlebel'] >= lebel){
            return false;
        }else{
            return true;
        }
    }else{
        return true;
    }
}

async function setchecker(){
    const Ref = doc(collection(db,'users',auth.currentUser.uid,'check'),'check');
    await setDoc(Ref, { [owneruid]: true }, { merge: true })
    .catch((error) => {
      console.log(error);
    });
}

async function setnext() {
    const ref = doc(collection(db, 'users', auth.currentUser.uid, 'owner'), owneruid);
    try {
        await setDoc(ref, { 'next': lebel }, { merge: true });
        console.log('ドキュメントが更新または新規作成されました。');
    } catch (error) {
        throw new Error('データの設定中にエラーが発生しました: ' + error.message);
    }
}


async function resetnext(){
    if(savenext){
        const Ref = doc(collection(db,'users',auth.currentUser.uid,'owner'),owneruid);
        await setDoc(Ref, { 'next': savenext }, { merge: true })
        .catch((error) => {
        console.log(error);
        });
    }   
}

async function savecancelsubscriptiontoupgrade(){
    const ownerdoc = await getDoc(doc(collection(db, "users",auth.currentUser.uid,'owner'), owneruid));
    if (ownerdoc.exists()) {
        const ownerdata = ownerdoc.data();
        savenext = ownerdata.next;
        var serverUnixTimestamp = await getCurrentUnixTimestamp();
        if (ownerdata.date && ownerdata.date <= serverUnixTimestamp) {
            return;
        }
        if(ownerdata['subscriptionid']){
            subscriptionid = ownerdata['subscriptionid'];
        }else{
            return;
        }
    }else{
        return;
    }
}

async function docancelsubscriptiontoupgrade(){
    if(!subscriptionid){
        return;
    }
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
            const doc0 = doc(collection(db, "users", auth.currentUser.uid, 'savesubscription'), 'savesubscription');
            updateDoc(doc0, { [subscriptionid]: false }).then(() => {
            });
        }

    } catch (error) {
        console.error('Error during subscription change:', error);
    }
}

async function getCurrentUnixTimestamp() {
    try {
        const response = await fetch('https://worldtimeapi.org/api/ip');
        const data = await response.json();
        const unixTimestamp = data.unixtime;
        return unixTimestamp;
    } catch (error) {
        throw error;
    }
  }

async function displayPaymentResults(status) {
    if (status === 'SUCCESS') {
        await docancelsubscriptiontoupgrade();
        alert("購入が完了しました。反映されるまで少しお時間がかかる場合がございます。");
        window.history.back();
    } else {
        alert("購入が失敗しました。時間が経ってからもう一度お試しください。");
    }

} 