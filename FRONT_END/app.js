'use strict'

async function getShows(){
    const url = 'http://localhost:3000/shows'
    const response = await fetch(url)
    const shows = await response.json()
    console.log(shows)
}

async function createShows(newShow){
     const url = 'http://localhost:3000/shows'
     const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newShow)
     }
     const response = await fetch(url, options)

     if (response.ok){
        console.log("Show Ciado com Sucesso")
     }else{
        console.log("Falha na criação do Show")
     }
}

const show123 = {
    "title": "Gustavo Mioto",
    "location": "São Paulo",
    "date": "2025-12-15",
    "ticketsSold": 4000
}

async function updateShow(showId, updatedShow){
    const url = `http://localhost:3000/shows/${showId}`
    const option = {
        method: 'PUT',
        header: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedShow)
    }

    const response = await fetch(url, option)

    if (response.ok){
        console.log("Show atualizado com Sucesso")
     }else{
        console.log("Falha na atualização do Show")
     }

}
const update123 = {
    "title": "Gustavo Miojo",
    "location": "São Gonçalo",
    "date": "2026-12-15",
    "ticketsSold": 4000
}

async function deleteShow(showId){
    const url = `http://localhost:3000/shows/${showId}`
    const option = {
        method: 'DELETE',

    }

    const response = await fetch(url, option)

    if (response.ok){
        console.log("Show excluido com Sucesso")
     }else{
        console.log("Falha na exclusão do Show")
     }

}

