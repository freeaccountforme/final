function verify() {
    console.log("a, b, c")
    let a = parseFloat(elementA.value);
    let b = parseFloat(elementB.value);
    let c = parseFloat(elementC.value);
    console.log(a, b, c)

    let low, high
    if (a < b) { low = a;    high = b;  }
    else { low = b; high = a; }

    if (c >= low && c <= high) {
        result = "С принадлежит заданному промежутку"
        check = true;
    } 
    else {
        result = "С не принадлежит заданному промежутку"
        check = false;
    }
    document.getElementById("result").value = result;
}

function send() {
    if (check) {
        document.getElementById("UserEnter").submit();
    } else {
        alert("Ошибка. Попробуйте снова")
    }
}



let result;
let check;

const elementA = document.getElementById("a");
const elementB = document.getElementById("b");
const elementC = document.getElementById("c");

const elementVerify = document.getElementById("verify");
elementVerify.addEventListener('click', verify);

const elementSend = document.getElementById("send");
elementSend.addEventListener('click', send)
