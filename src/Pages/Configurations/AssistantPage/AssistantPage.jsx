import React from "react";
import AppContainer from "../../../components/AppContainer";
import { typography } from "../../../styles/typografy";

export const AssistantPage = () => {

    return(
        <React.Fragment>
            <AppContainer>
            <div className="container-fluid">
                <div >
                    <h1 style={typography.h1}>Asistentes</h1>
                </div>
            </div>
            </AppContainer>
        </React.Fragment>
    );
}

export default AssistantPage;