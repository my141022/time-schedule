import { app, db, auth } from "./utils.js";
import { getStorage, ref ,uploadBytesResumable,getDownloadURL,uploadBytes} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-storage.js';
import { getFirestore, collection,doc,setDoc, addDoc,serverTimestamp,updateDoc,getDoc} from 'https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js';
import { setDocuments } from "./profile.js";

const storage = getStorage(app);

function initposttop() {

    function init(){
        var overlay = document.getElementById('overlay_post');
        overlay.classList.add('hidden');
        var overlaycontent = document.getElementById('overlay-content');
        overlaycontent.classList.add('hidden');
        const postElements = document.querySelectorAll('.post');
        postElements.forEach(element => {
            element.classList.add('hidden');
        });
    }

    const cancelButton = document.getElementById('cancelbutton1');
    cancelButton.addEventListener('click', function () {
        var overlay = document.getElementById('overlay_post1-1');
        overlay.classList.add('hidden');
        var post = document.getElementById('post1');
        post.classList.add('hidden');
    });
    const cancelButton2 = document.getElementById('cancelbutton2');
    cancelButton2.addEventListener('click', function () {
        var overlay = document.getElementById('overlay_post1-2');
        overlay.classList.add('hidden');
        var post = document.getElementById('post2');
        post.classList.add('hidden');
    });

    const cancelButton3 = document.getElementById('cancelbutton3');
    cancelButton3.addEventListener('click', function () {
        var overlay = document.getElementById('overlay_post1-3');
        overlay.classList.add('hidden');
        var post = document.getElementById('post3');
        post.classList.add('hidden');
    });

    const cancelButton5 = document.getElementById('cancelbutton5');
    cancelButton5.addEventListener('click', function () {
        var overlay = document.getElementById('overlay_profile1-1');
        overlay.classList.add('hidden');
        var overlaycontent = document.getElementById('membership');
        overlaycontent.classList.add('hidden');
    });
    const cancelButton6 = document.getElementById('cancelbutton6');
    cancelButton6.addEventListener('click', function () {
        var overlay = document.getElementById('overlay_profile1-2');
        overlay.classList.add('hidden');
        var overlaycontent = document.getElementById('edit');
        overlaycontent.classList.add('hidden');
    });

    const confarmbutton5 = document.getElementById('confarmbutton5');
    const confarmbutton7 = document.getElementById('confarmbutton7');

    confarmbutton5.addEventListener('click',() => {
      const overlay_confarm3 = document.getElementById('overlay_confarm3');
      overlay_confarm3.classList.add('hidden');
      }
    );
    confarmbutton7.addEventListener('click',() => {
      const overlay_confarm4 = document.getElementById('overlay_confarm4');
      overlay_confarm4.classList.add('hidden');
      }
    );

}

function inittextareafunc(){
    const textarea = document.getElementById('textarea1');
    textarea.addEventListener('input', function() {
        const textLength = textarea.value.length;
        if (textLength > 1000) {
            textarea.value = textarea.value.slice(0, 1000);
        }
    });

    const textarea2_1 = document.getElementById('textarea2-1');
    textarea2_1.addEventListener('input', function() {
        const textLength = textarea2_1.value.length;
        if (textLength > 1000) {
            textarea2_1.value = textarea2_1.value.slice(0, 1000);
        }
    });

    const textarea2_2 = document.getElementById('textarea2-2');
    textarea2_2.addEventListener('input', function() {
        const textLength = textarea2_2.value.length;
        if (textLength > 5000) {
            textarea2_2.value = textarea2_2.value.slice(0, 5000);
        }
    });

    const textarea3_1 = document.getElementById('textarea3-1');
    textarea3_1.addEventListener('input', function() {
        const textLength = textarea3_1.value.length;
        if (textLength > 1000) {
            textarea3_1.value = textarea3_1.value.slice(0, 1000);
        }
    });

    const textarea3_2 = document.getElementById('textarea3-2');
    textarea3_2.addEventListener('input', function() {
        const textLength = textarea3_2.value.length;
        if (textLength > 5000) {
            textarea3_2.value = textarea3_2.value.slice(0, 5000);
        }
    });
}

function createFileInput() {
    var dropArea = document.getElementById("drop-area1");
    dropArea.ondrop = dropHandler;
    dropArea.ondragover = dragOverHandler;
    dropArea.ondragenter = dragEnterHandler;
    dropArea.ondragleave = dragLeaveHandler;
    var newScrollView = document.getElementById('scroll-view1');
    autoscroll(newScrollView);
    var fileInput = document.getElementById("file-input1");
    fileInput.onchange = handleFileInputChange;
    var selectButton = document.getElementById("file-button1");
    selectButton.onclick = function () {
        fileInput.value = null;
        fileInput.click();
    };


    var thumbnailArea2 = document.getElementById("thumbnail-area2");
    thumbnailArea2.ondrop = dropHandler2_1;
    thumbnailArea2.ondragover = dragOverHandler2_1;
    thumbnailArea2.ondragenter = dragEnterHandler2_1;
    thumbnailArea2.ondragleave = dragLeaveHandler2_1;
    // var newScrollView2_1 = document.getElementById('scroll-view2-1');
    // autoscroll(newScrollView2_1);
    var fileInput2_1 = document.getElementById("file-input2-1");
    fileInput2_1.onchange = handleFileInputChange2_1;
    var selectButton2_1 = document.getElementById("file-button2-1");
    selectButton2_1.onclick = function(){
        fileInput2_1.value = null;
        fileInput2_1.click();
    };


    var dropArea2 = document.getElementById("drop-area2");
    dropArea2.ondrop = dropHandler2_2;
    dropArea2.ondragover = dragOverHandler2_2;
    dropArea2.ondragenter = dragEnterHandler2_2;
    dropArea2.ondragleave = dragLeaveHandler2_2;
    // var newScrollView2_2 = document.getElementById('scroll-view2-2');
    // autoscroll(newScrollView2_2);
    var fileInput2_2 = document.getElementById("file-input2-2");
    fileInput2_2.onchange = handleFileInputChange2_2;
    var selectButton2_2 = document.getElementById("file-button2-2");
    selectButton2_2.onclick = function(){
        fileInput2_2.value = null;
        fileInput2_2.click();
    };

    var thumbnailArea3 = document.getElementById("thumbnail-area3");
    thumbnailArea3.ondrop = dropHandler3_1;
    thumbnailArea3.ondragover = dragOverHandler3_1;
    thumbnailArea3.ondragenter = dragEnterHandler3_1;
    thumbnailArea3.ondragleave = dragLeaveHandler3_1;
    // var newScrollView2_1 = document.getElementById('scroll-view3-1');
    // autoscroll(newScrollView2_1);
    var fileInput3_1 = document.getElementById("file-input3-1");
    fileInput3_1.onchange = handleFileInputChange3_1;
    var selectButton3_1 = document.getElementById("file-button3-1");
    selectButton3_1.onclick = function(){
        fileInput3_1.value = null;
        fileInput3_1.click();
    };


    var dropArea3 = document.getElementById("drop-area3");
    dropArea3.ondrop = dropHandler3_2;
    dropArea3.ondragover = dragOverHandler3_2;
    dropArea3.ondragenter = dragEnterHandler3_2;
    dropArea3.ondragleave = dragLeaveHandler3_2;
    var newScrollView3_2 = document.getElementById('scroll-view3-2');
    autoscroll(newScrollView3_2);
    var fileInput3_2 = document.getElementById("file-input3-2");
    fileInput3_2.onchange = handleFileInputChange3_2;
    var selectButton3_2 = document.getElementById("file-button3-2");
    selectButton3_2.onclick = function(){
        fileInput3_2.value = null;
        fileInput3_2.click();
    };
}


function dragOverHandler(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
}

function dragEnterHandler(event) {
    event.preventDefault();
    document.getElementById('drop-area1').classList.add('highlight');
}

function dragLeaveHandler(event) {
    event.preventDefault();
    document.getElementById('drop-area1').classList.remove('highlight');
}

