import React from "react";
import reloj from "../../img/clock-regular.png"
import { Card } from "./Card";
import PropTypes from "prop-types";

export const CounterRegresivo =(props)=>{
    return (
        <>
            <div className="text-center bg-oscuro">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="mt-3">
                                    <input type="text" value={props.valorInput1} onChange={props.escuharInput1} placeholder="Ingrese un valor" />
                                </div>
                                <div>
                                    <button type="button" onClick={props.aplicarValor1} className="btn btn-success mt-2" >Aplicar</button>
                                </div>
            
                            </div>
            
                        </div>
                        <div className="container-fluid " >
                            <div className="row justify-content-center">
                                    <Card valor={reloj} />
                                    <Card valor={props.d1} />
                                    <Card valor={props.d2} />
                                    <Card valor={props.d3} />
                                    <Card valor={props.d4} />
                                    <Card valor={props.d5} />
                                    <Card valor={props.d6} />
                            </div>
                        </div>
                        <div className="container">
                            <div className="row justify-content-center m-3">
                                <div className="div col-12 col-md-1 col-lg-1 mb-3  ">
                                    <button type="button" className="btn btn-danger" onClick={props.parar1}>Parar</button>
                                </div>
            
                                <div className="div col-12 col-md-1 col-lg-1 mb-3">
                                    <button type="button" className=" btn btn-secondary" onClick={props.reiniciar1}>Reiniciar</button>
                                </div>
            
                                <div className="div col-12 col-md-1 col-lg-1 mb-3">
                                    <button type="button" className=" btn btn-primary" onClick={props.continuar1}>Continuar</button>
                                </div>
                            </div>
            
                        </div>
                        
                        
                        
                    </div>
        </>
    )
};

CounterRegresivo.propTypes ={
  valorInput1: PropTypes.string,
  escuharInput1: PropTypes.func,
  aplicarValor1: PropTypes.func,

  d1: PropTypes.string,
  d2: PropTypes.string,
  d3: PropTypes.string,
  d4: PropTypes.string,
  d5: PropTypes.string,
  d6: PropTypes.string,

  parar1: PropTypes.func,
  reiniciar1: PropTypes.func,
  continuar1: PropTypes.func
};