export class ResponseDTO {
    status;
    message;
}

export class SignInDto {
    username;
    iduser;
    token;
    idclient;}

export class SearchDataDto {
    idclientDto;
    idperson
    nameperson; 
    dateStart;
    dateEnd;
    idRowEntity;
    idDocumentPerson;
}

export class PrescriptionResponse {
    idprescriptiondto;
    idpersondto;
    creationdto;
    iduserdto
    idclientdto;
    namepersondto;
    lastnamepersondto;
    mailpersondto;
    phonepersondto;
    iddocumentpersondto;
}

export class AppointmentResponse {
    idappointmentdto;
    idpersondto;
    scheduledatedto;
    detaildto;
    iduserdto;
    creationdto;
    idclientdto;
    namepersondto;
    lastnamepersondto;
    iddocumentpersondto;
}

export class BillResponse {
    idbilldto;
    idpersondto;
    idinsurancedto
    iduserdto;
    creationdto;
    amountdto;
    idprescriptiondto;
    paywaydto;
    idclientdto;
    detaildto;
    namepersondto;
    lastnamepersondto;
    iddocumentpersondto;
    nameinsurancedto;
}

export class userDto {
    iduserdto;
    idpersondto;
    passuserdto;
    usernamedto;
    creationdto;
    idclientdto;
}

export class personDto {
    idpersondto;
    namedto;
    lastnamedto;
    maildto;
    phonedto;
    addressdto;
    countrydto;
    statedto;  
    creationdto;
    iddocumentdto;
    roldto;
    idclientdto;
}

export class providerDto {
    idproviderdto;
    nameproviderdto;
    salesagentdto;
    phonedto;
    maildto;
    iduserdto;
    creationdto;
    idclientdto;
}

export class prescriptionDetailDto {
    iddetaildto;
    idprescriptiondto;
    detaildto;
    iduserdto;
    creationdto;
}

export class prescriptionDto {
    idprescriptiondto;
    idpersondto;
    creationdto;
    iduserdto;
    idclientdto;
}

export class InsuranceDto {
    idinsurancedto;
    nameinsurancedto;
    iduserdto;
    creationdto;
}

export class clientDto {
    idclientdto;
    creationdto;
    payamountdto;
    paydatedto;
    statusdbdto;
}

export class billDto {
    idbilldto;
    idpersondto;
    idinsurancedto;
    iduserdto;
    creationdto;
    amountdto;
    idprescriptiondto;
    paywaydto;
    idclientdto;
    detaildto;
}

export class appointmentDto {
    idappointmentdto;
    idpersondto;
    scheduledatedto;
    detaildto;
    iduserdto;
    creationdto;
    idclientdto;
}

export class accountStateDto {
    idaccountdto;
    amountdto;
    creationdto;
    idclientdto;
}


