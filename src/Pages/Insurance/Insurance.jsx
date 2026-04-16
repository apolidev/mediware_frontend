import React from "react";
import { typography } from "../../styles/typografy";
import AppContainer from "../../components/AppContainer";

export const Insurance = () =>{

    return(
        <React.Fragment>
            <AppContainer>
            <div className="container-fluid">
                <div >
                    <h1 style={typography.h1}>Insurance</h1>
                </div>
            </div>
            </AppContainer>
        </React.Fragment>
    )
}

export default Insurance;