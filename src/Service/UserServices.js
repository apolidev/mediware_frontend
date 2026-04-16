import {loginController,
        createClient}from '../constants.js';
import { ResponseDTO, SignInDto } from '../dto.js';

export async function loginUserApi(username, password) {

    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: new URLSearchParams({ username: username, password: password })
    };
    try {

        const request = await fetch(loginController, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }

        const response = await request.json();
        const signInDto = new SignInDto();
        signInDto.username = response.username;
        signInDto.iduser = response.iduser;
        signInDto.token = response.token;
        signInDto.idclient = response.idclient;

        return signInDto;
    } catch (error) {
        console.error('Error during login:', error);
        throw error;
    }
}

export async function createCreateApi(client, token){
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token': token},
        body: JSON.stringify(client)
    };

    try {
        const request = await fetch(createClient, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }
        const response = await request.json();

        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;

        return result;
    } catch (error) {
        console.error('Error during client creation:', error);
        throw error;
    }
}

export async function createUserApi(user, token) {
    const requestOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'token': token },
        body: JSON.stringify(user)
    };

    try {
        const request = await fetch(createUser, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }

        const response = await request.json();
        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;

        return result;
    } catch (error) {
        console.error('Error during user creation:', error);
        throw error;
    }
}

export async function updateClientApi (client, token) {
    const requestOptions = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'token': token },
        body: JSON.stringify(client)
    };
    try {
        const request = await fetch(updateClient, requestOptions);
        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }
        const response = await request.json();

        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;
        return result;
    } catch (error) {
        console.error('Error during client update:', error);
        throw error;
    }
}

export async function updatePersonApi (person, token) {
    const requestOptions = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'token': token },
        body: JSON.stringify(person)
    };

    try {
        const request = await fetch(updatePerson, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }

        const response = await request.json();
        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;
        return result;
    } catch (error) {
        console.error('Error during person update:', error);
        throw error;
    }
}

export async function deleteUserApi(id,token) {
    const requestOptions = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'token': token }
    };

    try {
        const request = await fetch(`${deleteUser}/${id}`, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }
        const response = await request.json();
        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;
        return result;
    }catch (error) {
        console.error('Error during user deletion:', error);
        throw error;
    }
}

export async function deleteClientApi(id,token) {
    const requestOptions = {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'token': token }
    };
    try {
        const request = await fetch(`${deleteClient}/${id}`, requestOptions);
        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }
        const response = await request.json();
        const result = new ResponseDTO();
        result.status = response.status;
        result.message = response.message;
        return result;
    } catch (error) {
        console.error('Error during client deletion:', error);
        throw error;
    }
}

export async function getClientApi (id, token) {
    const requestOptions = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'token': token }
    };
    try {
        const request = await fetch(`${getClient}/${id}`, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }
        
        const response = await request.json();
        const client = response.data.map((x)=> {
            return {
                idclientdto: x.idclientdto,
                creationdto: x.creationdto,
                payamountdto: x.payamountdto,
                paydatedto: x.paydatedto,
                statusdbdto: x.statusdbdto
            }
        });
        return client;
    }catch (error) {
        console.error('Error during fetching client:', error);
        throw error;
    }
}

export async function getUserApi (id, token) {
    const requestOptions = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'token': token }
    };
    try {
        const request = await fetch(`${getUser}/${id}`, requestOptions);
        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        }

        const response = await request.json();
        const user = response.data.map((x)=> {
            return {
                iduserdto: x.iduserdto,
                idpersondto : x.idpersondto,
                usernamedto : x.usernamedto,
                creationdto : x.creationdto,
                idclientdto : x.idclientdto
            }
        });
        return user;
    } catch (error) {
        console.error('Error during fetching user:', error);
        throw error;
    }
}

export async function getPersonApi (id, token) {
    const requestOptions = {
        method: 'GET',
        headers: { 'Content-Type': 'application/json', 'token': token }
    };  
    try {
        const request = await fetch(`${getPerson}/${id}`, requestOptions);

        if(!request.ok){
            throw new Error(`HTTP error! status: ${request.status}`);
        };
        const response = await request.json();
        const person = response.data.map((x)=> {
            return {
                idpersondto: x.idpersondto,
                namedto: x.namedto,
                lastnamedto: x.lastnamedto, 
                maildto: x.maildto,
                phonedto: x.phonedto,
                addressdto: x.addressdto,
                countrydto: x.countrydto,
                statedto: x.statedto,  
                creationdto: x.creationdto,
                iddocumentdto: x.iddocumentdto,
                roldto: x.roldto,
                idclientdto: x.idclientdto
            }
        });
        return person;
    } catch (error) {
        console.error('Error during fetching person:', error);
        throw error;
    }
}