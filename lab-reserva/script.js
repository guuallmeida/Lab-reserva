
function reservar () {
    let professor = document.getElementById("professor").value

    let data = document.getElementById("data").value

    let horario = document.getElementById("horario").value

    let texto = professor + "-" + data + "-" + horario

    let li = document.createElement("li")

    li.innerText = texto

    document.getElementById("lista").appendChild(li)

    let reservas = []   

    function reservar ()  {

    let professor = document.getElementById("professor").value
    let data = document.getElementById("data").value
    let horario = document.getElementById("horario").value

    let NovaReserva = data + "-" + "horario"

    for (let r of reservas) {
        if (f==NovaReserva) {
            alert ("Horário já reservado")
            return

        }

    }

    reservas.push (NovaReserva)
    localStorage.setitem(reservas, JSON.stringfy(reservas))
    mostrarReservas ()
    


    }

    function mostrarReservas () {

        let li = document.createelement ("li")
        li.innertext = r
        lista.appendChild (li)

    }


}

mostrarReservas ()
