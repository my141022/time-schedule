import { app, db, auth } from "../../../js/utils.js";
import { collection, doc, getDocs, setDoc ,updateDoc,deleteDoc} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';

let result;

async function showHomeData() {
    const content = document.getElementById('content1');
    const table = document.createElement('table');
    table.id = 'scheduleTable';
    content.appendChild(table);


    // 教師セクション
    const teacherSection = createUserSection('教師');
    const teacherInput = createInput('教師名を入力');
    const teacherButton = createUserButton('教師追加', 'teacher', teacherInput, teacherSection.userList);

    content.appendChild(teacherSection.title);
    content.appendChild(teacherInput);
    content.appendChild(teacherButton);
    content.appendChild(teacherSection.userList);

    // 生徒セクション
    const studentSection = createUserSection('生徒');
    const studentInput = createInput('生徒名を入力');
    const studentButton = createUserButton('生徒追加', 'student', studentInput, studentSection.userList);

    content.appendChild(studentSection.title);
    content.appendChild(studentInput);
    content.appendChild(studentButton);
    content.appendChild(studentSection.userList);
    // Firestoreからユーザーデータを読み込む
    await loadUsers(teacherSection.userList, 'teacher');
    await loadUsers(studentSection.userList, 'student');
    const allUserData = getAllUserData();
    result = generateSchedule(allUserData);
    console.log(result);
    console.log(allUserData);
    console.log(JSON.stringify(result));
    createScheduleTable(result);
    mergeCellsInTable('scheduleTable', 5);
    mergeCellsInTable('scheduleTable', 0);
    // saveJsonToExcel(result, 'schedule.xlsx');
    // const ref = doc(db, "users", auth.currentUser.uid, "info", "info");
    // await setDoc(ref, {data:JSON.stringify(result)});
}

async function loadUsers(userList, userType) {
    const uid = auth.currentUser.uid;
    const userRef = collection(db, "users", uid, "info");
    const userSnapshot = await getDocs(userRef);

    userSnapshot.forEach(doc => {
        const userData = doc.data();
        if (userData.userType === userType) {
            addUser(userData.userType, userData.userName, userList, userData.subjects, userData.times, userData.supplement,userData.grade, userData.category, userData.id);
        }
    });
}

function createUserSection(titleText) {
    const section = {
        title: document.createElement('h3'),
        userList: document.createElement('ul')
    };

    section.title.textContent = titleText;
    section.userList.className = 'user-list';

    return section;
}

function createInput(placeholder) {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'input-text';
    input.placeholder = placeholder;
    return input;
}

function createUserButton(text, userType, input, userList) {
    const button = document.createElement('span');
    button.className = 'button user-add';
    button.textContent = text;
    button.addEventListener('click', () => addUser(userType, input.value, userList));
    button.addEventListener('click', () => {
        input.value = '';
    });
    return button;
}

function addUser(userType, userName, userList, subjects = [], times = [], supplement = '', grade = '', category = '',id = '') {
    if (userName) {
        const listItem = document.createElement('li');
        listItem.className = 'user-item';
        listItem.textContent = userName;

        const settingsDiv = createSettingsDiv(userType, userName, subjects, times, supplement,grade, category,id,userList, listItem);

        const deleteButton = document.createElement('button');
        deleteButton.textContent = '削除';
        deleteButton.classList.add('deletebutton2');
        deleteButton.addEventListener('click', () => {
            deleteUser(userList, listItem, settingsDiv, id);
        });
        listItem.appendChild(deleteButton);
        userList.appendChild(listItem);
        userList.appendChild(settingsDiv);

        listItem.addEventListener('click', () => {
            settingsDiv.style.display = (settingsDiv.style.display === 'block') ? 'none' : 'block';
        });

    } else {
        alert('ユーザー名を入力してください');
    }
}

async function deleteUser(userList, listItem, settingsDiv, id) {
    if (id) {
        // If the user has an ID, delete from Firestore
        const uid = auth.currentUser.uid;
        const ref = doc(db, "users", uid, "info", id);

        await deleteDoc(ref)
            .then(() => {
                console.log("User deleted from Firestore:", id);
            })
            .catch((error) => {
                console.error("Error deleting user from Firestore:", error);
            });
    }

    // Remove the user from the UI
    userList.removeChild(listItem);
    userList.removeChild(settingsDiv);
}


function createSettingsDiv(userType, userName, subjects = [], times = [], supplement = '', grade = '', category = '', id = '',userList = null, listItem = null) {
    const settingsDiv = document.createElement('div');
    settingsDiv.className = 'settings';

    let gradeContainer;
    let categoryContainer;
    let subjectContainer;

    if (userType === 'student') {
        subjectContainer = document.createElement('div'); // Just an empty div
        gradeContainer = createGradeSelect(grade);
        categoryContainer = createCategorySelect(category);
    } else {
        subjectContainer = createSubjectContainer(subjects);
        gradeContainer = document.createElement('div'); // Just an empty div
        categoryContainer = document.createElement('div'); // Just an empty div
    }

    const [timeContainer, timeButton] = createTimeContainer(userType, times);
    const [supplementContainer, textarea] = createSupplementaryInput();
    textarea.value = supplement; // Set supplementary text

    const saveButton = document.createElement('span');
    saveButton.className = 'savebutton';
    saveButton.textContent = '設定を保存';
    saveButton.onclick = () => saveSettings(userType, settingsDiv, subjectContainer, timeContainer, userName, textarea, id, categoryContainer,userList, listItem);

    settingsDiv.appendChild(gradeContainer);
    settingsDiv.appendChild(categoryContainer); // Add the category select
    settingsDiv.appendChild(subjectContainer);
    settingsDiv.appendChild(timeContainer);
    settingsDiv.appendChild(timeButton);
    settingsDiv.appendChild(supplementContainer);
    settingsDiv.appendChild(saveButton);

    return settingsDiv;
}



