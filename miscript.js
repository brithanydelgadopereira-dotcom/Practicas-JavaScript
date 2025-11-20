//funcion sumar deber
function sumar(){
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let n3 = Number(document.getElementById("n3").value);

    document.getElementById("total").value = n1 + n2 + n3;
}

function obtener_texto1(){
    var a= document.getElementById("sumar").value;
    alert(a);
}

function obtener_texto2(){
    var b= document.getElementById("h2").textContent;
    alert(b);
}


function agregar(){
    document.getElementById("div1").innerHTML=" Hola <input type='Text'> ";
}
function aumentar(){
    document.getElementById("div1").append("<br> asdf ");
}
function eliminar(){
    document.getElementById("div1").remove();
}
function vaciar(){
    document.getElementById("div1").innerHTML="";
}
function aumentar_con_html(){
    document.getElementById("div1").innerHTML +=" Hola <input type='Text'> ";
}



document.getElementById("cambiar_fondo").addEventListener("click", function(){
    document.getElementById("midiv").style.backgroundColor = "green";
});

document.getElementById("cambiar_color").addEventListener("click", function(){
    document.getElementById("midiv").style.color = "white";
});

document.getElementById("borde").addEventListener("click", function(){
    document.getElementById("midiv").style.border = "3px solid black";
});

document.getElementById("negrita").addEventListener("click", function(){
    document.getElementById("midiv").style.fontWeight = "bold";
});

document.getElementById("clase").addEventListener("click", function(){
    document.getElementById("midiv").classList.add("miestilo");
});

//el boton con id "x" agregara el estilo "z" al elemento "y"
document.getElementById("quitar_clase").addEventListener("click", function(){
    document.getElementById("midiv").classList.remove("miestilo");
});


