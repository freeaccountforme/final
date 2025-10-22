function find_edit(){
    const who_node  = document.getElementById('who')
    console.log(who_node.innerText)
    who_node.innerHTML="RFCIS Rostov Region"
    const surname_node  = document.getElementById('surname')
    console.log(surname_node.innerText)
    surname_node.innerHTML="Gerashchenko"
    const name_node  = document.getElementById('name')
    console.log(name_node.innerText)
    name_node.innerHTML="Yegor"
    const fathername_node  = document.getElementById('fathername')
    console.log(fathername_node.innerText)
    fathername_node.innerHTML="Dmitriyevich"
    const sex_node  = document.getElementById('sex')
    console.log(sex_node.innerText)
    sex_node.innerHTML="M"
     const place_node  = document.getElementById('place')
    console.log(place_node.innerText)
    place_node.innerHTML="Millerovo"
}

const node_for_click = document.getElementById("click")
node_for_click.addEventListener("click",find_edit)
