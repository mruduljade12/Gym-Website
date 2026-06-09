const cancel_user_login = document.getElementById("cancel_user_login");
const cancel_admin_login = document.getElementById("cancel_admin_login");
const user_pannel = document.getElementById("user_popup");
const admin_pannel = document.getElementById("admin_popup");
const go_to_admin = document.getElementById("go_to_admin");
const go_to_user_login = document.getElementById("go_to_user_login");
const login_btn = document.getElementById("login");
const register_btn = document.getElementById("register_btn");
const register_page = document.getElementById("register_page");
const register_user_btn = document.getElementById("register_user");
const cancel_registeration = document.getElementById("cancle_registeration");

cancel_user_login.addEventListener("click",()=>{
    user_pannel.style.display = "none";
});

cancel_admin_login.addEventListener("click",()=>{
    admin_pannel.style.display = "none";
});

go_to_admin.addEventListener("click",()=>{
    user_pannel.style.display = "none";
    admin_pannel.style.display = "flex";
});

go_to_user_login.addEventListener("click",()=>{
    user_pannel.style.display = "flex";
    admin_pannel.style.display = "none";
});

login_btn.addEventListener("click",()=>{
    user_pannel.style.display = "flex";
    admin_pannel.style.display = "none";
});

register_btn.addEventListener("click",()=>{
    register_page.style.display = "flex";
});

cancel_registeration.addEventListener("click",()=>{
    register_page.style.display = "none";
});