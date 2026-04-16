import React, { useState, useEffect } from "react"
import AppContainer from "../../../components/AppContainer";
import { typography } from "../../../styles/typografy";
import { globalStyles } from "../../../styles/globalStyles";
import  Paginator  from "../../../components/paginator";
import { ClientDTO } from "../../../dto/userDTO";

export const ListClient = () => {

    const [result, setResult] = useState([{
            // PersonDTO
            idpersondto:       4,
            namedbdto:         "James",
            lastnamedbdto:     "Turner",
            maildbdto:         "j.turner@datalab.ai",
            phonedto:          "+44 20 71234567",
            addressdto:        "Canary Wharf 15",
            countrydto:        "United Kingdom",
            statedto:          "England",
            creationpersondto: "2021-10-05",
            iddocumentdto:     "UK-19283746",
            idclientpersondto: 104,
            typedocumentdto:   "Passport",
            // UserDTO
            iduserdto:         204,
            idpersonuserdto:   4,
            passworddto:       "hashed_password_4",
            usernamedto:       "james.turner",
            creation:          "2021-10-05",
            idclientuserdto:   304,
            roledto:           "analyst",
            // ClientDTO
            idclientdto:       304,
            creationdto:       "2021-10-05",
            payamountdto:      199.99,
            paydatedto:        "2024-10-05",
            statusdbdto:       "inactive",
        }, {
            // PersonDTO
            idpersondto:       4,
            namedbdto:         "James",
            lastnamedbdto:     "Turner",
            maildbdto:         "j.turner@datalab.ai",
            phonedto:          "+44 20 71234567",
            addressdto:        "Canary Wharf 15",
            countrydto:        "United Kingdom",
            statedto:          "England",
            creationpersondto: "2021-10-05",
            iddocumentdto:     "UK-19283746",
            idclientpersondto: 104,
            typedocumentdto:   "Passport",
            // UserDTO
            iduserdto:         205,
            idpersonuserdto:   4,
            passworddto:       "hashed_password_4",
            usernamedto:       "james.turner",
            creation:          "2021-10-05",
            idclientuserdto:   304,
            roledto:           "analyst",
            // ClientDTO
            idclientdto:       304,
            creationdto:       "2021-10-05",
            payamountdto:      199.99,
            paydatedto:        "2024-10-05",
            statusdbdto:       "inactive",
        }]);

    


  console.log(result);
    return (
        <React.Fragment>
            <AppContainer>
                <section style={{
          border: "1px solid #dee2e6",
          borderRadius: "0.5rem"
        }}>

          {/* Section header — wraps on small screens */}
          <header style={{
            display: "flex",
            flexWrap: "wrap",          // ← key for responsiveness
            gap: "12px",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 1.25rem"
          }}>
            <h2 style={globalStyles.sectionTitle}>Lista de Clientes</h2>
          </header>

          {/* Filter section */}
          <div style={{ margin: "1rem", border: "1px solid #dee2e6", borderRadius: "0.375rem", padding: "1rem" }}>
            <div style={{ 
                display: "flex",
                flexWrap: "wrap",          // ← allows wrapping on small screens
                gap: "12px",
                alignItems: "center",
                justifyContent: "space-between",
                borderBottom: "1px solid #dee2e6", 
                paddingBottom: "0.5rem", 
                marginBottom: "0.75rem", 
                fontSize: "13px", 
                color: "#6c757d" }}>
              <h3 style={globalStyles.sectionTitle} >Filtro de búsqueda</h3>
              <button className="btn btn-outline-secondary ">
                <i className="bi bi-arrow-clockwise"></i>
                    Limpiar
              </button>
            </div>
            <div className="d-flex flex-wrap gap-3">
              <input className="form-control" style={{ backgroundColor: "none", flex: "1 1 160px" }} placeholder="Buscar..." />
            
              <select className="form-select" style={{ flex: "1 1 120px" }} defaultValue={"Criterio de búsqueda"}>
                <option value="name">Nombre</option>
                <option value="email">Correo electrónico</option>
                <option value="phone">Teléfono</option>
              </select>
            </div>
          </div>
        </section>

        <div>
          {result === null || result === undefined ? (
            <div style={{ textAlign: "center", padding: "2rem", color: "#6c757d" }}>
              <i className="bi bi-people" style={{ fontSize: "3rem", marginBottom: "1rem" }}></i>
              <p>No se encontraron clientes.</p>
            </div>
          ) : (
            <Paginator objects={result} />
          )}
        </div>
        
            </AppContainer>
        </React.Fragment>
    );
};

export default ListClient;