function dropHandler(event) {
    event.preventDefault();
    document.getElementById('drop-area1').classList.remove('highlight');
    const files = event.dataTransfer.files;
    handleFiles(files)
    .then(() => {
        const scrollView = document.getElementById('scroll-view1');
        const droparea = document.getElementById('drop-area1');
        droparea.classList.add('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent1');
        selectfilecontent.classList.add('hidden');
        initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });
}


function handleFileInputChange(event) {
    handleFiles(event.target.files)
    .then(() => {
        const scrollView = document.getElementById('scroll-view1');
        const droparea = document.getElementById('drop-area1');
        droparea.classList.add('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent1');
        selectfilecontent.classList.add('hidden');
        initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });

}


function dragOverHandler2_1(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
}

function dragEnterHandler2_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area2').classList.add('highlight');
}

function dragLeaveHandler2_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area2').classList.remove('highlight');
}

function dropHandler2_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area2').classList.remove('highlight');
    const files = event.dataTransfer.files;
    handleFiles2_1(files)
    .then(() => {
        const scrollView = document.getElementById('scroll-view2-1');
        const droparea = document.getElementById('thumbnail-area2');
        const thumbnailarea2 = document.getElementById('thumbnail-area2');
        thumbnailarea2.classList.add('thumbnail-area-mobile');
        const selectfilecontent = document.getElementById('selectfilecontent2-1');
        selectfilecontent.classList.add('hidden');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });
}

function handleFileInputChange2_1(event) {
    handleFiles2_1(event.target.files)
    .then(() => {
        const scrollView = document.getElementById('scroll-view2-1');
        const droparea = document.getElementById('thumbnail-area2');
        const thumbnailarea2 = document.getElementById('thumbnail-area2');
        thumbnailarea2.classList.add('thumbnail-area-mobile');
        const selectfilecontent = document.getElementById('selectfilecontent2-1');
        selectfilecontent.classList.add('hidden');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });

}


function dragOverHandler2_2(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
}

function dragEnterHandler2_2(event) {
    event.preventDefault();
    document.getElementById('drop-area2').classList.add('highlight');
}

function dragLeaveHandler2_2(event) {
    event.preventDefault();
    document.getElementById('drop-area2').classList.remove('highlight');
}

function dropHandler2_2(event) {
    event.preventDefault();
    document.getElementById('drop-area2').classList.remove('highlight');
    const files = event.dataTransfer.files;
    handleFiles2_2(files).then(() => {
        const scrollView = document.getElementById('scroll-view2-2');
        const droparea = document.getElementById('drop-area2');
        const droparea2 = document.getElementById('drop-area2');
        droparea2.classList.remove('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent2-2');
        selectfilecontent.classList.add('hidden');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });
}


function handleFileInputChange2_2(event){
    handleFiles2_2(event.target.files).then(() => {
        // const scrollView = document.getElementById('scroll-view2-2');
        // const droparea = document.getElementById('drop-area2');
        const droparea2 = document.getElementById('drop-area2');
        droparea2.classList.remove('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent2-2');
        selectfilecontent.classList.add('hidden');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });

}

function dragOverHandler3_1(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
}

function dragEnterHandler3_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area3').classList.add('highlight');
}

function dragLeaveHandler3_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area3').classList.remove('highlight');
}

function dropHandler3_1(event) {
    event.preventDefault();
    document.getElementById('thumbnail-area3').classList.remove('highlight');
    const files = event.dataTransfer.files;
    handleFiles3_1(files)
    .then(() => {
        // const scrollView = document.getElementById('scroll-view3-1');
        // const droparea = document.getElementById('thumbnail-area3');
        const selectfilecontent = document.getElementById('selectfilecontent3-1');
        selectfilecontent.classList.add('hidden');
        const thumbnailarea3 = document.getElementById('thumbnail-area3');
        thumbnailarea3.classList.add('thumbnail-area-mobile');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });
}

function handleFileInputChange3_1(event) {
    handleFiles3_1(event.target.files)
    .then(() => {
        // const scrollView = document.getElementById('scroll-view3-1');
        // const droparea = document.getElementById('thumbnail-area3');
        const thumbnailarea3 = document.getElementById('thumbnail-area3');
        thumbnailarea3.classList.add('thumbnail-area-mobile');
        const selectfilecontent = document.getElementById('selectfilecontent3-1');
        selectfilecontent.classList.add('hidden');
        // initpaging(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });

}


function dragOverHandler3_2(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
}

function dragEnterHandler3_2(event) {
    event.preventDefault();
    document.getElementById('drop-area3').classList.add('highlight');
}

function dragLeaveHandler3_2(event) {
    event.preventDefault();
    document.getElementById('drop-area3').classList.remove('highlight');
}

function dropHandler3_2(event) {
    event.preventDefault();
    document.getElementById('drop-area3').classList.remove('highlight');
    const files = event.dataTransfer.files;
    handleFiles3_2(files).then(() => {
        const scrollView = document.getElementById('scroll-view3-2');
        const droparea = document.getElementById('drop-area3');
        droparea.classList.add('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent3-2');
        selectfilecontent.classList.add('hidden');
        initpaging3(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });
}


function handleFileInputChange3_2(event){
    handleFiles3_2(event.target.files).then(() => {
        const scrollView = document.getElementById('scroll-view3-2');
        const droparea = document.getElementById('drop-area3');
        droparea.classList.add('drop-area');
        const selectfilecontent = document.getElementById('selectfilecontent3-2');
        selectfilecontent.classList.add('hidden');
        initpaging3(droparea, scrollView);
    })
    .catch(error => {
        console.error('Error occurred while processing images:', error);
    });

}


function fileserror(files){
    let imageCount = 0;
    let videoCount = 0;
    const scrollView = document.getElementById('scroll-view1');
    const errormessage = document.getElementById('errormessage1');
    const imageElements = scrollView.querySelectorAll('img');
    const videoElements = scrollView.querySelectorAll('video');
    imageCount += imageElements.length;
    videoCount += videoElements.length;

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
            imageCount++;
            if (imageCount > 1000) {
                errormessage.textContent = "画像は1000枚までアップロード可能です";
                return true;
            }
            if(imageCount*videoCount!==0){
                errormessage.textContent = "画像と動画の同時アップロードはできません";
                return true;
            }
        } else if (file.type.startsWith('video/')) {
            videoCount++;
            if (videoCount > 1) {
                errormessage.textContent = "動画は1つのみアップロード可能です";
                return true;
            }
            if(imageCount*videoCount!==0){
                errormessage.textContent = "画像と動画の同時アップロードはできません";
                return true;
            }
        } else {
            errormessage.textContent = "画像か動画のみアップロード可能です";
            return true;
        }
    }
}


function fileserror2_1(files){
    let imageCount = 0;
    const scrollView = document.getElementById('scroll-view2-1');
    const errormessage = document.getElementById('errormessage2');
    const imageElements = scrollView.querySelectorAll('img');
    imageCount += imageElements.length;

        const file = files[0];
        if (file.type.startsWith('image/')) {
            imageCount++;
            if (imageCount > 1) {
                errormessage.textContent = "サムネイル画像は1枚までアップロード可能です";
                return true;
            }
        } else {
            errormessage.textContent = "画像のみアップロード可能です";
            return true;
        }
}


function fileserror2_2(files){
    let videoCount = 0;
    const scrollView = document.getElementById('scroll-view2-2');
    const errormessage = document.getElementById('errormessage2');
    const videoElements = scrollView.querySelectorAll('video');
    videoCount += videoElements.length;

        const file = files[0];
        if (file.type.startsWith('video/')) {
            videoCount++;
            if (videoCount > 1) {
                errormessage.textContent = "動画は1つのみアップロード可能です";
                return true;
            }
        } else {
            errormessage.textContent = "動画のみアップロード可能です";
            return true;
        }
}

function fileserror3_1(files){
    let imageCount = 0;
    const scrollView = document.getElementById('scroll-view3-1');
    const errormessage = document.getElementById('errormessage3');
    const imageElements = scrollView.querySelectorAll('img');
    imageCount += imageElements.length;

        const file = files[0];
        if (file.type.startsWith('image/')) {
            imageCount++;
            if (imageCount > 1) {
                errormessage.textContent = "サムネイル画像は1枚までアップロード可能です";
                return true;
            }
        } else {
            errormessage.textContent = "画像のみアップロード可能です";
            return true;
        }
}


function fileserror3_2(files){
    let imageCount = 0;
    const scrollView = document.getElementById('scroll-view3-2');
    const errormessage = document.getElementById('errormessage3');
    const imageElements = scrollView.querySelectorAll('img');
    imageCount += imageElements.length;

    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
            imageCount++;
            if (imageCount > 1000) {
                errormessage.textContent = "画像は1000枚までアップロード可能です";
                return true;
            }
        }else {
            errormessage.textContent = "画像のみアップロード可能です";
            return true;
        }
    }
}

