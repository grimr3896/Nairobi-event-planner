
"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function submitContactForm(formData: FormData) {
  const data = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  };

  const validation = contactSchema.safeParse(data);

  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  // Simulate a delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // In a real app, you would send an email or store this in a database
  console.log("Contact form submission:", data);

  return {
    success: true,
    message: "Thank you for your inquiry! We will get back to you shortly.",
  };
}
