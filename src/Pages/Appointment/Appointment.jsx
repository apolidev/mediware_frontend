import React from "react";
import AppContainer from "../../components/AppContainer";
import { typography } from "../../styles/typografy";

export const Appointmet = () =>{

    return(
        <React.Fragment>
            <AppContainer>
            <div className="container-fluid">
                <div >
                    <h1 className="display-4" style={typography.h1}>Citas
                    </h1>
                </div>
            </div>
            </AppContainer>
        </React.Fragment>
    )
}

export default Appointmet;