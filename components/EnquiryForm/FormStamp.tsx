import { connection } from "next/server";
import { ENQUIRY_FORM_ID, STAMP_FIELD } from "@/lib/enquirySchema";
import { createFormStamp } from "@/lib/spam";

// The rest of the page is prerendered. The stamp has to be made per request,
// or a submission could not be timed, so this one input streams in afterwards.
// Without JavaScript the browser leaves streamed markup at the end of the
// document, outside the form, which is why the input names its form.
export async function FormStamp() {
  await connection();
  return (
    <input
      type="hidden"
      form={ENQUIRY_FORM_ID}
      name={STAMP_FIELD}
      value={createFormStamp()}
    />
  );
}
