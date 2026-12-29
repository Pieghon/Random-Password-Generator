var all_chars = 'QWERTYUIOPASDFGHJKLZXCVBNMqwertyuiopasdfghjklzxcvmbn!"£$%^&*()_+{}:~>?1234567890'

function random_password() {
    var number1 = Number(document.getElementById("numbers").value);
    var result = "";
    for (var i = 0; i < number1; i++){
        result += all_chars[Math.floor(Math.random() * all_chars.length)];
    } 
    document.write("Random Password: " + result);
}