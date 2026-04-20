import React from "react";
import { Card } from "./Card";
import rigo from "../../img/rigo-baby.jpg";
import reloj from "../../img/clock-regular.png"
import PropTypes from "prop-types";

//create your first component
export const Counter = (props) => {
	return (
		<div>
			<div className="text-center bg-oscuro">
				<div className="container-fluid " >
					<div className="row justify-content-center">
							<Card valor={reloj} />
							<Card valor={props.c1} />
							<Card valor={props.c2} />
							<Card valor={props.c3} />
							<Card valor={props.c4} />
							<Card valor={props.c5} />
							<Card valor={props.c6} />
					</div>
				</div>
				<div className="container">
					<div className="row justify-content-center m-3">
						<div className="div col-12 col-md-1 col-lg-1 mb-3  ">
							<button type="button" className="btn btn-danger" onClick={props.parar}>Parar</button>
						</div>

						<div className="div col-12 col-md-1 col-lg-1 mb-3">
							<button type="button" className=" btn btn-secondary" onClick={props.reiniciar}>Reiniciar</button>
						</div>

						<div className="div col-12 col-md-1 col-lg-1 mb-3">
							<button type="button" className=" btn btn-primary" onClick={props.continuar}>Continuar</button>
						</div>
					</div>

				</div>
				
			</div>
		</div>
		
	);
};

Counter.PropTypes ={
	  c1: PropTypes.string,
	  c2: PropTypes.string,
	  c3: PropTypes.string,
	  c4: PropTypes.string,
	  c5: PropTypes.string,
	  c6: PropTypes.string,
	
	  parar: PropTypes.func,
	  reiniciar: PropTypes.func,
	  continuar: PropTypes.func
};