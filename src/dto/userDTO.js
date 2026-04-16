export class PersonDTO {
    idpersondto;
    namedbdto;
    lastnamedbdto;
    maildbdto;
    phonedto;
    addressdto;
    countrydto;
    statedto;// state means province
    creationpersondto;
    iddocumentdto;
    idclientpersondto;
    typedocumentdto;
}

export class UserDTO extends PersonDTO {
    iduserdto;
    idpersonuserdto;
    passworddto;
    usernamedto;
    creation;
    idclientuserdto;
    roledto;
}

export class ClientDTO extends  UserDTO {
    idclientdto;
    creationdto;
    payamountdto;
    paydatedto;
    statusdbdto;
}