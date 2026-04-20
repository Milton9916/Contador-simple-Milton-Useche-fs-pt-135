import React from "react";
import PropTypes from "prop-types";

export const Card =(props)=>{
    return (
        <>
            <div className="col-12 col-sm-6 col-md-1 col-lg-1 mt-4">
                <div className="card" style={{height: "8rem"}}>
                    <div className="card-body bg-dark text-light d-flex justify-content-center align-items-center">
                        {typeof props.valor === "string" && props.valor.includes(".png") ? (
                            <img src={props.valor} style={{ maxWidth: "70%", maxHeight: "70%" }} />
                        ) : (
                            <p className="card-text" style={{ fontSize: "4rem" }}>{props.valor}</p>
                        )}
                    </div>
                </div>
            </div>
            
            
        </>
    )
};
