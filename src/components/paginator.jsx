import React, { useEffect, useState } from "react";
import PaginatorCard from "./paginatorCard";
import { globalStyles } from "../styles/globalStyles";
import AppContainer from "./AppContainer";

export default function Paginator ({objects=[]}) {
    const [amountItems, setAmountItems] = useState(objects.length);
    console.log(objects);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(1);
    const [totalPages, setTotalPages] = useState(Math.ceil(amountItems / itemsPerPage));
    const [sample, setSample] = useState([]);
    const PAGE_SIZE_OPTIONS = [1, 5, 10, 15, 20];


    useEffect(() => {
        setTotalPages(Math.ceil(amountItems / itemsPerPage));
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        setSample(objects.slice(startIndex, endIndex));
    }, [currentPage, itemsPerPage, amountItems]);

    useEffect(() => {
        setAmountItems(objects.length);
        setCurrentPage(1);
    }, [itemsPerPage, objects.length]);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    }

    

    return(
        <React.Fragment>
        
        <div style={globalStyles.formRow}>
            <div style={globalStyles.formGroup}>
                <label htmlFor="itemsPerPage">Items por página: </label>
                <select 
                onChange={(e) => setItemsPerPage(Number(e.target.value))}
                className="form-select-sm mb-3" 
                aria-label="Large select example">
                        {PAGE_SIZE_OPTIONS.map((option) => (
                            <option key={option} value={option} defaultValue={itemsPerPage === option}>
                                {option}
                            </option>
                        ))}
                    </select>
            </div>
        </div>

        <div style={{...globalStyles.sectionBlock, marginTop: '20px'}}>
            <div style={globalStyles.formGrid} className="panel-client-grid">
            {sample.map((item, i) =>
                 <PaginatorCard key={item.iduserdto} user={item} /> 
            )}
            </div>
            <div style={globalStyles.formGrid} className="panel-client-grid">
                <div style={globalStyles.formGroup}>
                    <button className="btn btn-outline-secondary" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                        <i class="bi bi-arrow-left"></i>
                    </button>
                    <span style={{padding: '10px'}}>Página {currentPage} de {totalPages}</span>
                    <button className="btn btn-outline-secondary" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                        <i class="bi bi-arrow-right"></i>
                    </button>
                </div>
                <div style={globalStyles.formGroup}>
                    <select className="form-select-sm mb-3" aria-label="Large select example">
                        {Array.from({ length: totalPages }, (_, i) => (
                            <option key={i + 1} value={i + 1} defaultValue={"Ir a página"}>
                                {i + 1}
                            </option>
                        ))}
                    </select>
                    <span style={{padding: '10px', alignItems: 'right'}}> {amountItems} elementos</span>
                </div>
            </div>
        </div>
        </React.Fragment>
    );
    
}