function createSubjectContainer(selectedSubjects = []) {
    const subjects = ['英語', '数学', '社会', '理科', '国語', 'プログラミング'];
    const subjectContainer = document.createElement('div');
    const subjectLabel = document.createElement('label');
    subjectLabel.textContent = '科目: ';
    subjectContainer.appendChild(subjectLabel);

    subjects.forEach(subject => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = subject;
        checkbox.checked = selectedSubjects.includes(subject);
        label.appendChild(checkbox);
        label.appendChild(document.createTextNode(subject));
        subjectContainer.appendChild(label);
    });

    return subjectContainer;
}

function createTimeContainer(userType, selectedTimes = []) {
    const timeContainer = document.createElement('div');
    timeContainer.className = 'time-container';

    // Create the button to add new time entries
    const addTimeButton = document.createElement('button');
    addTimeButton.textContent = '時間を追加';
    addTimeButton.classList.add('button');
    addTimeButton.addEventListener('click', () => addTimeEntry(timeContainer, userType));

    // Initialize with existing time entries
    if (!Array.isArray(selectedTimes) || selectedTimes.length === 0) {
        console.log('selectedTimes is not a valid array:', selectedTimes);
        // For teachers, no subject is included in the initial value
        selectedTimes = userType === 'student' 
            ? [{ subject: '英語', day: "火曜日", time: '17:00 〜 18:20'}] 
            : [{ day: "火曜日", time: '17:00', time2: '21:20' }];
    }

    selectedTimes.forEach((timeData, index) => {
        if(index === 0){
            addTimeEntry(timeContainer, userType, false, timeData);
        }else{
            addTimeEntry(timeContainer, userType, true, timeData);
        }
    });

    timeContainer.appendChild(addTimeButton); // Append the button to the container
    return [timeContainer, addTimeButton];
}

function addTimeEntry(container, userType, createDelete = true, timeData = { day: "火曜日", time: '17:00', time2: '21:20' }) {
    const timeEntry = document.createElement('div');
    timeEntry.className = 'time-entry';

    // Create the day and time selects
    const daySelect = createDaySelect(timeData.day);
    let timeSelect;
    timeSelect = createTimeSelect(timeData.time);

    // Append elements based on user type
    if (userType === 'student') {
        const subjectSelect = createSubjectSelect(timeData.subject || ''); // Subject for students
        timeEntry.appendChild(subjectSelect);
        timeSelect = createTimeSelect3(timeData.time);
    }
    timeEntry.appendChild(daySelect);
    timeEntry.appendChild(timeSelect);
    if (userType === 'teacher') {
        const timeSelect2 = createTimeSelect2(timeData.time2);
        timeEntry.appendChild(timeSelect2);
    }

    if (createDelete) {
        const deleteButton = document.createElement('button');
        deleteButton.textContent = '削除';
        deleteButton.classList.add('deletebutton');
        deleteButton.addEventListener('click', () => {
            container.removeChild(timeEntry); // Remove the time entry from the container
        });
        timeEntry.appendChild(deleteButton); // Append the delete button
    }

    container.appendChild(timeEntry);
}

function createSubjectSelect(selectedSubject = '') {
    const subjects = ['英語', '数学', '社会', '理科', '国語', 'プログラミング']; // Define your subjects
    const select = document.createElement('select');

    subjects.forEach(subject => {
        const option = document.createElement('option');
        option.value = subject;
        option.textContent = subject;
        option.selected = (subject === selectedSubject); // Mark as selected if it matches
        select.appendChild(option);
    });

    return select;
}




function createSupplementaryInput() {
    const label = document.createElement('label');
    label.textContent = '補足: ';

    const textarea = document.createElement('textarea');
    textarea.className = 'input-text';
    textarea.rows = 3;
    textarea.placeholder = '補足情報があれば入力してください。';

    const container = document.createElement('div');
    container.appendChild(label);
    container.appendChild(textarea);

    return [container, textarea];
}

function createDaySelect(selectedDay = '') {
    const select = document.createElement('select');
    const days = ['火曜日', '水曜日', '木曜日', '金曜日', '土曜日'];

    days.forEach(day => {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = day;
        option.selected = (day === selectedDay);
        select.appendChild(option);
    });

    return select;
}

function createTimeSelect(selectedTime = '') {
    const select = document.createElement('select');
    const times = ['14:00','15:30','17:00','18:30','20:00'];

    times.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        option.textContent = time;
        option.selected = (time === selectedTime);
        select.appendChild(option);
    });

    return select;
}

function createTimeSelect2(selectedTime = '') {
    const select = document.createElement('select');
    const times = ['15:20','16:50','18:20','19:50','21:20'];

    times.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        option.textContent = time;
        option.selected = (time === selectedTime);
        select.appendChild(option);
    });

    return select;
}

function createTimeSelect3(selectedTime = '') {
    const select = document.createElement('select');
    const times = ['14:00 〜 15:20','15:30 〜 16:50','17:00 〜 18:20','18:30 〜 19:50','20:00 〜 21:20'];

    times.forEach(time => {
        const option = document.createElement('option');
        option.value = time;
        option.textContent = time;
        option.selected = (time === selectedTime);
        select.appendChild(option);
    });

    return select;
}

function createGradeSelect(selectedGrade = '') {
    const select = document.createElement('select');
    select.className = 'grade-select'; // Add class
    const grades = ['小1', '小2', '小3', '小4', '小5', '小6', '中1', '中2', '中3', '高1', '高2', '高3'];

    grades.forEach(grade => {
        const option = document.createElement('option');
        option.value = grade;
        option.textContent = grade;
        option.selected = (grade === selectedGrade);
        select.appendChild(option);
    });

    return select;
}

