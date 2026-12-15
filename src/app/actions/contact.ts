"use server";

export interface ContactFormState {
  success: boolean;
  message: string;
  errors?: {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };
}

export async function submitContactForm(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const errors: ContactFormState["errors"] = {};

  if (name.length < 2) {
    errors.name = "Name must contain at least 2 characters.";
  }

  if (name.length > 100) {
    errors.name = "Name must not exceed 100 characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (email.length > 254) {
    errors.email = "Email address is too long.";
  }

  if (subject.length < 3) {
    errors.subject = "Subject must contain at least 3 characters.";
  }

  if (subject.length > 150) {
    errors.subject = "Subject must not exceed 150 characters.";
  }

  if (message.length < 10) {
    errors.message = "Message must contain at least 10 characters.";
  }

  if (message.length > 5000) {
    errors.message = "Message must not exceed 5000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors,
    };
  }

  // At this stage, the form is validated.
  // Later we will connect an email service or database.

  console.log("Contact form submission:", {
    name,
    email,
    subject,
    message,
  });

  return {
    success: true,
    message: "Thank you! Your message has been received.",
  };
}