function handleFiles(files) {
    if(fileserror(files)){
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage1');
            errormessage.textContent = "";
        }, 5000); 
        return;
    }
    return new Promise((resolve, reject) => {
        const scrollView = document.getElementById('scroll-view1');
        const droparea = document.getElementById('drop-area1');
        let mediaCount = 0;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
                const reader = new FileReader();

                const promise = new Promise((resolve, reject) => {
                    reader.onload = function (e) {
                        if (file.type.startsWith('image/')) {
                            const img = document.createElement('img');
                            img.src = e.target.result;
                            img.classList.add("imageclass");
                            scrollView.style.display = 'flex';
                            var page = document.createElement('div');
                            page.classList.add("page");
                            page.appendChild(img);
                        } else if (file.type.startsWith('video/')) {
                            const video = document.createElement('video');
                            video.src = e.target.result;
                            video.controls = true;
                            video.classList.add("videoclass");
                            scrollView.style.display = 'flex';
                            var page = document.createElement('div');
                            page.classList.add("page");
                            page.appendChild(video);
                        }

                        var removebutton = document.createElement('img');
                        removebutton.classList.add('mediaremovebutton');
                        removebutton.src = 'img/times2.svg';
                    
                        removebutton.addEventListener('click', function () {
                            page.remove();
                            initpaging(droparea, scrollView);
                        });
                        page.appendChild(removebutton);

                        scrollView.appendChild(page);
                        resolve();
                    };
                    reader.onerror = function (e) {
                        console.error('Error occurred while reading file:', e);
                        reject(e);
                    };
                });

                reader.readAsDataURL(file);

                promise.then(() => {
                    mediaCount++;
                    if (mediaCount === files.length) {
                        resolve();
                    }
                });
            } else {
                alert('Please select an image or video file.');
            }
        }
    });
}

function handleFiles2_1(files) {
    if(fileserror2_1(files)){
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage2');
            errormessage.textContent = "";
        }, 5000); 
        return;
    }
    return new Promise((resolve, reject) => {
        const scrollView = document.getElementById('scroll-view2-1');
        const droparea = document.getElementById('thumbnail-area2');
        let mediaCount = 0;
        const file = files[0];
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();

            const promise = new Promise((resolve, reject) => {
                reader.onload = function (e) {
                    if (file.type.startsWith('image/')) {
                        const img = new Image();
                        img.onload = function() {
                            const aspectRatio = 16 / 9;
                            let width = img.width;
                            let height = img.height;
                            let x = 0;
                            let y = 0;
                            
                            // 画像を16:9のアスペクト比で切り抜く
                            if (width / height > aspectRatio) {
                                width = height * aspectRatio;
                                x = (img.width - width) / 2;
                            } else {
                                height = width / aspectRatio;
                                y = (img.height - height) / 2;
                            }

                            const canvas = document.createElement('canvas');
                            const ctx = canvas.getContext('2d');
                            canvas.width = width; // Width * arbitrary scaling factor
                            canvas.height = height; // Height * arbitrary scaling factor
                            ctx.drawImage(img, x, y, width, height, 0, 0, canvas.width, canvas.height);

                            const croppedImageUrl = canvas.toDataURL(file.type);

                            const croppedImg = document.createElement('img');
                            croppedImg.src = croppedImageUrl;
                            croppedImg.classList.add("imageclass");
                            scrollView.style.display = 'flex';
                            var page = document.createElement('div');
                            page.classList.add("page");
                            page.appendChild(croppedImg);
                            
                            var removebutton = document.createElement('img');
                            removebutton.classList.add('mediaremovebutton');
                            removebutton.src = 'img/times2.svg';
                        
                            removebutton.addEventListener('click', function () {
                                page.remove();
                                let numPages = scrollView.childElementCount;
                                if(numPages === 0){
                                  const selectfilecontent = document.getElementById('selectfilecontent2-1');
                                  selectfilecontent.classList.remove('hidden');
                                  scrollView.style.display = 'none';
                                  const thumbnailarea2 = document.getElementById('thumbnail-area2');
                                  thumbnailarea2.classList.remove('thumbnail-area-mobile');
                                  const errormessage = document.getElementById('errormessage2');
                                  errormessage.textContent = "";
                                }
                            });
                            page.appendChild(removebutton);
                            
                            scrollView.appendChild(page);
                            resolve();
                        };
                        img.src = e.target.result;
                    }
                };
                reader.onerror = function (e) {
                    console.error('Error occurred while reading file:', e);
                    reject(e);
                };
            });

            reader.readAsDataURL(file);

            promise.then(() => {
                mediaCount++;
                if (mediaCount === files.length) {
                    resolve();
                }
            });
        } else {
            alert('Please select an image or video file.');
        }
    });
}


function handleFiles2_2(files) {
    if(fileserror2_2(files)){
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage2');
            errormessage.textContent = "";
        }, 5000); 
        return;
    }
    return new Promise((resolve, reject) => {
        const scrollView = document.getElementById('scroll-view2-2');
        const droparea = document.getElementById('drop-area2');
        let mediaCount = 0;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.type.startsWith('video/')) {
                const reader = new FileReader();

                const promise = new Promise((resolve, reject) => {
                    reader.onload = function (e) {
                        if (file.type.startsWith('video/')) {
                            const video = document.createElement('video');
                            video.src = e.target.result;
                            video.controls = true;
                            video.classList.add("videoclass");
                            scrollView.style.display = 'flex';
                            var page = document.createElement('div');
                            page.classList.add("page");
                            page.appendChild(video);
                        }

                        var removebutton = document.createElement('img');
                        removebutton.classList.add('mediaremovebutton');
                        removebutton.src = 'img/times2.svg';
                    
                        removebutton.addEventListener('click', function () {
                            page.remove();
                            let numPages = scrollView.childElementCount;
                            if(numPages === 0){
                              const selectfilecontent = document.getElementById('selectfilecontent2-2');
                              selectfilecontent.classList.remove('hidden');
                              scrollView.style.display = 'none';
                              const droparea2 = document.getElementById('drop-area2');
                              droparea2.classList.remove('drop-area');
                              const errormessage = document.getElementById('errormessage2');
                              errormessage.textContent = "";
                            }
                        });
                        page.appendChild(removebutton);

                        scrollView.appendChild(page);
                        resolve();
                    };
                    reader.onerror = function (e) {
                        console.error('Error occurred while reading file:', e);
                        reject(e);
                    };
                });

                reader.readAsDataURL(file);

                promise.then(() => {
                    mediaCount++;
                    if (mediaCount === files.length) {
                        resolve();
                    }
                });
            } else {
                alert('Please select an image or video file.');
            }
        }
    });
}


