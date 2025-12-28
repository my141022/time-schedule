const batchSize = 5; // 1回のロードで表示する投稿の数
let isloading = false;
var lastDocument = null;
var lastDocumentid;
var blocklist = [];

async function showhomedata() {
    const content = document.getElementById('content1');
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'ユーザー名を入力';

        const button = document.createElement('button');
        button.textContent = 'ユーザー追加';

        const userList = document.createElement('ul');
        const settingsDiv = document.createElement('div');
        settingsDiv.id = 'settings';

        // 科目の選択
        const subjectInput = document.createElement('input');
        subjectInput.placeholder = 'できる科目（例：英語、数学）';

        // 曜日と時間の設定
        const dayInput = document.createElement('input');
        dayInput.placeholder = '入れる曜日（例：月曜日）';

        const timeInput = document.createElement('input');
        timeInput.placeholder = '入れる時間（例：14:00）';

        const saveButton = document.createElement('button');
        saveButton.textContent = '設定を保存';

        settingsDiv.appendChild(subjectInput);
        settingsDiv.appendChild(dayInput);
        settingsDiv.appendChild(timeInput);
        settingsDiv.appendChild(saveButton);
        content.appendChild(input);
        content.appendChild(button);
        content.appendChild(userList);
        content.appendChild(settingsDiv);

        // ボタンのクリックイベント
        button.addEventListener('click', function() {
            const userName = input.value;
            if (userName) {
                const listItem = document.createElement('li');
                listItem.textContent = userName;

                // ユーザーをタップした時のイベント
                listItem.addEventListener('click', function() {
                    settingsDiv.style.display = 'block'; // 設定フォームを表示
                    subjectInput.value = ''; // 以前の値をクリア
                    dayInput.value = '';
                    timeInput.value = '';
                    saveButton.onclick = function() {
                        alert(`${userName}の設定を保存しました:\n科目: ${subjectInput.value}\n曜日: ${dayInput.value}\n時間: ${timeInput.value}`);
                        settingsDiv.style.display = 'none'; // 設定フォームを隠す
                    };
                });

                userList.appendChild(listItem);
                input.value = ''; // 入力フィールドをクリア
            } else {
                alert('ユーザー名を入力してください');
            }
        });
}

showhomedata();