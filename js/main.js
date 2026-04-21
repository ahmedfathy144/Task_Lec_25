function vaildateDate(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;
    var result = document.getElementById("result");

    result.setAttribute("class","alert alert-danger text-center");

    if(user=="" && email=="" && password=="" && confirm==""){
        result.innerHTML = "Enter Data";
        return false;
    }else if (user.length <5 || user.length > 15){
        result.innerHTML = "Enter 5-15 Charater in Name";
        return false;
    }else if (email.indexOf("@",1) == -1 || email.indexOf(".com") == -1){
        result.innerHTML = "Enter Valid Email";
        return false;
    }else if (password.length <8){
        result.innerHTML = "Weak Password";
        return false;
    }else if (confirm != password){
        result.innerHTML = " Matched Password";
        return false;
    }
}