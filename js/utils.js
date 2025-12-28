import { initializeApp} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js';
import { getAuth} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js';
import { getFirestore} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';

// const firebaseConfig = {
//     apiKey: "AIzaSyCCRpgSJij41XBmDt_EeV5lOppXGJp2LjI",
//     authDomain: "identity-community-10a4b.firebaseapp.com",
//     databaseURL: "https://identity-community-10a4b-default-rtdb.asia-southeast1.firebasedatabase.app",
//     projectId: "identity-community-10a4b",
//     storageBucket: "identity-community-10a4b.appspot.com",
//     messagingSenderId: "109043834187",
//     appId: "1:109043834187:web:3b75a9392a923c03769cce",
//     measurementId: "G-CDPM0EV2LQ"
//   };
  const firebaseConfig = {
    apiKey: "AIzaSyDUQFu8AXVInc3IxTvl-qwyPSvQiCwmLJA",
    authDomain: "auto-59643.firebaseapp.com",
    projectId: "auto-59643",
    storageBucket: "auto-59643.appspot.com",
    messagingSenderId: "34236319104",
    appId: "1:34236319104:web:d44108ce1c2e23275aad65",
    measurementId: "G-RTD03LT65R"
  };
  
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);
  export {app, db, auth };