function createCategorySelect(selectedCategory = '') {
    const select = document.createElement('select');
    select.className = 'category-select'; // Add class
    const categories = ['個', 'P', '夏', '冬'];

    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        option.selected = (category === selectedCategory);
        select.appendChild(option);
    });

    return select;
}



function getSelectedTimes(start, end) {
    const times = ['14:00 〜 15:20', '15:30 〜 16:50', '17:00 〜 18:20', '18:30 〜 19:50', '20:00 〜 21:20'];

    // 結果を格納する配列
    const selectedTimes = [];

    // 指定された時間範囲内のコマを抽出
    for (const time of times) {
        const [timeStart, timeEnd] = time.split(' 〜 ');
        if (timeStart >= start && timeEnd <= end) {
            selectedTimes.push(time);
        }
    }

    return selectedTimes;
}


async function saveSettings(userType, settingsDiv, subjectContainer, timeContainer, userName, supplementTextarea, id, categoryContainer,userList = null, listItem = null) {
    let selectedGrade;
    let selectedCategory;
    let selectedSubjects;
    
    if (userType === 'teacher') {
        selectedSubjects = Array.from(subjectContainer.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
        if (selectedSubjects.length === 0) {
            alert("エラー: 1つ以上の科目を選択してください。");
            return;
        }
    } else {
        selectedGrade = settingsDiv.querySelector('.grade-select').value; // Get the selected grade
        selectedCategory = settingsDiv.querySelector('.category-select').value;  // Get the selected category
    }

    const timeEntries = Array.from(timeContainer.getElementsByClassName('time-entry'));
    let data;
    let selectedTimes;
    if (userType === 'teacher') {
        selectedTimes = timeEntries.map(entry => {
            const daySelect = entry.querySelector('select');
            const timeSelect = entry.querySelectorAll('select')[1];
            const timeSelect2 = entry.querySelectorAll('select')[2];
            return {
                day: daySelect.value,
                time: timeSelect.value,
                time2: timeSelect2.value
            };
        });
        data = {
            userType: userType,
            userName: userName,
            subjects: selectedSubjects,
            times: selectedTimes,
            supplement: supplementTextarea.value
        };
    } else {
        selectedTimes = timeEntries.map(entry => {
            const subjectSelect = entry.querySelectorAll('select')[0];
            const daySelect = entry.querySelectorAll('select')[1];
            const timeSelect = entry.querySelectorAll('select')[2];
            return {
                subject: subjectSelect.value,
                day: daySelect.value,
                time: timeSelect.value,
            };
        });
        data = {
            userType: userType,
            userName: userName,
            grade: selectedGrade,
            category: selectedCategory, // Include selected category
            times: selectedTimes,
            supplement: supplementTextarea.value
        };
    }

    const savedid = await setdata(data, id);
    alert(`${userType}の設定を保存しました`);
    userList.removeChild(listItem);
    userList.removeChild(settingsDiv);
    addUser(userType,userName, userList, selectedSubjects || [], selectedTimes, supplementTextarea.value,selectedGrade || "", selectedCategory || "", savedid);


    // User list update logic...
}


async function setdata(data, id) {
    const uid = auth.currentUser.uid;
    const ref = id ? doc(db, "users", uid, "info", id) : doc(collection(db, "users", uid, "info"));

    if(id === ''){
        data['id'] = ref.id;
        await setDoc(ref, data);
    }else{
        await updateDoc(ref, data);
    }
    console.log("Document written with ID: ", ref.id);
    return ref.id;
}

showHomeData();

const API_KEY = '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';
const URL = "https://api.openai.com/v1/chat/completions";

// Function to create the UI elements
function setupUI() {
    const content = document.getElementById('content1');

    // Create input textarea
    const requestText = document.createElement('textarea');
    requestText.id = 'request_text';
    requestText.cols = 100;
    requestText.rows = 10;

    // Create button
    const button = document.createElement('input');
    button.classList.add('button');
    button.type = 'button';
    button.value = '話しかける';
    button.onclick = replyall;

    // Create output textarea
    const responseText = document.createElement('textarea');
    responseText.id = 'response_text';
    responseText.cols = 100;
    responseText.rows = 500;
    responseText.disabled = true;

    // Append elements to content
    content.appendChild(requestText);
    content.appendChild(button);
    content.appendChild(responseText);
}
  

function generateSchedule(data) {
    const times = ['14:00 〜 15:20', '15:30 〜 16:50', '17:00 〜 18:20', '18:30 〜 19:50', '20:00 〜 21:20'];
    const days = ['火曜日', '水曜日', '木曜日', '金曜日', '土曜日'];
    const schedule = {};
        
        // 小学生を担当する教師を決定（国語、数学、英語を教える教師）
        const elementaryTeacher = data.find(user => 
            user.userType === "teacher" && user.subjects.includes("国語") && user.subjects.includes("数学") && user.subjects.includes("英語")
        );
    
        // 小学生を優先して割り当て
        for (const student of data.filter(user => user.userType === "student" && user.grade.includes("小"))) {
            for (const timeSlot of student.times) {
                const { subject, day, time } = timeSlot;
    
                // 教師がその時間帯に出勤可能か確認
                const isTeacherAvailable = elementaryTeacher && elementaryTeacher.times.some(
                    slot => slot.day === day && slot.time.includes(time)
                );
    
                // 教師がいない場合「なし」を表示
                const teacherName = isTeacherAvailable ? elementaryTeacher.userName : "なし";
    
                if (!schedule[day]) schedule[day] = {};
                if (!schedule[day][time]) schedule[day][time] = [];
    
                let teacherEntry = schedule[day][time].find(entry => entry["教師"] === teacherName);
    
                // 新しい教師エントリを作成
                if (!teacherEntry) {
                    teacherEntry = {
                        "生徒": [],
                        "教師": teacherName
                    };
                    schedule[day][time].push(teacherEntry);
                }
    
                teacherEntry["生徒"].push({
                    "名前": student.userName,
                    "学年": student.grade,
                    "科目": subject,
                    "カテゴリ": student.categorie
                });
            }
        }
    
  
    // 他の生徒の割り当て
    function matchTeacher(studentSubject, day, time) {
      if (!schedule[day]) schedule[day] = {};
      if (!schedule[day][time]) schedule[day][time] = [];
  
      
      for (const entry of schedule[day][time]) {
        const assignedStudents = entry["生徒"].length;
        const teacher = data.find(user => user.userType === "teacher" && user.userName === entry["教師"]);
        
        if (assignedStudents < 2 && teacher && teacher.subjects.includes(studentSubject)) {
            return teacher.userName;
        }

      }
  
      // マッチする教師がいない場合
      for (const teacher of data.filter(user => user.userType === "teacher")) {
        const assigned = schedule[day][time].find(entry => entry["教師"] === teacher.userName);
        const isTeacherAvailable = teacher && teacher.times.some(
            slot => slot.day === day && slot.time.includes(time)
        );
        if (!assigned && teacher.subjects.includes(studentSubject) && isTeacherAvailable) {
          return teacher.userName;
        }
      }
      // 教師がいない場合は「なし」を返す
      return "なし";
    }
  
    // 中学生を割り当てる
    for (const student of data.filter(user => user.userType === "student" && user.grade.includes("中"))) {
      for (const timeSlot of student.times) {
        const { subject, day, time } = timeSlot;
  
        const teacher = matchTeacher(subject, day, time);
        if (teacher) {
          let teacherEntry = schedule[day][time].find(entry => entry["教師"] === teacher);
  
          // 新しい教師エントリを作成
          if (!teacherEntry) {
            teacherEntry = {
              "生徒": [],
              "教師": teacher
            };
            schedule[day][time].push(teacherEntry);
          }
  
          teacherEntry["生徒"].push({
            "名前": student.userName,
            "学年": student.grade,
            "科目": subject,
            "カテゴリ": student.categorie
          });
        }
      }
    }
  
    // フォーマットの変換
    const formattedSchedule = {};
    for (const day in schedule) {
      formattedSchedule[day] = {};
      for (const time in schedule[day]) {
        formattedSchedule[day][time] = schedule[day][time].map(entry => ({
          "生徒": entry["生徒"],
          "教師": entry["教師"] === "なし" ? "なし" : entry["教師"]
        }));
      }
    }
  
    return formattedSchedule;
}

function updateSchedule(existingSchedule, changes, data) {
    const updatedSchedule = JSON.parse(JSON.stringify(existingSchedule)); // 既存のスケジュールをコピー

    // 教師をマッチングするための内部関数
    function matchTeacher(studentSubject, day, time) {
        if (!updatedSchedule[day]) updatedSchedule[day] = {};
        if (!updatedSchedule[day][time]) updatedSchedule[day][time] = [];

        // 各時間枠に教師が最大人数の生徒を担当できるかをチェック
        for (const entry of updatedSchedule[day][time]) {
            const assignedStudents = entry["生徒"].length;
            const teacher = data.find(user => user.userType === "teacher" && user.userName === entry["教師"]);

            if (assignedStudents < 2 && teacher && teacher.subjects.includes(studentSubject)) {
                return teacher.userName;
            }
        }

        // マッチする教師がいない場合
        for (const teacher of data.filter(user => user.userType === "teacher")) {
            const assigned = updatedSchedule[day][time].find(entry => entry["教師"] === teacher.userName);
            const isTeacherAvailable = teacher && teacher.times.some(
                slot => slot.day === day && slot.time.includes(time)
            );
            if (!assigned && teacher.subjects.includes(studentSubject) && isTeacherAvailable) {
                return teacher.userName;
            }
        }
        // 教師がいない場合は「なし」を返す
        return "なし";
    }

    for (const day in changes) {
        for (const time in changes[day]) {
            changes[day][time].forEach(change => {
                if (change["削除"]) {
                    // 削除された生徒を更新
                    const entryToRemove = updatedSchedule[day][time].find(entry =>
                        entry["生徒"].some(student => student["名前"] === change["名前"])
                    );

                    if (entryToRemove) {
                        entryToRemove["生徒"] = entryToRemove["生徒"].filter(student => student["名前"] !== change["名前"]);
                    }
                } else {
                    // 新しい生徒情報を追加または更新
                    const entryToUpdate = updatedSchedule[day][time].find(entry =>
                        entry["生徒"].some(student => student["名前"] === change["名前"])
                    );

                    if (entryToUpdate) {
                        // 既存の生徒の情報を更新
                        const studentToUpdate = entryToUpdate["生徒"].find(student => student["名前"] === change["名前"]);
                        if (studentToUpdate) {
                            studentToUpdate["科目"] = change["新しい科目"];
                            studentToUpdate["学年"] = change["学年"];
                            studentToUpdate["カテゴリ"] = change["新しいカテゴリ"];
                        }
                    } else {
                        // 新しい生徒情報を追加
                        const studentSubject = change["新しい科目"];
                        const matchedTeacher = matchTeacher(studentSubject, day, time);

                        if (matchedTeacher !== "なし") {
                            const teacherEntry = updatedSchedule[day][time].find(entry => entry["教師"] === matchedTeacher);

                            if (teacherEntry) {
                                // 既存の教師に生徒を追加
                                teacherEntry["生徒"].push({
                                    "名前": change["名前"],
                                    "学年": change["学年"],
                                    "科目": change["新しい科目"],
                                    "カテゴリ": change["新しいカテゴリ"]
                                });
                            } else {
                                // 教師が見つからなければ新しく教師エントリを作成
                                updatedSchedule[day][time].push({
                                    "教師": matchedTeacher,
                                    "生徒": [{
                                        "名前": change["名前"],
                                        "学年": change["学年"],
                                        "科目": change["新しい科目"],
                                        "カテゴリ": change["新しいカテゴリ"]
                                    }]
                                });
                            }
                        } else {
                            // 教師が見つからなければ「なし」として追加
                            updatedSchedule[day][time].push({
                                "教師": "なし",
                                "生徒": [{
                                    "名前": change["名前"],
                                    "学年": change["学年"],
                                    "科目": change["新しい科目"],
                                    "カテゴリ": change["新しいカテゴリ"]
                                }]
                            });
                        }
                    }
                }
            });
        }
    }

    return updatedSchedule;
}




function compareSchedules(existingSchedule, updatedSchedule) {
    const changes = {};

    for (const day in updatedSchedule) {
        if (!changes[day]) changes[day] = {};
        for (const time in updatedSchedule[day]) {
            if (!changes[day][time]) changes[day][time] = [];

            // 既存のスケジュールの生徒を抽出
            const existingStudents = existingSchedule[day]?.[time]?.flatMap(entry => entry["生徒"]) || [];
            // 更新されたスケジュールの生徒を抽出
            const updatedStudents = updatedSchedule[day]?.[time]?.flatMap(entry => entry["生徒"]) || [];

            // 既存の生徒と更新された生徒の比較
            updatedStudents.forEach(updatedStudent => {
                const existingStudent = existingStudents.find(existing => 
                    existing["名前"] === updatedStudent["名前"] &&
                    existing["科目"] === updatedStudent["科目"]
                );

                // 変更を検出
                if (!existingStudent) {
                    changes[day][time].push({
                        "名前": updatedStudent["名前"],
                        "新しい科目": updatedStudent["科目"],
                        "学年": updatedStudent["学年"],
                        "新しいカテゴリ": updatedStudent["カテゴリ"],
                        "変更前": null // 変更前のデータがない場合
                    });
                } else if (existingStudent["カテゴリ"] !== updatedStudent["カテゴリ"] || existingStudent["学年"] !== updatedStudent["学年"]) {
                    changes[day][time].push({
                        "名前": updatedStudent["名前"],
                        "新しい科目": updatedStudent["科目"],
                        "学年": updatedStudent["学年"],
                        "新しいカテゴリ": updatedStudent["カテゴリ"],
                        "変更前": {
                            "学年": existingStudent["学年"],
                            "カテゴリ": existingStudent["カテゴリ"]
                        }
                    });
                }
            });

            // 既存の生徒が更新されていない場合、削除された生徒を検出する
            existingStudents.forEach(existingStudent => {
                const updatedStudent = updatedStudents.find(updated => 
                    updated["名前"] === existingStudent["名前"] &&
                    updated["科目"] === existingStudent["科目"]
                );

                if (!updatedStudent) {
                    changes[day][time].push({
                        "名前": existingStudent["名前"],
                        "削除": true,
                        "学年": existingStudent["学年"],
                        "カテゴリ": existingStudent["カテゴリ"]
                    });
                }
            });
        }
    }

    return changes;
}





  
//   function createScheduleTable(scheduleData) {
//     const table = document.getElementById('scheduleTable');
//     table.innerHTML = `
//         <thead>
//             <tr>
//                 <th>時間</th>
//                 <th>学年</th>
//                 <th>名前</th>
//                 <th>教科</th>
//                 <th>カテゴリ</th>
//                 <th>教師名</th>
//             </tr>
//         </thead>
//         <tbody>
//         </tbody>
//     `;

//     const tbody = table.querySelector('tbody');

//     for (const day in scheduleData) {
//         for (const time in scheduleData[day]) {
//             scheduleData[day][time].forEach(entry => {
//                 entry["生徒"].forEach(student => {
//                     const row = document.createElement('tr');
//                     row.innerHTML = `
//                         <td>${time}</td>
//                         <td>${student["学年"]}</td>
//                         <td>${student["名前"]}</td>
//                         <td>${student["科目"]}</td>
//                         <td>${student["カテゴリ"]}</td>
//                         <td>${entry["教師"]}</td>
//                     `;
//                     tbody.appendChild(row);
//                 });
//             });
//         }
//     }
// }
function createScheduleTable(scheduleData) {
    const table = document.getElementById('scheduleTable');
    table.innerHTML = `
        <tbody>
        </tbody>
    `;

    const tbody = table.querySelector('tbody');

    for (const day in scheduleData) {
        const dayRow = document.createElement('tr');
        const dayCell = document.createElement('td');
        dayCell.colSpan = 6; // 6列を結合
        dayCell.textContent = day;
        dayRow.appendChild(dayCell);
        tbody.appendChild(dayRow);

        for (const time in scheduleData[day]) {
            scheduleData[day][time].forEach(entry => {
                entry["生徒"].forEach((student, studentIndex) => {
                    const row = document.createElement('tr');
                    console.log(entry["教師"]);
                    // 各項目を編集できるように、input要素を使用
                    row.innerHTML = `
                        <td>${time}</td>
                        <td><input type="text" value="${student["学年"]}" data-day="${day}" data-time="${time}" data-student-index="${studentIndex}" class="editable" /></td>
                        <td><input type="text" value="${student["名前"]}" data-day="${day}" data-time="${time}" data-student-index="${studentIndex}" class="editable" /></td>
                        <td><input type="text" value="${student["科目"]}" data-day="${day}" data-time="${time}" data-student-index="${studentIndex}" class="editable" /></td>
                        <td><input type="text" value="${student["カテゴリ"]}" data-day="${day}" data-time="${time}" data-student-index="${studentIndex}" class="editable" /></td>
                        <td><input type="text" value="${entry["教師"]}" data-day="${day}" data-time="${time}" data-student-index="${studentIndex}" class="editable-teacher" /></td>
                    `;

                    tbody.appendChild(row);
                });
            });
        }
    }

    // すべてのinput要素にイベントリスナーを追加して、変更をscheduleDataに反映させる
    document.querySelectorAll('.editable').forEach(input => {
        input.addEventListener('change', (event) => {
            const { day, time, studentIndex } = event.target.dataset;
            const field = event.target.parentNode.cellIndex === 1 ? "学年" :
                          event.target.parentNode.cellIndex === 2 ? "名前" :
                          event.target.parentNode.cellIndex === 3 ? "科目" : "カテゴリ";
            result[day][time][0]["生徒"][studentIndex][field] = event.target.value;
        });
    });

    document.querySelectorAll('.editable-teacher').forEach(input => {
        input.addEventListener('change', (event) => {
            const { day, time, studentIndex } = event.target.dataset;
            result[day][time][0]["教師"] = event.target.value;
            console.log(result);
        });
    });
}



function mergeCellsInTable(tableId, columnIndex) {
    const table = document.getElementById(tableId);
    const rows = table.rows;
    let lastValue = null;
    let rowspan = 1;

    for (let i = 1; i < rows.length; i++) { // 1から開始してヘッダーをスキップ
        if (rows[i].cells.length <= columnIndex) continue; // 列が存在しない場合はスキップ

        // inputの値を取得、inputがない場合はinnerTextを使用
        const cell = rows[i].cells[columnIndex];
        const currentValue = cell.querySelector('input') ? 
            cell.querySelector('input').value : 
            cell.innerText;

        if (currentValue === lastValue) {
            rowspan++;
            cell.style.display = 'none'; // 非表示にする
        } else {
            if (rowspan > 1) {
                rows[i - rowspan].cells[columnIndex].rowSpan = rowspan; // rowspanを設定
            }
            lastValue = currentValue;
            rowspan = 1; // リセット
        }
    }

    // 最後の行を処理
    if (rowspan > 1) {
        rows[rows.length - rowspan].cells[columnIndex].rowSpan = rowspan; // 最後のセルに rowspan を設定
    }
}




async function replyall() {
    const allUserData = getAllUserData();
    const existSchedule = generateSchedule(allUserData);
    // result = updateScheduleWithChanges(result, existSchedule);
    // createScheduleTable(result);
    const changes = compareSchedules(result, existSchedule);
    const updateSchedules = updateSchedule(result,changes,allUserData);
    console.log(changes);
    console.log(updateSchedules);
    // alert('cllick');
    // let studentDataString = JSON.stringify(getstudentData());
    // let teacherDataString = JSON.stringify(getteacherData());
    // let text = studentDataString + teacherDataString + '生徒データのうち、希望するタイムスロットを持つ生徒の学年、カテゴリ、希望の曜日と時間、教科を全て表示してください。また先生の入れる科目、入れる曜日と時間を表示。';
    // // const text = document.getElementById("request_text").value;
    // // userDataString = userDataString + text;
    // let text2 = await reply(text);
    // document.getElementById("response_text").value = text2;
    // text2 = text2 +
    // "先生データの中で、担当可能な教科と出勤可能な曜日、時間を考慮して、生徒に先生を割り当ててください。\n" +
    // "条件は以下です。\n" +
    // "1. 先生一人につき2人まで生徒を担当\n" +
    // "2. できるだけ同じ教科を担当させる\n" +
    // "3. できるだけ生徒の学年が近くなるように調整\n" +
    // "4.生徒の情報として「学年」「カテゴリ」「希望の曜日」「希望の時間」「教科」を表示。";
    // let text3 = await reply(text2);
    // document.getElementById("response_text").value += text3;
    // text3 = text3 + text2 + '一人の先生が小学生(小1から小6)をすべて見るように変更して。他の条件は満たしたまま変更。';
    
    // let text4 = await reply(text3);
    // document.getElementById("response_text").value += '\n===============================\n';
    // document.getElementById("response_text").value += text4;
    // text4 = text4 + 'JSON形式で表示。説明とは書かないで。「```json」は書かないで。' + 
    // `"火曜日": {
    // "17:00 〜 18:20": [
    //   {
    //     "生徒": [
    //       {
    //         "名前": "",
    //         "学年": "",
    //         "科目": "",
    //         "カテゴリ":""
    //       },
    //       {
    //         "名前": "",
    //         "学年": "",
    //         "科目": "",
    //         "カテゴリ":""
    //       }
    //     ],
    //     "教師": ""
    //   }が形式。教師は分けて。時間は同じなら分けないで。この形式以外はの文字は書かない。`;
    // let text5 = await reply(text4);
    // document.getElementById("response_text").value += '\n===============================\n';
    // document.getElementById("response_text").value += text5;
    // saveJsonToExcel(JSON.parse(text5), 'schedule.xlsx');

}

// Function to handle the reply
async function reply(text) {

    try {
        const response = await fetch(URL, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${API_KEY}`,
            },
            body: JSON.stringify({
                model: "gpt-4o",
                messages: [{ role: "user", content: text }]
            }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok ' + response.statusText);
        }

        const data = await response.json();
        const chatgpt_response = data.choices[0].message.content;
        // document.getElementById("response_text").value = chatgpt_response;
        // saveJsonToExcel(JSON.parse(chatgpt_response), 'schedule.xlsx');
        return chatgpt_response;
    } catch (error) {
        console.error('Error fetching the response:', error);
    }
}

// async function callClaudeAPI(text) {
//     const apiKey = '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'; // ここにAPIキーを入力
//     const url = 'https://api.anthropic.com/v1/messages'; // Claudeのエンドポイント

//     const response = await fetch(url, {
//         method: 'POST',
//         headers: {
//             'x-api-key': apiKey,
//             'anthropic-version': '2023-06-01',
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             model: "claude-3-5-sonnet-20240620", // 使用するモデル
//             max_tokens: 1024, // 最大トークン数
//             messages: [
//                 { "role": "user", "content": text} // ユーザーのメッセージ
//             ]
//         })
//     });

//     if (!response.ok) {
//         throw new Error(`Error: ${response.status} ${response.statusText}`);
//     }

//     const data = await response.json();
//     return data; 
// }

// // 使用例
// callClaudeAPI('フランスの首都は？')
//     .then(response => {
//         console.log("Claude's response:", response);
//     })
//     .catch(error => {
//         console.error("Error calling Claude API:", error);
//     });




function mergeSameCells(worksheet, colIndex) {
    const range = XLSX.utils.decode_range(worksheet['!ref']);
    let startRow = range.s.r;

    while (startRow <= range.e.r) {
        const cellValue = worksheet[XLSX.utils.encode_cell({ r: startRow, c: colIndex })]?.v;
        let endRow = startRow;

        while (endRow + 1 <= range.e.r) {
            const nextCellValue = worksheet[XLSX.utils.encode_cell({ r: endRow + 1, c: colIndex })]?.v;
            if (cellValue === nextCellValue) {
                endRow++;
            } else {
                break;
            }
        }

        if (endRow > startRow) {
            const merge = {
                s: { r: startRow, c: colIndex },
                e: { r: endRow, c: colIndex }
            };
            if (!worksheet['!merges']) worksheet['!merges'] = [];
            worksheet['!merges'].push(merge);
        }

        startRow = endRow + 1;
    }
}

function applyStyle(cell, newStyle) {
    cell.s = cell.s || {};
    cell.s = { ...cell.s, ...newStyle }; // 新しいスタイルをマージ
}

function setCenterAlignment(worksheet, col) {
    const range = XLSX.utils.decode_range(worksheet['!ref']);
    const newAlignment = { horizontal: "center", vertical: "center" };

    for (let row = range.s.r; row <= range.e.r; row++) {
        const cell = worksheet[`${col}${row + 1}`]; // 1-based index
        if (cell) {
            applyStyle(cell, { alignment: newAlignment });
        }
    }
}

function setCenterAlignmentForSheet(worksheet) {
    const range = XLSX.utils.decode_range(worksheet['!ref']);
    const newAlignment = { horizontal: "center", vertical: "center" };

    for (let row = range.s.r; row <= range.e.r; row++) {
        for (let col = range.s.c; col <= range.e.c; col++) {
            const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: col })]; // 0-based index
            if (cell) {
                cell.s = cell.s || {}; // セルスタイルが未定義の場合は初期化
                cell.s.alignment = { ...cell.s.alignment, ...newAlignment }; // 中央寄せをマージ
            }
        }
    }
}

function logCellStyles(worksheet) {
    const range = XLSX.utils.decode_range(worksheet['!ref']);

    for (let row = range.s.r; row <= range.e.r; row++) {
        for (let col = range.s.c; col <= range.e.c; col++) {
            const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: col })];
            if (cell) {
                console.log(`Cell (${row}, ${col}):`, JSON.stringify(cell.s));
            }
        }
    }
}


function saveJsonToExcel(jsonData, fileName) {
    const workbook = XLSX.utils.book_new();
    const rows = [];

    // 各曜日のデータを処理
    const days = Object.keys(jsonData);
    const dayData = {};

    // 各曜日ごとにデータを収集
    days.forEach(day => {
        dayData[day] = [];
        const times = jsonData[day];
        const timeEntries = Object.entries(times);

        // 各時間帯のエントリを取得
        timeEntries.forEach(([time, entries]) => {
            entries.forEach(details => {
                const students = details["生徒"];
                const teacherName = details["教師"];

                students.forEach(student => {
                    // 曜日ごとに新しい行を作成
                    dayData[day].push([time, student["学年"], student["名前"], student["科目"], student["カテゴリ"], teacherName]);
                });
            });
        });
    });

    // 各曜日ごとにデータを横に並べる
    const maxRows = Math.max(...days.map(day => dayData[day].length)); // 最大行数を動的に取得

    // 曜日名を設定
    const headerRow = [];
    const subHeaderRow = [];
    days.forEach(day => {
        headerRow.push(day, "", "", "", "", ""); // 曜日名
        subHeaderRow.push("時間", "学年", "名前", "教科", "カテゴリ", "教師名"); // ヘッダー行
    });
    rows.push(headerRow);
    rows.push(subHeaderRow);

    // データを追加
    for (let i = 0; i < maxRows; i++) {
        const row = [];
        days.forEach(day => {
            if (dayData[day][i]) {
                row.push(...dayData[day][i]); // 各曜日の情報を追加
            } else {
                row.push(...Array(6).fill("")); // 空のセルを追加
            }
        });
        rows.push(row);
    }

    const worksheet = XLSX.utils.aoa_to_sheet(rows);
    for (let index = 0; index < 40; index++) {
        if(index % 6 === 0){
            mergeSameCells(worksheet,index);
        }else if((index+1) % 6 === 0){
            mergeSameCells(worksheet,index);
        }
        
    }
    setCenterAlignmentForSheet(worksheet);
    // シートをワークブックに追加
    XLSX.utils.book_append_sheet(workbook, worksheet, "スケジュール");

    // ファイルを保存
    XLSX.writeFile(workbook, fileName);
}



// Call the setup function to create the UI
setupUI();


function getAllUserData() {
    const userData = [];

    const userSections = document.querySelectorAll('.user-list');
    userSections.forEach(section => {
        const users = section.querySelectorAll('.user-item');
        users.forEach(user => {
            const settingsDiv = user.nextElementSibling; 
            const userName = Array.from(user.childNodes)
            .filter(node => node.nodeType === Node.TEXT_NODE) // テキストノードのみ
            .map(node => node.textContent.trim()) // トリミング
            .join(''); // テキストを結合

            const subjects = Array.from(settingsDiv.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => cb.value);
            const userType = subjects.length > 0 ? 'teacher' : 'student';

            const timeEntries = Array.from(settingsDiv.getElementsByClassName('time-entry'));
            let times;
            if (userType === 'teacher') {
                times = timeEntries.map(entry => {
                    const daySelect = entry.querySelector('select');
                    const timeSelect = entry.querySelectorAll('select')[1];
                    const timeSelect2 = entry.querySelectorAll('select')[2];
                    const selectedTimes = getSelectedTimes(timeSelect.value, timeSelect2.value);
                    return {
                        day: daySelect.value,
                        time: selectedTimes
                    };
                });
            } else {
                const gradeSelect = settingsDiv.querySelector('.grade-select'); // Get the selected grade
                const categorySelect = settingsDiv.querySelector('.category-select');  // Capture grade for students
                const grade = gradeSelect ? gradeSelect.value : '';
                const categorie = categorySelect ? categorySelect.value : '';
                times = timeEntries.map(entry => {
                    const subjectSelect = entry.querySelectorAll('select')[0];
                    const daySelect = entry.querySelectorAll('select')[1];
                    const timeSelect = entry.querySelectorAll('select')[2];
                    return {
                        subject: subjectSelect.value,
                        day: daySelect.value,
                        time: timeSelect.value,
                    };
                });
                userData.push({
                    userType, 
                    userName,
                    grade, // Include the grade
                    categorie,
                    times,
                    supplement: settingsDiv.querySelector('textarea').value || '',
                });
            }

            if (userType === 'teacher') {
                userData.push({
                    userType, 
                    userName,
                    subjects,
                    times,
                    supplement: settingsDiv.querySelector('textarea').value || '',
                });
            }
        });
    });

    return userData;
}


function getteacherData() {
    const userData = [];

    const userSections = document.querySelectorAll('.user-list');
    userSections.forEach(section => {
        const users = section.querySelectorAll('.user-item');
        users.forEach(user => {
            const settingsDiv = user.nextElementSibling; 
            const userName = Array.from(user.childNodes)
            .filter(node => node.nodeType === Node.TEXT_NODE) // テキストノードのみ
            .map(node => node.textContent.trim()) // トリミング
            .join(''); // テキストを結合

            const subjects = Array.from(settingsDiv.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => cb.value);
            const userType = subjects.length > 0 ? 'teacher' : 'student';

            const timeEntries = Array.from(settingsDiv.getElementsByClassName('time-entry'));
            let times;
            if (userType === 'teacher') {
                times = timeEntries.map(entry => {
                    const daySelect = entry.querySelector('select');
                    const timeSelect = entry.querySelectorAll('select')[1];
                    const timeSelect2 = entry.querySelectorAll('select')[2];
                    const selectedTimes = getSelectedTimes(timeSelect.value, timeSelect2.value);
                    return {
                        day: daySelect.value,
                        time: selectedTimes
                    };
                });
            
                userData.push({
                    userType, 
                    userName,
                    subjects,
                    times,
                    supplement: settingsDiv.querySelector('textarea').value || '',
                });
            }
            
        });
    });

    return userData;
}


function getstudentData() {
    const userData = [];

    const userSections = document.querySelectorAll('.user-list');
    userSections.forEach(section => {
        const users = section.querySelectorAll('.user-item');
        users.forEach(user => {
            const settingsDiv = user.nextElementSibling; 
            const userName = Array.from(user.childNodes)
            .filter(node => node.nodeType === Node.TEXT_NODE) // テキストノードのみ
            .map(node => node.textContent.trim()) // トリミング
            .join(''); // テキストを結合

            const subjects = Array.from(settingsDiv.querySelectorAll('input[type="checkbox"]:checked'))
                .map(cb => cb.value);
            const userType = subjects.length > 0 ? 'teacher' : 'student';

            const timeEntries = Array.from(settingsDiv.getElementsByClassName('time-entry'));
            let times;
            if (userType === 'student') {
                const gradeSelect = settingsDiv.querySelector('.grade-select'); // Get the selected grade
                const categorySelect = settingsDiv.querySelector('.category-select');  // Capture grade for students // Capture grade for students
                const grade = gradeSelect ? gradeSelect.value : '';
                const categorie = categorySelect ? categorySelect.value : '';
                times = timeEntries.map(entry => {
                    const subjectSelect = entry.querySelectorAll('select')[0];
                    const daySelect = entry.querySelectorAll('select')[1];
                    const timeSelect = entry.querySelectorAll('select')[2];
                    return {
                        subject: subjectSelect.value,
                        day: daySelect.value,
                        time: timeSelect.value,
                    };
                });
                userData.push({
                    userType, 
                    userName,
                    grade, // Include the grade
                    categorie,
                    times,
                    supplement: settingsDiv.querySelector('textarea').value || '',
                });
            }
        });
    });

    return userData;
}
