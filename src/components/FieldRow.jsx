import React from "react";
import { globalStyles } from "../styles/globalStyles";
import { Field } from "formik";

export const FieldRow = ({ label, name, type = "text", placeholder, as, children, errors, touched }) => {
  const hasError = touched[name] && errors[name];
  return (
    <React.Fragment>
    
    <div style={globalStyles.formGroup}>
      <label style={globalStyles.label}>{label}</label>
      {as === "select" ? (
        <Field
          as="select"
          name={name}
          style={{ ...globalStyles.input, ...(hasError ? globalStyles.inputError : {}) }}
        >
          {children}
        </Field>
      ) : (
        <Field
          name={name}
          type={type}
          placeholder={placeholder}
          style={{ ...globalStyles.input, ...(hasError ? globalStyles.inputError : {}) }}
        />
      )}
      <span style={globalStyles.errorMsg}>{hasError ? errors[name] : ""}</span>
    </div>
  </React.Fragment>
  );
};

export default FieldRow;