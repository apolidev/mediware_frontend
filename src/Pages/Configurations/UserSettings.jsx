import React from 'react';
import AppContainer from "../../components/AppContainer";
import { typography } from "../../styles/typografy";
import {CardOptions} from "../../components/card_options";
import { icons } from "../../utils/resources";
import cliente from "../../img/cliente.png";
import asistente from "../../img/asistente.png";
import { useNavigate } from 'react-router-dom';

export const UserSettings = () =>{

    const navigate = useNavigate();


    return(
        <React.Fragment>
            <AppContainer>
            <header className='container mb-4'>
                <h1 style={typography.h1}>Configuraciones de Usuario</h1>
            </header>

            <section 
            style={{
                display:'flex',
                flexWrap:'wrap',
                gap:'20px',
                alignContent: 'center',
                justifyContent: 'center',
                border: "1px solid #dee2e6",
                borderRadius: "0.5rem",
                padding: "2rem"
            }}>
                <CardOptions title="Clientes"  icon={cliente} width={"100px"} height={"100px"}
                 url="/client" />
                <CardOptions title="Asistentes" icon={asistente} width={"100px"} height={"100px"} 
                 url="/assistants" />
            </section>
            </AppContainer>
        </React.Fragment>
    )
}

export default UserSettings;