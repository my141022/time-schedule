import { app, db, auth } from "./utils.js";
import { signInWithEmailAndPassword, fetchSignInMethodsForEmail,signOut ,EmailAuthProvider,linkWithCredential,sendEmailVerification,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js';

// signOut(auth).then(function() {
//   console.log('aaaa');
// }).catch(function(error) {
//   console.log('bbbb');
// });
var signInForm = document.getElementById('signInForm');
var logInForm = document.getElementById('logInForm');
logInForm.addEventListener("submit", function(event) {
  event.preventDefault();
});
signInForm.addEventListener("submit", function(event) {
  event.preventDefault();
});


export async function initsignin() {
  var emailInput = document.getElementById('signinemail');
  var overlay_SignIn = document.getElementById('overlay_SignIn');
  var showsignin = document.getElementById('showsignin');
  showsignin.addEventListener('click', function (event) {
    overlay_SignIn.classList.remove('hidden');
  });
  var showsignin2 = document.getElementById('showsignin2');
  showsignin2.addEventListener('click', function (event) {
    overlay_SignIn.classList.remove('hidden');
  });

  // if (!auth.currentUser.isAnonymous && isEmailVerified()) {
  //   emailInput.value = auth.currentUser.email;
  // }

  var signinbutton = document.getElementById('signinbutton');
  signinbutton.addEventListener('click', function (event) {
    event.preventDefault();
    var user = auth.currentUser;
    var emailError = document.getElementById('signinerror1');
    var passwordError = document.getElementById('signinerror2');

    var emailInput = document.getElementById('signinemail');
    var passwordInput = document.getElementById('signinpassword');

    var emailValue = emailInput.value;
    var passwordValue = passwordInput.value;

    if (!user.isAnonymous) {
      if (!isEmailVerified()) {
        if (emailValue !== user.email) {
          alert('すでに登録済みのメールアドレスがあります。');
          return;
        }else{
          var logIncontainer = document.getElementById('signIncontainer');
          logIncontainer.classList.add('hidden');
          var signIncontainer = document.getElementById('EULAcontainer');
          signIncontainer.classList.remove('hidden');
          return;
        }
      }else{
        alert('すでにサインイン済みです。');
        return;
      }
    }

    if (!isValidEmail(emailValue)) {
      emailError.innerText = "無効なメールアドレスです。";
      emailError.classList.remove('hidden');
      return;
    } else {
      emailError.classList.add('hidden');
    }


    if (!isPasswordValid(passwordValue)) {
      passwordError.innerText = "パスワードは8文字以上である必要があります。";
      passwordError.classList.remove('hidden');
      return;
    } else {
      passwordError.classList.add('hidden');
    }

    var credential = EmailAuthProvider.credential(emailValue, passwordValue);
    linkWithCredential(auth.currentUser,credential)
      .then(function (usercred) {
        var user = usercred.user;
        console.log("メールアドレスとパスワードを匿名アカウントに紐づけました。", user);
        var EULAcontainer = document.getElementById('EULAcontainer');
        EULAcontainer.classList.remove('hidden');
        var signIncontainer = document.getElementById('signIncontainer');
        signIncontainer.classList.add('hidden');
      })
      .catch(function (error) {
        try {
          fetchSignInMethodsForEmail(auth,emailValue).then((signInMethods) => {
          if (signInMethods.length !== 0) {
            emailError.innerText = 'このメールアドレスはすでに使用されています。';
            emailError.classList.remove('hidden');
            return;
          }
        });
    } catch (error) {
          console.error("エラーが発生しました:", error);
        }
        if (error.code === "auth/email-already-in-use") {
          emailError.innerText = "このメールアドレスはすでに使用されています。";
          emailError.classList.remove('hidden');
          return;
        } else {
          emailError.innerText = "エラーが発生しました。";
          emailError.classList.remove('hidden');
        }
      });

  });

  var backSignin = document.getElementById('backSignin');
  backSignin.addEventListener('click', function (event) {
    var logIncontainer = document.getElementById('logIncontainer');
    logIncontainer.classList.add('hidden');
    var signIncontainer = document.getElementById('signIncontainer');
    signIncontainer.classList.remove('hidden');
  });

  var loginbutton = document.getElementById('loginbutton');
  loginbutton.addEventListener('click', function (event) {
    event.preventDefault();
    loginWithEmailPassword();
  });

  var gologin = document.getElementById('gologin');
  gologin.addEventListener('click', function (event) {
    var logIncontainer = document.getElementById('logIncontainer');
    logIncontainer.classList.remove('hidden');
    var signIncontainer = document.getElementById('signIncontainer');
    signIncontainer.classList.add('hidden');
  });

  var EULAagree = document.getElementById('EULAagree');
  EULAagree.addEventListener('click', function (event) {
    var EULAcontainer = document.getElementById('EULAcontainer');
    EULAcontainer.classList.add('hidden');
    var mailsendcontainer = document.getElementById('mailsendcontainer');
    mailsendcontainer.classList.remove('hidden');
    sendEmailVerificationfunc();
    listenForEmailVerification();
  });

  var EULdisAagree = document.getElementById('EULdisAagree');
  EULdisAagree.addEventListener('click', function (event) {
    var EULAcontainer = document.getElementById('EULAcontainer');
    EULAcontainer.classList.add('hidden');
    const signIncontainer = document.getElementById('signIncontainer');
    signIncontainer.classList.remove('hidden');
  });
}

var resend_button = document.getElementById('resend-button');
resend_button.addEventListener('click', function (event) {
  sendEmailVerificationfunc();
  alert('確認メールが再送信されました。平均2〜3分ほどかかります。');
});

function isanonymous() {
  if (user) {
    // ユーザーが匿名ユーザーでない場合の処理
    if (!user.isAnonymous) {
      console.log("ユーザーは匿名ユーザーではありません。");
      // ここに処理を追加
    } else {
      console.log("ユーザーは匿名ユーザーです。");
      // ここに処理を追加
    }
  } else {
    console.log("ユーザーが見つかりません。");
  }
}


function isValidEmail(email) {
  // メールアドレスの正規表現パターン
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // メールアドレスの形式が正しいかどうかを確認
  return pattern.test(email);
}


function isPasswordValid(password) {
  // パスワードの長さが8文字以上かどうかを確認
  return password.length >= 8;
}

function isPasswordValid2(password) {
  // パスワードの長さが8文字以上かどうかを確認
  return password.length >= 6;
}

function isEmailVerified() {
  var user = auth.currentUser;
  return user.emailVerified;
}

async function loginWithEmailPassword() {
    const emailValue = document.getElementById("loginemail").value;
    const passwordValue = document.getElementById("loginpassword").value;
    var emailError = document.getElementById('loginerror1');
    var passwordError = document.getElementById('loginerror2');
    emailError.classList.add('hidden');
    passwordError.classList.add('hidden');

    if (!isValidEmail(emailValue)) {
      emailError.innerText = "無効なメールアドレスです。";
      emailError.classList.remove('hidden');
      return;
    } else {
      emailError.classList.add('hidden');
    }

    // try {
    //   const signInMethods = await fetchSignInMethodsForEmail(auth,emailValue);
    //   if (signInMethods.length === 0) {
    //     emailError.innerText = '入力されたメールアドレスに対応するアカウントが見つかりませんでした。';
    //     emailError.classList.remove('hidden');
    //     return;
    //   }
    // } catch (error) {
    //   console.error("エラーが発生しました:", error);
    // }


    if (!isPasswordValid2(passwordValue)) {
      passwordError.innerText = "無効なパスワードです。";
      passwordError.classList.remove('hidden');
      return;
    } else {
      passwordError.classList.add('hidden');
    }

    if (auth.currentUser.isAnonymous) {
      if (confirm("現在のアカウントは匿名ログインのユーザーです。ログインをした場合、現在のアカウントにアクセスできなくなります。続行しますか？")) {
        signInWithEmailAndPassword(auth,emailValue, passwordValue)
        .then((userCredential) => {
          const user = userCredential.user;
          alert("ログイン成功");
          location.reload();
        })
        .catch((error) => {
          let errorAlertMessage = '';
          emailError.innerText = "ログインに失敗しました";
          emailError.classList.remove('hidden');
        });
      }
    } else {
      signInWithEmailAndPassword(auth,emailValue, passwordValue)
      .then((userCredential) => {
        const user = userCredential.user;
        alert("ログイン成功");
        location.reload();
      })
      .catch((error) => {
        let errorAlertMessage = '';
        emailError.innerText = "ログインに失敗しました";
        emailError.classList.remove('hidden');
      });
    }
}


function sendEmailVerificationfunc() {
  const user = auth.currentUser;
  sendEmailVerification(user)
    .then(() => {
      // メールが送信されたら、成功メッセージを表示
      // alert('確認メールを送信しました。メールを確認してください。');
    })
    .catch((error) => {
      // エラー処理
      // console.error("確認メール送信エラー", error);
      alert('確認メール送信エラー。時間が経ってからもう一度お試しください。');
    });
}

function listenForEmailVerification() {
  const interval = setInterval(() => {
      onAuthStateChanged(auth,function(user) {
        if (user) {
          if (user.emailVerified) {
            clearInterval(interval); 
            alert('メールが確認されました。');
            location.reload();
          }
        }
      });
    
  }, 500); 
}
