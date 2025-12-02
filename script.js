let ytClicked = false, instaClicked = false;

function checkStep(platform){
    if(platform === 'yt'){
        ytClicked = true;
        document.getElementById('check-yt').style.opacity = 1;
    }
    if(platform === 'insta'){
        instaClicked = true;
        document.getElementById('check-insta').style.opacity = 1;
    }
    validateUnlock();
}

function validateUnlock(){
    const btn = document.getElementById('xml-btn');
    const text = document.getElementById('xml-text');
    if(ytClicked && instaClicked){
        btn.classList.add('unlocked');
        text.innerHTML = '<i class="fa-solid fa-download"></i> GET XML';
    }
}

function accessXml(){
    if(!(ytClicked && instaClicked)){
        const btn = document.getElementById('xml-btn');
        btn.style.animation = 'shake 0.4s';
        setTimeout(()=> btn.style.animation = '', 400);
        return;
    }

    const selected = document.getElementById('xml-select').value;
    if(selected === ""){
        alert("Please select an XML file.");
        return;
    }

    window.location.href = selected;
}
