import React,{useState, useEffect} from "react";
import * as Yup from "yup";
import { Formik, Form, Field } from "formik";
import { FieldRow } from "../../../components/FieldRow";
import { ToggleSwitch } from "../../../components/ToogleClick";
import { globalStyles } from "../../../styles/globalStyles";
import AppContainer from "../../../components/AppContainer";
import { typography } from "../../../styles/typografy";
import Flatpickr from "react-flatpickr";

    
const clientCreateSchema = Yup.object().shape({
  name: Yup.string().required("Complete el campo de nombre"),
  lastname: Yup.string().required("Complete el campo de apellido"),
  mail: Yup.string()
    .email("Ingrese un email válido")
    .required("Campo debe ser completado"),
  phone: Yup.string()
    .matches(/^\d+$/, "Solo se permiten números")
    .required("Introducir un número de teléfono"),
  address: Yup.string().required("Completar la dirección").max(100),
  country: Yup.string().required("Completar el país"),
  state: Yup.string().required("Completar el campo de estado o provincia"),
  iddocument: Yup.string()
    .required("Completar el número de documento de identidad")
    .max(30),
  typedocument: Yup.string().required("Indique el tipo de documento de identidad"),
  username: Yup.string().required("Completar el nombre de usuario"),
  role: Yup.string().required("Indique el rol del usuario"),
  password: Yup.string()
    .required("Complete el campo de contraseña")
    .min(8, "Mínimo 8 caracteres")
    .max(100),
  confirmPassword: Yup.string()
    .required("Complete el campo de confirmación de contraseña")
    .min(8, "Mínimo 8 caracteres")
    .max(100)
    .oneOf([Yup.ref("password"), undefined], "Las contraseñas no coinciden"),
  payamount: Yup.number()
    .typeError("Solo se permiten números")
    .required("Complete el campo de monto de pago"),
  paydate: Yup.date()
    .typeError("Ingrese una fecha válida")
    .required("Complete el campo de fecha de pago"),
});
 
