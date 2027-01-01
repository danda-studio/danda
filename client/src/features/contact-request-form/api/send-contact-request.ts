import type { ContactRequestValues } from "../model/schema";
import { customFetch } from "@/shared/api/instance";
import { env } from "@/shared/config/env";

interface SendContactResponse {
  success: boolean;
  message: string | null;
}

export async function sendContactRequest(values: ContactRequestValues): Promise<SendContactResponse> {
  const body = new FormData();
  body.append("Name", values.name.trim());
  body.append("Description", values.message.trim());
  body.append("Budget", values.budget);
  body.append("ContactType", values.contactMethod);
  body.append("ContactValue", values.contact.trim());
  if (values.attachment) {
    body.append("File", values.attachment);
  }

  return customFetch<SendContactResponse>(`${env.apiBaseUrl}/Contact/contact`, { method: "POST", body });
}