async function handleFiles3(files, isType1) {
    const scrollView = isType1 ? document.getElementById('scroll-view3-1') : document.getElementById('scroll-view3-2');
    const droparea = isType1 ? null : document.getElementById('drop-area3');

    if ((isType1 && fileserror3_1(files)) || (!isType1 && fileserror3_2(files))) {
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage3');
            errormessage.textContent = "";
        }, 5000); 
        return;
    }

    try {
        const processFile = async (file) => {
            if (!file.type.startsWith('image/')) {
                alert('画像ファイルを選択してください。');
                return null;
            }

            return new Promise((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = function (e) {
                    const img = new Image();
                    img.onload = function() {
                        const aspectRatio = 3 / 4;
                        let width = img.width;
                        let height = img.height;
                        let x = 0;
                        let y = 0;
                        
                        if (width / height > aspectRatio) {
                            width = height * aspectRatio;
                            x = (img.width - width) / 2;
                        } else {
                            height = width / aspectRatio;
                            y = (img.height - height) / 2;
                        }

                        const canvas = document.createElement('canvas');
                        const ctx = canvas.getContext('2d');
                        canvas.width = width;
                        canvas.height = height;
                        ctx.drawImage(img, x, y, width, height, 0, 0, canvas.width, canvas.height);

                        const imageUrl = canvas.toDataURL(file.type);

                        const page = document.createElement('div');
                        page.classList.add("page");

                        const imgElement = document.createElement('img');
                        imgElement.src = imageUrl;
                        imgElement.classList.add("imageclass");
                        page.appendChild(imgElement);

                        const removeButton = document.createElement('img');
                        removeButton.classList.add('mediaremovebutton');
                        removeButton.src = 'img/times2.svg';
                        removeButton.addEventListener('click', function () {
                            page.remove();
                            if (scrollView.childElementCount === 0) {
                                const selectfilecontent = document.getElementById('selectfilecontent3-1');
                                if (selectfilecontent) {
                                    selectfilecontent.classList.remove('hidden');
                                }
                                scrollView.style.display = 'none';
                                const thumbnailarea3 = document.getElementById('thumbnail-area3');
                                if (thumbnailarea3) {
                                    thumbnailarea3.classList.remove('thumbnail-area-mobile');
                                }
                                const errormessage = document.getElementById('errormessage3');
                                if (errormessage) {
                                    errormessage.textContent = "";
                                }
                            }
                        });
                        page.appendChild(removeButton);

                        resolve(page);
                    };
                    img.src = e.target.result;
                };
                reader.onerror = function (e) {
                    console.error('ファイルの読み取り中にエラーが発生しました:', e);
                    reject(e);
                };

                reader.readAsDataURL(file);
            });
        };

        const pages = await Promise.all(Array.from(files).map(processFile));

        pages.forEach(page => {
            if (page) {
                scrollView.appendChild(page);
            }
        });

        scrollView.style.display = 'flex';

        if (!isType1) {
            initpaging3(droparea, scrollView);
        }
    } catch (error) {
        console.error('ファイル処理中にエラーが発生しました:', error);
    }
}

function handleFiles3_1(files) {
    if (fileserror3_1(files)) {
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage3');
            errormessage.textContent = "";
        }, 5000); 
        return Promise.resolve(); // ファイルエラー時に空の Promise を返す
    }

    return handleFiles3(files, true); // handleFiles が Promise を返すことを確認
}

function handleFiles3_2(files) {
    if (fileserror3_2(files)) {
        setTimeout(function() {
            const errormessage = document.getElementById('errormessage3');
            errormessage.textContent = "";
        }, 5000); 
        return Promise.resolve(); // ファイルエラー時に空の Promise を返す
    }

    return handleFiles3(files, false); // handleFiles が Promise を返すことを確認
}





function autoscroll(scrollView) {
    let isScrolling = false;
    let scrollTimeout; // setTimeout の戻り値を格納する変数

    scrollView.addEventListener('scroll', () => {
        isScrolling = true;

        // 前回の setTimeout をクリアして新しいものをセットする
        clearTimeout(scrollTimeout);

        // スクロールが停止しているかどうかを確認し、停止していれば scrollToClosestPage を実行
        scrollTimeout = setTimeout(() => {
            isScrolling = false;
            scrollToClosestPage(scrollView);
        }, 50); // 50ms 後にスクロールが停止しているか確認
    });
}



function scrollToClosestPage(scrollView) {
  const currentPageWidth = scrollView.offsetWidth;
  const currentScrollLeft = scrollView.scrollLeft;
  const currentPageIndex = Math.floor(currentScrollLeft / currentPageWidth);
  const nextPageScrollLeft = (currentPageIndex + 1) * currentPageWidth;
  const previousPageScrollLeft = currentPageIndex * currentPageWidth;

  // 現在のスクロール位置から次のページと前のページまでの距離を計算し、近い方にスクロールする
  const distanceToNextPage = Math.abs(nextPageScrollLeft - currentScrollLeft);
  const distanceToPreviousPage = Math.abs(currentScrollLeft - previousPageScrollLeft);

  if (distanceToNextPage < distanceToPreviousPage) {
      scrollView.scrollTo({
          left: nextPageScrollLeft,
          behavior: 'smooth'
      });
  } else {
      scrollView.scrollTo({
          left: previousPageScrollLeft,
          behavior: 'smooth'
      });
  }
}


function initpaging(parentElement, scrollView) {
const paginationContainertoremove = parentElement.querySelector('.pagination-container2');
if (paginationContainertoremove) {
    parentElement.removeChild(paginationContainertoremove);
}

  let numPages = scrollView.childElementCount;
  const paginationContainer = document.createElement('div');
  paginationContainer.classList.add('pagination-container2');

  for (let i = 0; i < numPages; i++) {
      const pageIndicator = document.createElement('div');
      pageIndicator.classList.add('page-indicator2');
      if (i === 0) {
          pageIndicator.classList.add('active');
      }
      paginationContainer.appendChild(pageIndicator);
  }
  parentElement.appendChild(paginationContainer);
  if(numPages === 0){
    const selectfilecontent = document.getElementById('selectfilecontent1');
    selectfilecontent.classList.remove('hidden');
    const scrollView = document.getElementById('scroll-view1');
    scrollView.style.display = 'none';
    const droparea = document.getElementById('drop-area1');
    droparea.classList.remove('drop-area');
    const errormessage = document.getElementById('errormessage1');
    errormessage.textContent = "";
  }else{
    const currentPageNumber = getCurrentPageNumber(scrollView);
    updatePageIndicators(paginationContainer, currentPageNumber);
  }

  scrollView.addEventListener('scroll', () => {
      const currentPageNumber = getCurrentPageNumber(scrollView);
      updatePageIndicators(paginationContainer, currentPageNumber);
  });
}

function initpaging3(parentElement, scrollView) {
    const paginationContainertoremove = parentElement.querySelector('.pagination-container3');
    if (paginationContainertoremove) {
        parentElement.removeChild(paginationContainertoremove);
    }
    
      let numPages = scrollView.childElementCount;
      const paginationContainer = document.createElement('div');
      paginationContainer.classList.add('pagination-container3');
    
      for (let i = 0; i < numPages; i++) {
          const pageIndicator = document.createElement('div');
          pageIndicator.classList.add('page-indicator3');
          if (i === 0) {
              pageIndicator.classList.add('active');
          }
          paginationContainer.appendChild(pageIndicator);
      }
      parentElement.appendChild(paginationContainer);
      if(numPages === 0){
        const selectfilecontent = document.getElementById('selectfilecontent3-2');
        selectfilecontent.classList.remove('hidden');
        const scrollView = document.getElementById('scroll-view3-2');
        scrollView.style.display = 'none';
        const droparea = document.getElementById('drop-area3');
        droparea.classList.remove('drop-area');
        const errormessage = document.getElementById('errormessage3');
        errormessage.textContent = "";
      }else{
        const currentPageNumber = getCurrentPageNumber(scrollView);
        updatePageIndicators3(paginationContainer, currentPageNumber);
      }
    
      scrollView.addEventListener('scroll', () => {
          const currentPageNumber = getCurrentPageNumber(scrollView);
          updatePageIndicators3(paginationContainer, currentPageNumber);
      });
    }