const clientUpdateSchema = Yup.object().shape({
  name: Yup.string().required("Complete el campo de nombre"),
  lastname: Yup.string().required("Complete el campo de apellido"),
  mail: Yup.string()
    .email("Ingrese un email válido")
    .required("Campo debe ser completado"),
  phone: Yup.string()
    .matches(/^\d+$/, "Solo se permiten números")
    .required("Introducir un número de teléfono"),
  address: Yup.string().required("Completar la dirección").max(100),
  country: Yup.string().required("Completar el país"),
  state: Yup.string().required("Completar el campo de estado o provincia"),
  iddocument: Yup.string()
    .required("Completar el número de documento de identidad")
    .max(30),
  typedocument: Yup.string().required("Indique el tipo de documento de identidad"),
  role: Yup.string().required("Indique el rol del usuario"),
  payamount: Yup.number()
    .typeError("Solo se permiten números")
    .required("Complete el campo de monto de pago"),
  paydate: Yup.date()
    .typeError("Ingrese una fecha válida")
    .required("Complete el campo de fecha de pago"),
});
export const PanelClient = ({ isEditing = false, initialData = null, onSubmit, onCancel }) => {
  const today = new Date().toISOString().split("T")[0];
 
  const emptyValues = {
    name: "",
    lastname: "",
    mail: "",
    phone: "",
    address: "",
    country: "",
    state: "",
    iddocument: "",
    typedocument: "",
    username: "",
    role: "",
    password: "",
    confirmPassword: "",
    payamount: "",
    paydate: today,
    status: true,
  };
 
  const initialValues = initialData
    ? {
        name: initialData.namedbdto || "",
        lastname: initialData.lastnamedbdto || "",
        mail: initialData.maildbdto || "",
        phone: initialData.phonedto || "",
        address: initialData.addressdto || "",
        country: initialData.countrydto || "",
        state: initialData.statedto || "",
        iddocument: initialData.iddocumentdto || "",
        typedocument: initialData.typedocumentdto || "",
        username: initialData.usernamedto || "",
        role: initialData.roledto || "",
        password: "",
        confirmPassword: "",
        payamount: initialData.payamountdto || "",
        paydate: initialData.paydatedto
          ? new Date(initialData.paydatedto).toISOString().split("T")[0]
          : today,
        status: initialData.statusdbdto === 1,
      }
    : emptyValues;
 
  const validationSchema = isEditing ? clientUpdateSchema : clientCreateSchema;
 
  return (
    <React.Fragment>
      {/* Responsive grid override — add to your global CSS:
          @media (max-width: 520px) { .panel-client-grid { grid-template-columns: 1fr !important; } }
      */}
    <AppContainer>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={(values, { resetForm }) => {
          if (onSubmit) onSubmit(values);
          if (!isEditing) resetForm();
        }}
      >
        {({ errors, touched, values, setFieldValue, resetForm }) => (
          <Form style={globalStyles.wrap}>
 
            {/* ── Datos Personales ── */}
            <div style={globalStyles.sectionBlock}>
              <p style={globalStyles.sectionTitle}>Datos personales</p>
              <div style={globalStyles.formGrid} className="panel-client-grid">
                <FieldRow label="Nombre" name="name" placeholder="Nombre" errors={errors} touched={touched} />
                <FieldRow label="Apellido" name="lastname" placeholder="Apellido" errors={errors} touched={touched} />
                <FieldRow label="Teléfono" name="phone" placeholder="Teléfono" errors={errors} touched={touched} />
                <FieldRow label="Correo electrónico" name="mail" type="email" placeholder="correo@ejemplo.com" errors={errors} touched={touched} />
                <FieldRow label="País" name="country" placeholder="País" errors={errors} touched={touched} />
                <FieldRow label="Estado / Provincia" name="state" placeholder="Estado o provincia" errors={errors} touched={touched} />
                <FieldRow label="Tipo de documento" name="typedocument" as="select" errors={errors} touched={touched}>
                  <option value="">Seleccionar tipo</option>
                  <option value="cedula">Cédula</option>
                  <option value="pasaporte">Pasaporte</option>
                  <option value="rnc">RNC</option>
                </FieldRow>
                <FieldRow label="Número de documento" name="iddocument" placeholder="Número de documento" errors={errors} touched={touched} />
              </div>
              <div style={globalStyles.formGridFull} className="panel-client-grid">
                <FieldRow label="Dirección" name="address" placeholder="Dirección completa" errors={errors} touched={touched} />
              </div>
            </div>
 
            {/* ── Datos de Usuario ── */}
            <div style={globalStyles.sectionBlock}>
              <p style={globalStyles.sectionTitle}>Datos de usuario</p>
              <div style={globalStyles.formGrid} className="panel-client-grid">
                <FieldRow label="Nombre de usuario" name="username" placeholder="Nombre de usuario" errors={errors} touched={touched} />
                <FieldRow label="Rol" name="role" as="select" errors={errors} touched={touched}>
                  <option value="">Seleccionar rol</option>
                  <option value="admin">Admin</option>
                  <option value="cliente">Cliente</option>
                  <option value="operador">Operador</option>
                </FieldRow>
                {!isEditing && (
                  <>
                    <FieldRow label="Contraseña" name="password" type="password" placeholder="Mínimo 8 caracteres" errors={errors} touched={touched} />
                    <FieldRow label="Confirmar contraseña" name="confirmPassword" type="password" placeholder="Repetir contraseña" errors={errors} touched={touched} />
                  </>
                )}
              </div>
            </div>
 
            {/* ── Contrato Cliente ── */}
            <div style={globalStyles.sectionBlock}>
              <p style={globalStyles.sectionTitle}>Contrato cliente</p>
              <div style={globalStyles.formGrid} className="panel-client-grid">
                <FieldRow label="Monto de pago" name="payamount" type="number" placeholder="0.00" errors={errors} touched={touched} />
                <FieldRow label="Fecha de pago" name="paydate" type="date" errors={errors} touched={touched} />
              </div>
              <div style={{ marginTop: 14 }}>
                <div style={globalStyles.toggleRow}>
                  <ToggleSwitch
                    checked={values.status}
                    onChange={(e) => setFieldValue("status", e.target.checked)}
                  />
                  <span style={globalStyles.toggleLabel}>Cuenta activa</span>
                </div>
              </div>
            </div>
 
            {/* ── Actions ── */}
            <div style={globalStyles.actions}>
              <button
                type="button"
                style={globalStyles.btn}
                onClick={() => {
                  resetForm();
                  if (onCancel) onCancel();
                }}
              >
                Cancelar
              </button>
              <button type="submit" style={globalStyles.btnPrimary}>
                {isEditing ? "Actualizar cliente" : "Guardar cliente"}
              </button>
            </div>
 
          </Form>
        )}
      </Formik>
    </AppContainer>
    </React.Fragment>

  );
};
 
export default PanelClient;
