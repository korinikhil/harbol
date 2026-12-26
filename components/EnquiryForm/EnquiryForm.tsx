"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { submitEnquiry, type EnquiryFormState } from "@/app/actions/enquiry";
import { enquiry } from "@/lib/content";
import {
  ENQUIRY_FORM_ID,
  HONEYPOT_FIELD,
  STAMP_FIELD,
  enquiryFields,
  readEnquiryValues,
  validateEnquiry,
  type EnquiryField,
  type EnquiryFieldErrors,
  type EnquiryValues,
  type MonthOption,
} from "@/lib/enquirySchema";
import { FormField } from "./FormField";
import styles from "./EnquiryForm.module.css";

type EnquiryFormProps = {
  monthOptions: MonthOption[];
  stampField: ReactNode;
};

const initialState: EnquiryFormState = { status: "idle" };
const emptyValues: EnquiryValues = {
  name: "",
  email: "",
  boatLength: "",
  startMonth: "",
};

const inputId = (field: EnquiryField) => `enquiry-${field}`;
const errorId = (field: EnquiryField) => `enquiry-${field}-error`;

export function EnquiryForm({ monthOptions, stampField }: EnquiryFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitEnquiry,
    initialState,
    "/#enquire",
  );
  const [clientErrors, setClientErrors] = useState<EnquiryFieldErrors | null>(null);
  const [failedSubmits, setFailedSubmits] = useState(0);
  const noticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    noticeRef.current?.focus();
  }, [state, failedSubmits]);

  if (state.status === "sent") {
    return (
      <div ref={noticeRef} className={styles.confirmation} role="status" tabIndex={-1}>
        <h3>{enquiry.confirmationHeading}</h3>
        <p>{enquiry.confirmation(state.name, state.email)}</p>
      </div>
    );
  }

  const monthValues = monthOptions.map((month) => month.value);
  const values = state.status === "idle" ? emptyValues : state.values;
  const serverErrors = state.status === "invalid" ? state.fieldErrors : {};
  const fieldErrors = clientErrors ?? serverErrors;
  const fieldsWithErrors = enquiryFields.filter((field) => fieldErrors[field]);
  const hasBeenSubmitted = failedSubmits > 0 || state.status !== "idle";
  const formMessage =
    state.status === "rejected"
      ? enquiry.messages.rejected
      : state.status === "failed"
        ? enquiry.messages.serverFault
        : null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const submitted = readEnquiryValues(new FormData(event.currentTarget));
    const validation = validateEnquiry(submitted, monthValues);
    if (validation.ok) {
      setClientErrors(null);
      return;
    }
    event.preventDefault();
    setClientErrors(validation.fieldErrors);
    setFailedSubmits((count) => count + 1);
  }

  // Runs as the visitor types, and only on a field already showing an error.
  // Checking on blur instead moved the button as an error cleared, so the
  // click that caused the blur could miss it.
  function recheckField(field: EnquiryField, form: HTMLFormElement | null) {
    if (!form || !fieldErrors[field]) {
      return;
    }
    const current = readEnquiryValues(new FormData(form));
    const validation = validateEnquiry(current, monthValues);
    const error = validation.ok ? undefined : validation.fieldErrors[field];
    setClientErrors({ ...fieldErrors, [field]: error });
  }

  function fieldProps(field: EnquiryField) {
    const hasError = Boolean(fieldErrors[field]);
    return {
      id: inputId(field),
      name: field,
      defaultValue: values[field],
      required: true,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? errorId(field) : undefined,
    };
  }

  function fieldShellProps(field: EnquiryField) {
    return {
      inputId: inputId(field),
      errorId: errorId(field),
      label: enquiry.labels[field],
      error: fieldErrors[field],
    };
  }

  return (
    <form
      id={ENQUIRY_FORM_ID}
      className={styles.form}
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
    >
      {formMessage && (
        <div ref={noticeRef} className={styles.notice} role="alert" tabIndex={-1}>
          <p>
            <strong>{enquiry.errorPrefix}</strong> {formMessage}
          </p>
        </div>
      )}

      {hasBeenSubmitted && fieldsWithErrors.length > 0 && (
        <div ref={noticeRef} className={styles.notice} tabIndex={-1}>
          <h3>{enquiry.errorSummaryHeading}</h3>
          <ul className={styles.summaryList}>
            {fieldsWithErrors.map((field) => (
              <li key={field}>
                <a href={`#${inputId(field)}`}>{fieldErrors[field]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <FormField {...fieldShellProps("name")}>
        <input
          {...fieldProps("name")}
          type="text"
          autoComplete="name"
          maxLength={80}
          onChange={(event) => recheckField("name", event.currentTarget.form)}
        />
      </FormField>

      <FormField {...fieldShellProps("email")}>
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          maxLength={254}
          onChange={(event) => recheckField("email", event.currentTarget.form)}
        />
      </FormField>

      {/* A text input with a numeric keypad, not type="number": a number input
          hands the server an empty string for "abc", so the visitor would be
          told the field is missing when it is not. */}
      <FormField {...fieldShellProps("boatLength")}>
        <input
          {...fieldProps("boatLength")}
          className={styles.shortInput}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={6}
          onChange={(event) => recheckField("boatLength", event.currentTarget.form)}
        />
      </FormField>

      <FormField {...fieldShellProps("startMonth")}>
        <select
          key={values.startMonth}
          {...fieldProps("startMonth")}
          onChange={(event) => recheckField("startMonth", event.currentTarget.form)}
        >
          <option value="">{enquiry.emptyMonthOption}</option>
          {monthOptions.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
      </FormField>

      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor="enquiry-reference">{enquiry.honeypotLabel}</label>
        <input
          id="enquiry-reference"
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {state.status === "rejected" ? (
        <input type="hidden" name={STAMP_FIELD} value={state.freshStamp} />
      ) : (
        stampField
      )}

      <button className={`button ${styles.submit}`} type="submit" disabled={isPending}>
        {isPending ? enquiry.pendingLabel : enquiry.submitLabel}
      </button>
    </form>
  );
}
