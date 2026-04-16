import React, {useState} from "react";
import AppContainer from "../../../components/AppContainer";
import { typography } from "../../../styles/typografy";
import PanelClient from "./PanelClient";
import { ListClient } from "./ListClient";


const StatusPage = {
  CREATE: "CREATE",
  UPDATE: "UPDATE",
  LIST: "LIST",
  REMOVE: "REMOVE"
};

export const ClientPage = () => {

  const [statusPage, setStatusPage] = useState(StatusPage.CREATE);
  
  return (
    <React.Fragment>

        {/* Page title */}
        <header style={{ marginBottom: "1rem", padding: "0 0.5rem" }}>
          <h1 style={typography.h1}>Clientes</h1>
        </header>
        <div className="btn-group" role="group" aria-label="Basic radio toggle button group">
          <input type="radio" className="btn-check" name="btnradio" id="btnradio1" 
          onClick={() => setStatusPage(StatusPage.CREATE)}/>
          <label className="btn btn-outline-primary" htmlFor="btnradio1">Panel</label>

          <input type="radio" className="btn-check" name="btnradio" id="btnradio2" onClick={()=> setStatusPage(StatusPage.LIST)} />
          <label className="btn btn-outline-primary" htmlFor="btnradio2">Listado</label>

        </div>        
      

        {(statusPage === StatusPage.LIST || statusPage === StatusPage.REMOVE) && <ListClient /> }
        {(statusPage === StatusPage.UPDATE ||statusPage === StatusPage.CREATE) && <PanelClient isEditing={statusPage === StatusPage.UPDATE} initialData={null} /> }

        
      
    </React.Fragment>
  );
};

export default ClientPage;