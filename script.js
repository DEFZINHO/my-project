const button =document.getElementById("loginBtn");
const messageBar=document.getElementById("message");
button. addEventListener("click",(event)=>{
    event.preventDefault();
    let name =document.querySelector("#name").value;
    let email =document.querySelector("#email").value;
if (email ==="" || name==="") {
    messageBar.textContent="Please enter your name and email.";
    messageBar.style.color="red"
    return;
} 
 messageBar.textContent=`Welcome back, ${name}, to our website!`;
 messageBar.style.color="green";
 sessionStorage.setItem("isLoggedIn","true");
 sessionStorage.setItem("userName",name);
 sessionStorage.setItem("userEmail",email);
 window.location.href="Products.html";
})
