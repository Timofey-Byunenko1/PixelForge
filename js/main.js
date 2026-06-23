
function checkEmail(){
    let email = document.querySelector('#email-fill').value;

    if(!email.includes('@')) alert('there is no @')
    else if(!email.includes('.')) alert('there is no .')  
    else alert(`your email = ${email}`)  
}