function updatePageIndicators(paginationContainer, currentPageNumber) {
  const pageIndicators = paginationContainer.querySelectorAll('.page-indicator2');

  pageIndicators.forEach((indicator, index) => {
      if (index === currentPageNumber) {
          indicator.classList.add('active');
      } else {
          indicator.classList.remove('active');
      }
  });
}

function updatePageIndicators3(paginationContainer, currentPageNumber) {
    const pageIndicators = paginationContainer.querySelectorAll('.page-indicator3');
  
    pageIndicators.forEach((indicator, index) => {
        if (index === currentPageNumber) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
  }


function getCurrentPageNumber(scrollView) {
  const currentPageWidth = scrollView.offsetWidth; // 各ページの幅
  const scrollViewCenter = scrollView.scrollLeft + scrollView.offsetWidth / 2; // 現在のスクロール位置の中央位置

  // 現在のスクロール位置からページ番号を計算
  const currentPageNumber = Math.floor(scrollViewCenter / currentPageWidth);

  return currentPageNumber;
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

async function handleButtonClick(button) {
    button.disabled = true;
    try {
        var timestamp = await getCurrentUnixTimestamp();
        // var firebaseTimestamp = firebase.firestore.Timestamp.fromMillis(numericTimestamp);

    } catch (error) {
        console.error('Error getting current Unix timestamp:', error);
        alert('エラーが発生しました。時間を空けてからもう一度お試しください。');
        button.disabled = false;
        return;
    }

    var radioButtons = document.getElementsByName('options1-1');
    var radioButtons2 = document.getElementsByName('options1-2');
    if(!checkRadioSelection(radioButtons) || !checkRadioSelection(radioButtons2)){
        alert('ボタンが選択されていません');
        button.disabled = false;
        return;
    }

    var release = getRadiovalue(radioButtons);
    var canappstr = getRadiovalue(radioButtons2);
    var canapp = canappstr;

    var textarea = document.getElementById('textarea1');
    const images = document.querySelectorAll('#scroll-view1 img:not(.mediaremovebutton)');
    const Video = document.querySelector('#scroll-view1 video');

    var textareaValue = textarea.value;
    const imageSrcs = Array.from(images).map(img => img.src);
    var videoSrc = ''
    if(Video){
        videoSrc = Video.src;
    }

    if (textareaValue === "" && images.length === 0 && !Video) {
        alert('テキスト、画像、動画などを投稿してください');
        button.disabled = false;
        return;
    }

    const data = {
        'posttext':textareaValue,
        'date': serverTimestamp(),
        'likes': 0,
        'comment': 0,
        'interested': [],
        'uid': auth.currentUser.uid,
        'type':'post',
        'canapp':canapp,
        'release':release,
        'score' :0,
        'impression':0
    };


    const overlay = document.getElementById('overlay_post1-1');
    overlay.classList.add('hidden');
    const postElements = document.querySelectorAll('.post');
    postElements.forEach(element => {
        element.classList.add('hidden');
    });
    button.disabled = false;
    const scrollView = document.getElementById('scroll-view1');
    while (scrollView.firstChild) {
        scrollView.removeChild(scrollView.firstChild);
    }
    const selectfilecontent = document.getElementById('selectfilecontent1');
    selectfilecontent.classList.remove('hidden');
    const errormessage = document.getElementById('errormessage1');
    errormessage.textContent = "";
    scrollView.style.display = 'none';
    const droparea1 = document.getElementById('drop-area1');
    droparea1.classList.remove('drop-area');
    textarea.value = '';
    radioButtons.forEach(radio => {
        radio.checked = false;
    });
    radioButtons2.forEach(radio => {
        radio.checked = false;
    });
    const droparea = document.getElementById('drop-area1');
    const paginationContainertoremove = droparea.querySelector('.pagination-container2');
    if (paginationContainertoremove) {
        droparea.removeChild(paginationContainertoremove);
    }

    if (images && images.length > 0) {
        setimagestodata(data, imageSrcs, release,timestamp,'post')
            .then((data) => {
                setdatatofirebase(data, release,'post');
                return;
            })
            .catch((error) => {
            });
    } else if (Video) {
        setvideotodata(data, videoSrc, release,timestamp,'video')
            .then((data) => {
                setdatatofirebase(data, release,'post');
                return;
            })
            .catch((error) => {
                // エラーハンドリング
            });
    } else {
        setdatatofirebase(data, release,'post');
        return;
    }

    
}


async function handleButtonClick2(button) {
    button.disabled = true;
    try {
        var timestamp = await getCurrentUnixTimestamp();
        // const firebaseTimestamp = Timestamp.fromDate(timestamp);

        // var firebaseTimestamp = firebase.firestore.Timestamp.fromMillis(numericTimestamp);

    } catch (error) {
        console.error('Error getting current Unix timestamp:', error);
        alert('エラーが発生しました。時間を空けてからもう一度お試しください。');
        button.disabled = false;
        return;
    }
    var radioButtons = document.getElementsByName('options2-1');
    var radioButtons2 = document.getElementsByName('options2-2');
    if(!checkRadioSelection(radioButtons) || !checkRadioSelection(radioButtons2)){
        alert('ボタンが選択されていません');
        button.disabled = false;
        return;
    }

    var release = getRadiovalue(radioButtons);
    var canappstr = getRadiovalue(radioButtons2);
    var canapp = canappstr;

    var textarea = document.getElementById('textarea2-1');
    var textarea2 = document.getElementById('textarea2-2');
    var numericInput = document.getElementById('numericInput2');
    const thumbnail = document.querySelectorAll('#scroll-view2-1 img:not(.mediaremovebutton)');
    const Video = document.querySelector('#scroll-view2-2 video');
    var textareaValue = textarea.value;
    var textareaValue2 = textarea2.value;
    const thumbnailSrcs = Array.from(thumbnail).map(img => img.src);
    var videoSrc = ''
    if(Video){
        videoSrc = Video.src;
    }
    checknumber(numericInput);
    var coin = numericInput.value;


    if (thumbnail.length === 0 || !Video) {
        alert('サムネイル、動画を投稿してください');
        button.disabled = false;
        return;
    }
    

    const data = {
        'posttext':textareaValue,
        'detailtext':textareaValue2,
        'date': serverTimestamp(),
        'likes': 0,
        'comment': 0,
        'interested': [],
        'uid': auth.currentUser.uid,
        'type':'video',
        'canapp':canapp,
        'release':release,
        'score' :0,
        'impression':0,
        'bought':0,
        'coin':coin
    };

    const overlay = document.getElementById('overlay_post1-2');
    overlay.classList.add('hidden');
    const postElements = document.querySelectorAll('.post');
    postElements.forEach(element => {
        element.classList.add('hidden');
    });
    button.disabled = false;
    textarea.value = '';
    textarea2.value = '';
    const scrollView = document.getElementById('scroll-view2-1');
    while (scrollView.firstChild) {
        scrollView.removeChild(scrollView.firstChild);
    }
    const scrollView2 = document.getElementById('scroll-view2-2');
    while (scrollView2.firstChild) {
        scrollView2.removeChild(scrollView2.firstChild);
    }
    const selectfilecontent = document.getElementById('selectfilecontent2-1');
    selectfilecontent.classList.remove('hidden');
    const selectfilecontent2 = document.getElementById('selectfilecontent2-2');
    selectfilecontent2.classList.remove('hidden');
    const errormessage = document.getElementById('errormessage2');
    errormessage.textContent = "";
    const thumbnailarea2 = document.getElementById('thumbnail-area2');
    thumbnailarea2.classList.remove('thumbnail-area-mobile');
    const droparea2 = document.getElementById('drop-area2');
    droparea2.classList.remove('drop-area');
    scrollView.style.display = 'none';
    scrollView2.style.display = 'none';
    textarea.value = '';
    radioButtons.forEach(radio => {
        radio.checked = false;
    });
    radioButtons2.forEach(radio => {
        radio.checked = false;
    });
    numericInput.value = 0;
    // const droparea = document.getElementById('drop-area1');
    // const paginationContainertoremove = droparea.querySelector('.pagination-container2');
    // if (paginationContainertoremove) {
    //     droparea.removeChild(paginationContainertoremove);
    // }

    if (thumbnail.length === 1 && Video) {
        setimagestodata(data, thumbnailSrcs, release, timestamp,'thumbnail')
            .then((data) => {
                setvideotodata(data, videoSrc, release, timestamp,'video')
                .then((data) => {
                    setdatatofirebase(data, release,'video');
                    return;
                })
            })
    }
    
}

async function handleButtonClick3(data,textarea,button,topdata,topdocid) {
    button.disabled = true;
    try {
        var timestamp = await getCurrentUnixTimestamp();
    } catch (error) {
        console.error('Error getting current Unix timestamp:', error);
        alert('エラーが発生しました。時間を空けてからもう一度お試しください。');
        button.disabled = false;
        return;
    }
    
    const textareaValue = textarea.value;
    var rootuid = data.rootuid;
    var roottype = data.roottype;
    var root = data.root;
    if(topdata.hasOwnProperty("root")){
        rootuid = topdata.rootuid;
        root = topdata.root;
        roottype = data.roottype;
    }else{
        rootuid = topdata.uid;
        root = topdocid;
        roottype = findtype(topdata);
    }

    const postdata = {
        'posttext':textareaValue,
        'date': serverTimestamp(),
        'likes': 0,
        'comment': 0,
        'interested': [],
        'uid': auth.currentUser.uid,
        'type':'post',
        'canapp':topdata.canapp,
        'score' :0,
        'impression':0,
        'roottype':roottype,
        'rootuid':rootuid,
        'root':root,
        'parent':topdocid
    };

    textarea.value = '';
    button.disabled = false;
    const userPostCollectionRef = collection(db,"users",rootuid,roottype,root,'reply');
    let userPostCollectionRef2 = doc(collection(db,"users",rootuid,roottype),root);
    let userPostCollectionRef3 = doc(collection(db,"users",rootuid,roottype,root,'reply'),topdocid);
    let userPostCollectionRef4 = doc(collection(db,"home"),root);
    addDoc(userPostCollectionRef, postdata)
        .then((docRef) => {
            alert("投稿が完了しました");
            sessionStorage.removeItem('replydate');
        })
        .catch((error) => {
            console.log(error);
            return;
        });
    if(root = topdocid){
        getDoc(userPostCollectionRef2)
        .then((docSnapshot) => {
            if (docSnapshot.exists()) {
                const data = docSnapshot.data();
                var comment = data.comment;
                var score = data.score;
                comment = comment + 1;
                score = score + 5;
                updateDoc(userPostCollectionRef2,{"comment" : comment,"score":score});
            }
        });
        getDoc(userPostCollectionRef4)
        .then((docSnapshot) => {
            if (docSnapshot.exists()) {
                const data = docSnapshot.data();
                var comment = data.comment;
                var score = data.score;
                comment = comment + 1;
                score = score + 5;
                updateDoc(userPostCollectionRef4,{"comment" : comment,"score":score});
            }
        });
    }else{
        getDoc(userPostCollectionRef3)
        .then((docSnapshot) => {
            if (docSnapshot.exists()) {
                const data = docSnapshot.data();
                var comment = data.comment;
                var score = data.score;
                comment = comment + 1;
                score = score + 5;
                updateDoc(userPostCollectionRef3,{"comment" : comment,"score":score});
            }
        });
    }
    
    
}

async function handleButtonClick4(button) {
    button.disabled = true;
    try {
        var timestamp = await getCurrentUnixTimestamp();
        // const firebaseTimestamp = Timestamp.fromDate(timestamp);

        // var firebaseTimestamp = firebase.firestore.Timestamp.fromMillis(numericTimestamp);

    } catch (error) {
        console.error('Error getting current Unix timestamp:', error);
        alert('エラーが発生しました。時間を空けてからもう一度お試しください。');
        button.disabled = false;
        return;
    }
    var radioButtons = document.getElementsByName('options3-1');
    var radioButtons2 = document.getElementsByName('options3-2');
    var radioButtons3 = document.getElementsByName('options3-3');
    if(!checkRadioSelection(radioButtons) || !checkRadioSelection(radioButtons2) || !checkRadioSelection(radioButtons3)){
        alert('ボタンが選択されていません');
        button.disabled = false;
        return;
    }

    var release = getRadiovalue(radioButtons);
    var canappstr = getRadiovalue(radioButtons2);
    var direction = getRadiovalue(radioButtons3);
    var canapp = canappstr;

    var textarea = document.getElementById('textarea3-1');
    var textarea2 = document.getElementById('textarea3-2');
    var numericInput = document.getElementById('numericInput3');
    const thumbnail = document.querySelectorAll('#scroll-view3-1 img:not(.mediaremovebutton)');
    const images = document.querySelectorAll('#scroll-view3-2 img:not(.mediaremovebutton)');

    var textareaValue = textarea.value;
    var textareaValue2 = textarea2.value;
    const thumbnailSrcs = Array.from(thumbnail).map(img => img.src);
    const imageSrcs = Array.from(images).map(img => img.src);

    checknumber(numericInput);
    var coin = numericInput.value;


    if (thumbnail.length === 0  || images.length === 0) {
        alert('サムネイル、写真を投稿してください');
        button.disabled = false;
        return;
    }
    

    const data = {
        'posttext':textareaValue,
        'detailtext':textareaValue2,
        'date': serverTimestamp(),
        'likes': 0,
        'comment': 0,
        'interested': [],
        'uid': auth.currentUser.uid,
        'type':'work',
        'canapp':canapp,
        'release':release,
        'direction':direction,
        'score' :0,
        'impression':0,
        'bought':0,
        'coin':coin
    };

    const overlay = document.getElementById('overlay_post1-3');
    overlay.classList.add('hidden');
    const postElements = document.querySelectorAll('.post');
    postElements.forEach(element => {
        element.classList.add('hidden');
    });
    button.disabled = false;
    textarea.value = '';
    textarea2.value = '';
    const scrollView = document.getElementById('scroll-view3-1');
    while (scrollView.firstChild) {
        scrollView.removeChild(scrollView.firstChild);
    }
    const scrollView2 = document.getElementById('scroll-view3-2');
    while (scrollView2.firstChild) {
        scrollView2.removeChild(scrollView2.firstChild);
    }
    const selectfilecontent = document.getElementById('selectfilecontent3-1');
    selectfilecontent.classList.remove('hidden');
    const selectfilecontent2 = document.getElementById('selectfilecontent3-2');
    selectfilecontent2.classList.remove('hidden');
    const errormessage = document.getElementById('errormessage3');
    errormessage.textContent = "";
    scrollView.style.display = 'none';
    scrollView2.style.display = 'none';
    const thumbnailarea3 = document.getElementById('thumbnail-area3');
    thumbnailarea3.classList.remove('thumbnail-area-mobile');
    const droparea3 = document.getElementById('drop-area3');
    droparea3.classList.remove('drop-area');
    textarea.value = '';
    radioButtons.forEach(radio => {
        radio.checked = false;
    });
    radioButtons2.forEach(radio => {
        radio.checked = false;
    });
    numericInput.value = 0;
    const droparea = document.getElementById('drop-area3');
    const paginationContainertoremove = droparea.querySelector('.pagination-container3');
    if (paginationContainertoremove) {
        droparea.removeChild(paginationContainertoremove);
    }

    if (thumbnail.length === 1 && images && images.length > 0) {
        setimagestodata(data, thumbnailSrcs, release, timestamp,'thumbnail')
            .then((data) => {
                setimagestodata(data, imageSrcs, release, timestamp,'works')
                .then((data) => {
                    setdatatofirebase(data, release,'works');
                    return;
                })
            })
    }
    
}


async function handleButtonClick5(button) {
    button.disabled = true;

    var editnamefield = document.getElementById('editnamefield');
    var editwhatiamfield = document.getElementById('editwhatiamfield');
    var editmembertier1 = document.getElementById('editmembertier1');
    var editmembertier2 = document.getElementById('editmembertier2');
    var editmembertier3 = document.getElementById('editmembertier3');

    const image = document.getElementById('editprofileimg');

    var editnamefieldValue = editnamefield.value;
    var editwhatiamfieldValue = editwhatiamfield.value;
    var editmembertier1Value = editmembertier1.value;
    var editmembertier2Value = editmembertier2.value;
    var editmembertier3Value = editmembertier3.value;

    const imageSrc = image.src;
    
    if (editnamefieldValue === "" || editnamefieldValue === undefined || editnamefieldValue === null) {
        alert('名前を入力してください');
        button.disabled = false;
        return;
    }

    if (editmembertier1Value === "" || editmembertier1Value === undefined || editmembertier1Value === null || editmembertier2Value === "" || editmembertier2Value === undefined || editmembertier2Value === null || editmembertier3Value === "" || editmembertier3Value === undefined || editmembertier3Value === null) {
        alert('会員設定をすべて入力してください');
        button.disabled = false;
        return;
    }

    if(!validateInput(editmembertier1Value) || !validateInput(editmembertier2Value) || !validateInput(editmembertier3Value)){
        alert('会員設定は半角の数値のみです。');
        button.disabled = false;
        return;
    }

    if(!validateInput2(editmembertier1Value) || !validateInput2(editmembertier2Value) || !validateInput2(editmembertier3Value)){
        alert('会員費は100円以上から可能です。');
        button.disabled = false;
        return;
    }

    if (editwhatiamfieldValue === undefined || editwhatiamfieldValue === null) {
        editwhatiamfieldValue = '';
    }

    const match = setString(editnamefieldValue);

    const data = {
        'name':editnamefieldValue,
        'whatiam':editwhatiamfieldValue,
        'membercoin':[parseInt(editmembertier1Value, 10),parseInt(editmembertier2Value, 10),parseInt(editmembertier3Value, 10)],
        'match' : match
    };
    
    if(isFirebaseStorageURL(imageSrc)){
        data['imageurl'] = imageSrc;
    }

    if (imageSrc !== '../img/person-fill.svg' && !isFirebaseStorageURL(imageSrc)) {
        updateselfimage(data, imageSrc,button);
        return;
    }else {
        updateselfdata(data,button);
        return;
    }

    
}

function isFirebaseStorageURL(url) {
    return url.startsWith("https://firebasestorage.googleapis.com");
  }

function updateeditprofile(data){
    const editprofileimg = document.getElementById('editprofileimg');
    editprofileimg.style.backgroundColor = '#cccccc';
    editprofileimg.src = '../img/person-fill.svg';
    if (data.imageurl ) {
      editprofileimg.src = data.imageurl;
      editprofileimg.style.filter = 'invert(0%)';
      editprofileimg.style.backgroundColor = 'none';
    }
    var editnamefield = document.getElementById('editnamefield');
    var editwhatiamfield = document.getElementById('editwhatiamfield');
    var editmembertier1 = document.getElementById('editmembertier1');
    var editmembertier2 = document.getElementById('editmembertier2');
    var editmembertier3 = document.getElementById('editmembertier3');
    editnamefield.value = data.name;
    editwhatiamfield.value = data.whatiam;
    editmembertier1.value = data.membercoin[0];
    editmembertier2.value = data.membercoin[1];
    editmembertier3.value = data.membercoin[2];
  }

function setString(str) {
    let result = [str]; // 自身も配列に含める
    const strWithoutSpaces = str.replace(/\s+/g, ''); // スペースを除去した文字列
    
    // 3文字以上の部分文字列を生成
    for (let i = 3; i <= strWithoutSpaces.length; i++) {
        for (let j = 0; j <= strWithoutSpaces.length - i; j++) {
            const subStr = strWithoutSpaces.substring(j, j + i);
            result.push(subStr);
        }
    }
    
    return result;
}

function isHalfWidthInteger(input) {
    return /^\d+$/.test(input);
  }
  function limitInputValue(input) {
    const numericValue = parseInt(input, 10);
    if (numericValue > 50000) {
        return '50000';
    }
    return input;
  }

  // 入力された文字列を数値に変換して、半角の整数であるかどうかをチェックし、50000を超える場合は修正する関数
  function validateInput(inputValue) {
    const numericValue = parseInt(inputValue, 10);
    if (isNaN(numericValue) || !isHalfWidthInteger(inputValue)) { 
        return false;
    } else if (numericValue > 50000) {
        return false;
    }
    return true;
  }

  function validateInput2(inputValue){
    const numericValue = parseInt(inputValue, 10);
    if (numericValue < 100) {
        return false;
    }
    return true;
  }

function checknumber(input) {
    var maxValue = 50000;
    if (/^\d*$/.test(input.value)) {
        var num = parseInt(input.value, 10);
        input.value = num > maxValue ? maxValue : num;
    } else {
        input.value = input.value.replace(/[^\d]/g, '') || 0;
    }
}

export function initchat(contentId,data,topdata,topdocid){
    var newProfileImage = document.createElement('img');
    newProfileImage.src = '../img/person-fill.svg';
    newProfileImage.classList.add('profile-image2');
    if(data.imageurl != ""){
        newProfileImage.src = data.imageurl;
        newProfileImage.style.filter = 'invert(0%)';
    }
    const chatcontent = document.createElement('div');
    chatcontent.classList.add('chatcontent');
    const chattextarea = document.createElement('textarea');
    chattextarea.classList.add('chattextarea');
    chattextarea.rows = 1;
    chattextarea.placeholder = "チャットを送る";
    chatcontent.appendChild(newProfileImage);
    chatcontent.appendChild(chattextarea);
    const contentView = document.getElementById(contentId);
    contentView.appendChild(chatcontent);
    chattextarea.style.height = 'auto';
    chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
    // chattextarea.scrollHeight = chattextarea.style.height;
    chattextarea.addEventListener('input', function() {
        chattextarea.style.height = 'auto';
        chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
        chatcontent.style.height = 'auto';
        chatcontent.style.height = (chatcontent.scrollHeight) + 'px';
     });


     const chatpost = document.createElement('button');
     chatpost.classList.add('chatpost');
     chatpost.textContent = 'ポスト';
     chatcontent.appendChild(chatpost);

     chatpost.addEventListener('click', function () {
        handleButtonClick3(data,chattextarea,chatpost,topdata,topdocid);
    });
  
}

export function initprofilechat(collectionRef, cellsId, data, release){
    var newProfileImage = document.createElement('img');
    newProfileImage.src = '../img/person-fill.svg';
    newProfileImage.classList.add('profile-image2');
    if(data.imageurl != ""){
        newProfileImage.src = data.imageurl;
        newProfileImage.style.filter = 'invert(0%)';
    }
    let cells = document.getElementById(cellsId);
    const chatcontent = document.createElement('div');
    chatcontent.classList.add('chatcontent');
    const chattextarea = document.createElement('textarea');
    chattextarea.classList.add('chattextarea');
    chattextarea.rows = 1;
    chattextarea.placeholder = "チャットを送る";
    chatcontent.appendChild(newProfileImage);
    chatcontent.appendChild(chattextarea);
    cells.appendChild(chatcontent);
    chattextarea.style.height = 'auto';
    chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
    // chattextarea.scrollHeight = chattextarea.style.height;
    chattextarea.addEventListener('input', function() {
        chattextarea.style.height = 'auto';
        chattextarea.style.height = (chattextarea.scrollHeight) + 'px';
        chatcontent.style.height = 'auto';
        chatcontent.style.height = (chatcontent.scrollHeight) + 'px';
     });


     const chatpost = document.createElement('button');
     chatpost.classList.add('chatpost');
     chatpost.textContent = 'ポスト';
     chatcontent.appendChild(chatpost);

     chatpost.addEventListener('click', function () {
        handleButtonClick4(collectionRef,release,chatpost);
    });
  
}


function checkRadioSelection(radioButtons) {
    var selected = false;

    radioButtons.forEach(function(radioButton) {
        if (radioButton.checked) {
            selected = true;
        }
    });

    return selected;
}

function getRadiovalue(radioButtons) {
    for (const radioButton of radioButtons) {
        if (radioButton.checked) {
            return radioButton.value;
        }
    }
    return undefined; // もしくは適切なデフォルト値
}


function findtype(topdata){
    var type = topdata.type;
    var release = topdata.release;
    var type0 = "";
    if (release === "general") {
        switch (type) {
            case "post":
                type0 = "posts";
                break;
            case "work":
                type0 = "works";
                break;
            case "video":
                type0 = "movie";
                break;
            case "chat":
                type0 = "chat";
                break;
            default:
                break;
        }
    } else {
        switch (type) {
            case "post":
                type0 = "composts";
                break;
            case "work":
                type0 = "comworks";
                break;
            case "video":
                type0 = "commovie";
                break;
            case "chat":
                type0 = "comchat";
                break;
            default:
                break;
        }
    }

    return type0;
}


function setdatatofirebase(data,release,type){
    const userdoc = doc(collection(db, "users"),auth.currentUser.uid);
    let postname;
    if(release === 'general'){
        let userPostCollectionRef;
        switch (type) {
            case 'post':
                postname = 'publicpostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "posts");
                break;
            case 'video':
                postname = 'publicvideopostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "movie");
                break;
            case 'works':
                postname = 'publicworkspostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "works");
                break;
        }
        addDoc(userPostCollectionRef, data)
            .then((docRef) => {
                const docId = docRef.id;
                const userPostCollectionRef2 = doc(collection(db, "home"),docId);
                data['id'] = docId;
                return setDoc(userPostCollectionRef2, data);
            })
            .then(() => {
                alert("投稿が完了しました");
                setDocuments([data],"hometable",true,true,true);
            })
            .catch((error) => {
                alert("エラーが発生しました。");
            });
    }else if(release === 'member'){
        let userPostCollectionRef;
        switch (type) {
            case 'post':
                postname = 'memberpostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "composts");
                break;
            case 'video':
                postname = 'membervideopostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "commovie");
                break;
            case 'works':
                postname = 'memberworkspostnum';
                userPostCollectionRef = collection(db, "users", auth.currentUser.uid, "comworks");
                break;
        }
        addDoc(userPostCollectionRef, data)
            .then((docRef) => {
                alert("投稿が完了しました");
            })
            .catch((error) => {
                console.log(error);
                alert("エラーが発生しました。",error);
            });
        
    }
    getDoc(userdoc)
    .then((docSnapshot) => {
        if (docSnapshot.exists()) {
            const data = docSnapshot.data();
            let num = 0;
            if(data[postname]){
                num = data[postname];
            }
            num += 1;
            updateDoc(userdoc,{[postname]:num});
        }
    });
}

async function setvideotodata(data,videoElement,release,timestamp,type) {
    return new Promise(async (resolve, reject) => {
        try {
            const blob = await fetch(videoElement).then(response => response.blob());
            const file = new File([blob], 'video.mp4', { type: 'video/mp4' });
            const storageRef = ref(storage);
            var videoPath = '';
            if(release === 'general'){
                videoPath = `${auth.currentUser.uid}/${type}/-${timestamp}/0.mp4`; // アップロード先のパス
            }else if(release === 'member'){
                videoPath = `${auth.currentUser.uid}/com${type}/-${timestamp}/0.mp4`; // アップロード先のパス
            }
            const videoRef = ref(storageRef, videoPath); // アップロード先の参照
            uploadBytes(videoRef, file)
                .then((snapshot) => {
                    // アップロードが完了したら、ビデオのURLを取得する
                    getDownloadURL(videoRef)
                        .then((url) => {
                            data['movieurl'] = url;
                            // ビデオのURLを使って必要な処理を行う
                            resolve(data); // データを解決する
                        })
                        .catch((error) => {
                            console.error('ビデオのURLの取得に失敗しました:', error);
                            reject(error);
                        });
                })
                .catch((error) => {
                    console.error('ビデオのアップロードに失敗しました:', error);
                    reject(error);
                });
        } catch (error) {
            console.error('ビデオの処理中にエラーが発生しました:', error);
            reject(error);
        }
    });
}

async function setimagestodata(data, images, release, timestamp, type) {
    try {
        const storage = getStorage(); // Firebase Storageの初期化
        const storageRef = ref(storage);
        const uploadPromises = images.map(async (image, index) => {
            try {
                const resizedImageBlob = await resizeImage(image);
                let imagePath = '';

                if (release === 'general') {
                    imagePath = `${auth.currentUser.uid}/${type}/-${timestamp}/${index}.png`;
                } else if (release === 'member') {
                    imagePath = `${auth.currentUser.uid}/com${type}/-${timestamp}/${index}.png`;
                }
                
                const imageRef = ref(storageRef, imagePath);
                const uploadTask = uploadBytesResumable(imageRef, resizedImageBlob);
                
                const snapshot = await uploadTask;
                const url = await getDownloadURL(imageRef);
                
                if (type === 'thumbnail') {
                    data['thumbnail'] = url;
                } else {
                    data[`imageurl${index}`] = url;
                }
            } catch (error) {
                console.error(`Error processing image at index ${index}:`, error);
                throw error;
            }
        });

        await Promise.all(uploadPromises);
        return data;
    } catch (error) {
        console.error('Error uploading images:', error);
        throw error;
    }
}

async function updateselfimage(data, imgsrc,button){
    try {
        const storageRef = ref(storage);
        const image = imgsrc;
        const resizedImageBlob = await resizeImage(image);

        let imagePath = `images/Optional${auth.currentUser.uid}/profile.png`; 
        data['profileimagepath'] = imagePath;
        const imageRef = ref(storageRef, imagePath);

        const url = await uploadAndRetrieveDownloadURL(imageRef, resizedImageBlob);
        data['imageurl'] = url

        updateselfdata(data,button);

    } catch (error) {
        console.error('Error uploading images:', error);
        throw error;
    }
}

async function uploadAndRetrieveDownloadURL(imageRef, resizedImageBlob) {
    try {
        await uploadBytesResumable(imageRef, resizedImageBlob);
        const url = await getDownloadURL(imageRef);
        return url;
    } catch (error) {
        console.error('Error uploading image or retrieving download URL:', error);
        throw error;
    }
}


function updateselfdata(data,button){
    const userPostCollectionRef = doc(collection(db, "users"), auth.currentUser.uid);
updateDoc(userPostCollectionRef, data)
.then(() => {
    alert("保存されました");
    var overlay = document.getElementById('overlay_profile1-2');
    overlay.classList.add('hidden');
    var overlaycontent = document.getElementById('edit');
    overlaycontent.classList.add('hidden');
    updateeditprofile(data);
    button.disabled = false;
})
.catch((error) => {
    alert("エラーが発生しました。");
    button.disabled = false;
});
}


async function resizeImage(imageSrc) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');

            // 画像をリサイズ
            const maxWidth = 1500; // リサイズ後の最大幅
            const maxHeight = 1500; // リサイズ後の最大高さ
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > maxWidth) {
                    height *= maxWidth / width;
                    width = maxWidth;
                }
            } else {
                if (height > maxHeight) {
                    width *= maxHeight / height;
                    height = maxHeight;
                }
            }

            canvas.width = width;
            canvas.height = height;

            // 画像をCanvasに描画
            ctx.drawImage(img, 0, 0, width, height);

            // CanvasからBlobを取得
            canvas.toBlob((blob) => {
                resolve(blob);
            }, 'image/jpeg', 1); 
        };

        img.onerror = function(error) {
            reject(error);
        };

        img.src = imageSrc;
    });
}



export function initposts() {
    inittextareafunc()
    initposttop();
    createFileInput();
}
window.handleButtonClick = handleButtonClick;
window.handleButtonClick2 = handleButtonClick2;
window.handleButtonClick4 = handleButtonClick4;
window.handleButtonClick5 = handleButtonClick5;