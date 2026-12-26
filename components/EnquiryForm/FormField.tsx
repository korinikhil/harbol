import type { ReactNode } from "react";
import { enquiry } from "@/lib/content";
import styles from "./EnquiryForm.module.css";

type FormFieldProps = {
  inputId: string;
  errorId: string;
  label: string;
  error?: string;
  children: ReactNode;
};

export function FormField({ inputId, errorId, label, error, children }: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label htmlFor={inputId}>{label}</label>
      {children}
      {error && (
        <p id={errorId} className={styles.fieldError}>
          <strong>{enquiry.errorPrefix}</strong> {error}
        </p>
      )}
    </div>
  );
}
