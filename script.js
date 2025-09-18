const passwordBox = document.getElementById("password");
const len = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbols = "@#$%^&*()_+~|}{[]<>/-=";
const allChars = upperCase + lowerCase + number + symbols ;

function createPassword(){
    let password = "";
        password += upperCase[Math.floor(Math.random() * upperCase.length)];
        password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
        password += number[Math.floor(Math.random() * number.length)];
        password += symbols[Math.floor(Math.random() * symbols.length)];
    // console.log(password.length);
    while(len > password.length){
        password += allChars[Math.floor(Math.random() * allChars.length)];
        console.log(password.length + " ye wali");
    }
    passwordBox.value = password;
}

// function copyPassword(){
//     passwordBox.select();
//     document.execCommand("copy");
// }

function copyPassword() {
    navigator.clipboard.writeText(passwordBox.value)
        .then(() => {
            console.log("Password copied to clipboard!");
            // Alert ya toast message bhi dikha sakte ho
            alert("Password copied!");
        })
        .catch(err => {
            console.error("Failed to copy: ", err);
        });
}
