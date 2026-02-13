// =======================
// Placement Chatbot PRO
// =======================

// Elements
const inputBox = document.getElementById("inputBox");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn");
const saveBtn = document.getElementById("saveBtn");
const fileUpload = document.getElementById("fileUpload");
const suggestions = document.getElementById("suggestions");

// ⭐ Background color (auto theme)
document.body.style.background = "linear-gradient(135deg,#dfe9f3,#ffffff)";

// ⭐ Interviews
const interviews = [
    { company:"Infosys", date:"2026-02-25"},
    { company:"TCS", date:"2026-03-02"},
    { company:"Wipro", date:"2026-03-10"},
    { company:"Accenture", date:"2026-03-15"},
    { company:"Capgemini", date:"2026-03-20"},
    { company:"Cognizant", date:"2026-03-25"},
    { company:"HCL", date:"2026-03-28"},
    { company:"IBM", date:"2026-04-02"}
];

const placementTips = [
    "Research company before interview",
    "Practice coding daily",
    "Keep resume 1 page",
    "Prepare HR answers",
    "Do mock interviews"
];

const motivationQuotes = [
    "Success needs consistency 🚀",
    "CGPA doesn't define you 💪",
    "Mistakes are lessons 📘",
    "Dream big ⭐"
];

// =======================
// ⭐ Typing Indicator
// =======================
function showTyping(){
    const typing = document.createElement("p");
    typing.id = "typing";
    typing.innerHTML = "<i>Bot typing...</i>";
    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function removeTyping(){
    const typing = document.getElementById("typing");
    if(typing) typing.remove();
}

// =======================
// ⭐ Main Chat Logic
// =======================
function sendMessage(){
    const text = inputBox.value.trim();
    if(text==="") return;

    chatBox.innerHTML += `<p><b>You:</b> ${text} 🤔</p>`;
    inputBox.value="";

    showTyping();

    setTimeout(()=>{
        removeTyping();
        const lowerText = text.toLowerCase();

        if(lowerText.includes("cutoff")){
            chatBox.innerHTML += "<p><b>Bot:</b> Minimum 60%</p>";
        }

        else if(lowerText.includes("resume")){
            chatBox.innerHTML += "<p><b>Bot:</b> Here are some strong resume tips from experience:</p>";
            chatBox.innerHTML += "<ul>";
            chatBox.innerHTML += "<li>✅ Keep it 1 page only, short and simple</li>";
            chatBox.innerHTML += "<li>✅ Strong header: Name, Contact, LinkedIn/GitHub</li>";
            chatBox.innerHTML += "<li>✅ Add a brief Summary / Objective (1-2 lines)</li>";
            chatBox.innerHTML += "<li>✅ Skills section: Technical, Tools, Soft Skills</li>";
            chatBox.innerHTML += "<li>✅ Projects: 2-4 relevant, with what, how, result</li>";
            chatBox.innerHTML += "<li>✅ Achievements / Certifications (relevant ones only)</li>";
            chatBox.innerHTML += "<li>✅ Education: Degree, College, Year, CGPA/Percentage</li>";
            chatBox.innerHTML += "<li>✅ Formatting: Clean, left-aligned, readable fonts</li>";
            chatBox.innerHTML += "<li>✅ Proofread: No spelling or grammar mistakes</li>";
            chatBox.innerHTML += "</ul>";
            // ✅ Add link with examples
            chatBox.innerHTML += `<p><b>Bot:</b> You can check multiple freshers resume examples here: <a href="https://www.indeed.com/career-advice/resume-samples" target="_blank">Freshers Resume Examples</a></p>`;
        }

        else if(lowerText.includes("salary")){
            chatBox.innerHTML += "<p><b>Bot:</b> 4-8 LPA for freshers 💰</p>";
        }

        else if(lowerText.includes("companies")){
            chatBox.innerHTML += "<p><b>Bot:</b> Infosys<br>TCS<br>Wipro<br>Accenture<br>Copgemini<br>Cognizant<br>HCL<br>IBM</p>";
        }

        else if(lowerText.includes("interview")){
            chatBox.innerHTML += "<p><b>Bot:</b> Upcoming interviews:</p>";
            chatBox.innerHTML += "<ul>";
            interviews.forEach(i=>{
                chatBox.innerHTML += `<li>${i.company} - ${i.date}</li>`;
            });
            chatBox.innerHTML += "</ul>";
        }

        else if(lowerText.includes("advice")){
            const tip = placementTips[Math.floor(Math.random()*placementTips.length)];
            chatBox.innerHTML += `<p><b>Bot:</b> ${tip}</p>`;
        }

        else if(lowerText.includes("motivate")){
            const quote = motivationQuotes[Math.floor(Math.random()*motivationQuotes.length)];
            chatBox.innerHTML += `<p><b>Bot:</b> ${quote}</p>`;
        }

        else{
            chatBox.innerHTML += "<p><b>Bot:</b> Ask placement question</p>";
        }

        chatBox.scrollTop = chatBox.scrollHeight;

    },1500); // ⭐ typing delay
}

// =======================
// ⭐ Voice Input
// =======================
voiceBtn?.addEventListener("click",()=>{
    const recognition = new webkitSpeechRecognition();
    recognition.start();

    recognition.onresult = (e)=>{
        inputBox.value = e.results[0][0].transcript;
    };
});

// =======================
// ⭐ Save Chat
// =======================
saveBtn?.addEventListener("click",()=>{
    localStorage.setItem("chatHistory",chatBox.innerHTML);
    alert("Chat saved");
});

// ⭐ Load saved chat
window.onload = ()=>{
    const saved = localStorage.getItem("chatHistory");
    if(saved) chatBox.innerHTML = saved;
};

// =======================
// ⭐ File Upload Resume
// =======================
fileUpload?.addEventListener("change",(e)=>{
    const file = e.target.files[0];
    if(file){
        chatBox.innerHTML += `<p><b>You uploaded:</b> ${file.name} 📄</p>`;
    }
});

// =======================
// ⭐ Auto Suggestions
// =======================
const suggestionList = ["Cutoff","Resume","Salary","Companies","Interview","Advice","Motivate"];
suggestionList.forEach(s=>{
    const btn = document.createElement("button");
    btn.innerText = s;
    btn.onclick = ()=>{
        inputBox.value = s;
        sendMessage();
    };
    suggestions?.appendChild(btn);
});

// =======================
// ⭐ Events
// =======================
sendBtn.addEventListener("click",sendMessage);
inputBox.addEventListener("keypress",(e)=>{
    if(e.key==="Enter") sendMessage();
});