import React from "react";
import AppContainer from "../../components/AppContainer";
import { typography } from "../../styles/typografy";

export const Reports = () => {
    return (
        <React.Fragment>
            <AppContainer>
            <div className="container-fluid">
                <div >
                    <h1 style={typography.h1}>Reportes</h1>
                </div>
            </div>
            </AppContainer>
        </React.Fragment>
    );
}

export default Reports;