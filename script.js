let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");


// Showing input slider value 
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener('input', ()=>{
    sliderValue.textContent = inputSlider.value;
});

genBtn.addEventListener('click',()=>{
     passBox.value=generatePassword();
})

let lowerchar="abcdefghijklmnopqrstuvwxyz";
let number="0123456789";
let symbol="!@#$%^&*()_+~`|}{[]:;?<>,./-=";
let upperchar="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function generatePassword(){
    let genPassword="";
    let allchars="";

    allchars+=lowercase.checked ? lowerchar :"";
    allchars+=uppercase.checked ? upperchar :"";
    allchars+=numbers.checked ? number :"";
    allchars+=symbols.checked ? symbol :"";

    let i=1;
    while(i<=inputSlider.value){
        genPassword+=allchars.charAt(Math.floor(Math.random()*(allchars.length)));
        i++;
    }
    return genPassword;
}
copyIcon.addEventListener('click', ()=>{
  if(passBox.value !=="" || passBox.value.length >= 1){
    navigator.clipboard.writeText(passBox.value);
    copyIcon.textContent="check";
    copyIcon.title="Password Copied";
    setTimeout(()=>{
        copyIcon.textContent="content_copy";
        copyIcon.title="";
    }, 2000)
  }
   
});