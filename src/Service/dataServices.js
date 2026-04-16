import {createAppointment} from '../constants';
import { prescriptionDto, providerDto } from '../dto';

export async function createAppointmentApi (appointment, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(appointment)
    };
    try {
        const response = await fetch(createAppointment, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }
    catch (error) {
        console.error('Error creating appointment:', error);
        throw error;
    }
}

export async function createBillApi (bill, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(bill)
    };

    try {
        const response = await fetch(createBill, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error creating bill:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error creating bill';
    }
}

export async function createInsuranceApi (insurance, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(insurance)
    };
    try {
        const response = await fetch(createInsurance, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error creating insurance:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error creating insurance';
    }
}

export async function createPrescriptionApi (prescription, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(prescription)
    };
    try {
        const response = await fetch(createPrescription, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }   
        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }
    catch (error) {
        console.error('Error creating prescription:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error creating prescription';
    }
}

export async function createProviderApi (person, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(person)
    };
    try {
        const response = await fetch(createProvider, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error creating provider:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error creating provider';
        return result;
    }
}

export async function updateAppointmentApi (appointment, token) {
    const requestOptions = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(appointment)
    };

    try {
        const response = await fetch(updateAppointment, requestOptions);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }
    catch (error) {
        console.error('Error updating appointment:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error updating appointment';
        return result;
    }
}

export async function deleteAppointment (id, token) {
    const requestOptions = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'token':token }
    };
    try {
        const response = await fetch(`${deleteAppointmentEndpoint}/${id}`, requestOptions); 
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error deleting appointment:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error updating appointment';
        return result;
    }
}

export async function deleteInsuranceApi (id, token) {
    const requestOptions = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'token':token }
    };
    try {
        const response = await fetch(`${deleteInsuranceEndpoint}/${id}`, requestOptions); 
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error deleting insurance:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error updating appointment';
        return result;
    }
}

export async function deletePrescriptionApi (id, token) {
    const requestOptions = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'token':token }
    };

    try {
        const response = await fetch(`${deletePrescriptionEndpoint}/${id}`, requestOptions);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new ResponseDTO();
        result.status = data.status;
        result.message = data.message;
        return result;
    }catch (error) {
        console.error('Error deleting prescription:', error);
        const result = new ResponseDTO();
        result.status = false;
        result.message = 'Error updating appointment';
        return result;
    }   
}

export async function getPrescriptionListApi (searchData, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(searchData)
    };
    try {
        const response = await fetch(getPrescriptionList, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new Array.prescriptionDto();
        result = data.map(item => {
            return {
                idprescriptiondto: item.idprescription,
                idpersondto: item.idperson,
                creationdto: item.creation,
                iduserdto: item.iduser,
                idclientdto: item.idclient,
                namepersondto: item.nameperson,
                lastnamepersondto: item.lastnameperson,
                mailpersondto: item.mailperson,
                phonepersondto: item.phoneperson,
                iddocumentpersondto: item.iddocumentperson
            };
        });
        return result;
    }catch (error) {
        console.error('Error fetching prescription list:', error);
        return null;
    }
}

export async function getProviderListApi (searchData, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(searchData)
    };
    try {
        const response = await fetch(getProviderList, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new Array.providerDto();
        result = data.map(item => {
            return {
                idproviderdto: item.idproviderdto,
                nameproviderdto: item.nameproviderdto,
                salesagentdto: item.salesagentdto,
                phonedto: item.phonedto,
                maildto: item.maildto,
                iduserdto: item.iduserdto,
                creationdto: item.creationdto,
                idclientdto: item.idclientdto
            };
        });
        return result;
    }catch (error) {
        console.error('Error fetching provider list:', error);
        return null;
    }

}

export async function getAppointmentListApi (searchData, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(searchData)
    };
    try {
        const response = await fetch(getAppointmentList, requestOptions);

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        const result = new Array.appointmentDto();
        result = data.map(item => {
            return {
                idappointmentdto: item.idappointmentdto,
                idpersondto: item.idpersondto,
                scheduledatedto: item.scheduledatedto,
                detaildto : item.detaildto,
                iduserdto: item.iduserdto,
                creationdto: item.creationdto,
                idclientdto: item.idclientdto,
                namepersondto: item.namepersondto,
                lastnamepersondto: item.lastnamepersondto,
                iddocumentpersondto: item.iddocumentpersondto
            };
        });
        return result;
    }catch (error) {
        console.error('Error fetching appointment list:', error);
        return null;
    }
}   

export async function getBillListApi (searchData, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(searchData)
    };

    try {
        const response = await fetch(getBillList, requestOptions);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new Array.billDto();
        result = data.map(item => {
            return {
                idbilldto: item.idbilldto,
                idpersondto: item.idpersondto,
                idinsurancedto: item.idinsurancedto,
                iduserdto: item.iduserdto,
                creationdto: item.creationdto,
                amountdto: item.amountdto,
                idprescriptiondto: item.idprescriptiondto,
                idclientdto: item.idclientdto,
                namepersondto: item.namepersondto,
                lastnamepersondto: item.lastnamepersondto,
                iddocumentpersondto: item.iddocumentpersondto,
                nameinsurancedto: item.nameinsurancedto
            };
        });
        return result;
    }catch (error) {
        console.error('Error fetching bill list:', error);
        return null;
        };
}

export async function getInsuranceListApi (searchData, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token':token },
        body: JSON.stringify(searchData)
    };
    try {
        const response = await fetch(getInsuranceList, requestOptions);
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const result = new Array.insuranceDto();
        result = data.map(item => {
            return {
                idinsurancedto: item.idinsurancedto,
                nameinsurancedto: item.nameinsurancedto,
                iduserdto: item.iduserdto,
                creationdto: item.creationdto
            };
        });
        return result;
    }catch (error) {
        console.error('Error fetching insurance list:', error);
        return null;
    }
}