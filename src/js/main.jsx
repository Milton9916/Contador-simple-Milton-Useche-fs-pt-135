import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import {Counter} from './components/Counter';
import { render } from 'react-dom';
import { CounterRegresivo } from './components/CounterRegresivo';



const root = ReactDOM.createRoot(document.getElementById('root'))

let counter = 0;



//Reiniciar conteo
const reiniciar =()=>{
  clearInterval(intervalo);
  counter= 0;
  // Al reiniciar salga 0
  renderApp()

  intervalo = setInterval(() =>{
    counter++

    renderApp()
  },1000);
};


//Continuar conteo
const continuar =()=>{
  clearInterval(intervalo)
  intervalo = setInterval(()=>{
    counter++

    renderApp()
  },1000);
}


//Se pasa los props
const renderProps=()=>{
  const numero = counter.toString().padStart(6,"0");
  return {
    
    c1 : numero[0],
    c2 : numero[1],
    c3 : numero[2],
    c4 : numero[3],
    c5 : numero[4],
    c6 : numero[5],

    counter: counter,
    parar: () => clearInterval(intervalo),
    reiniciar : reiniciar,
    continuar : continuar,
  } 
}



//Inicia el conteo
let intervalo = setInterval(() =>{
  counter++
  renderApp()
},1000);


//Counter regresivo ------------------------------------------------------------------

let counter1 = 0;
let valorInput1 = ``;

const escuharInput1 =(e)=>{
  valorInput1 = e.target.value;
}

const aplicarValor1=()=>{
  clearInterval(intervalo1);
  counter1 = parseInt(valorInput1)
  intervalo1 = setInterval(() =>{
    if(counter1 <= 0){
    clearInterval(intervalo1)
    return;
    }
  counter1--
  renderApp()
},1000);
};


console.log(valorInput1)

//Reiniciar conteo
const reiniciar1 =()=>{
  clearInterval(intervalo1);
  counter1= 0;
  // Al reiniciar salga 0
  renderApp()

  intervalo1 = setInterval(() =>{
    if(counter1 <= 0){
    clearInterval(intervalo1)
    return;
    }
    counter1--
    renderApp()
  },1000);
};


//Continuar conteo
const continuar1 =()=>{
  clearInterval(intervalo1)
  intervalo1 = setInterval(()=>{
    if(counter1 <= 0){
    clearInterval(intervalo1)
    return;
    }
    counter1--
    renderApp()
  },1000);
}


//Se pasa los props
const renderProps1=()=>{
  const numero1 = counter1.toString().padStart(6,"0");
  return {
    
    d1 : numero1[0],
    d2 : numero1[1],
    d3 : numero1[2],
    d4 : numero1[3],
    d5 : numero1[4],
    d6 : numero1[5],

    counter1: counter1,
    parar1: () => clearInterval(intervalo1),
    reiniciar1 : reiniciar1,
    continuar1 : continuar1,
    escuharInput1: escuharInput1,
    aplicarValor1 : aplicarValor1
  } 
}



//Inicia el conteo
let intervalo1 = setInterval(() =>{
  if(counter1 <= 0){
  clearInterval(intervalo1)
  return;
  }
  counter1--
  renderApp()
},1000);


//Renderizar todo los modulos
const renderApp = () => {
  root.render(
    <>
      <Counter {...renderProps()} />
      <CounterRegresivo {...renderProps1()} />
    </>
  );
};