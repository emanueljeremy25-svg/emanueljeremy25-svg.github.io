let btnreset = document.getElementById('btnreset')

btnreset.addEventListener('click', () =>{
 let txtemail = document.getElementById("txtemail").value
 auth.sendPasswordResetEmail(txtemail)
 .then(() => {
    alert("A reset link has been send to your registered email")
    txtemail.value = ""
 })
 .catch((error) => {
            alert(error.messages)
            console.log(error)
            txtemail.value = ""
    }) 
})