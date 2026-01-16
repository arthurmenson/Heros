"use server";

import { BASE_URL, Token } from "@/var/cms";
import { redirect } from 'next/navigation'

export async function subscribeEmail(formData: FormData) {
  // Post the subscription form to `${BASE_URL}/api/subscriptions`
  const headers = {
    Authorization: `Bearer ${Token}`,
    "Content-Type": "application/json",
  };

  const jsonObject = Object.fromEntries(formData.entries());

  const pageRes = await fetch(`${BASE_URL}/api/subscriptions`, {
    method: "POST",
    headers,
    body: JSON.stringify({ data: jsonObject }),
  });

  if (!pageRes.ok) {
    // Read the error message from the response body
    const errorBody = await pageRes.json();
    throw new Error(errorBody.error?.message || pageRes.statusText);
  }

  const pageData = await pageRes.json();

  if (pageData.data) {
    // After submission, redirect to thank you page
    // redirect('/thank-you');
  } else {
    throw new Error('Failed to submit subscription form');
  }
}

export async function createContact(formData: FormData) {
  // Post the contact form to `${BASE_URL}/api/contacts`
  const headers = {
    Authorization: `Bearer ${Token}`,
    "Content-Type": "application/json",
  };

  // Get only firstname, lastname, email and message from formData

  const filteredFormData = new FormData();
  filteredFormData.append("firstname", formData.get("firstname") as string);
  filteredFormData.append("lastname", formData.get("lastname") as string);
  filteredFormData.append("email", formData.get("email") as string);
  filteredFormData.append("message", formData.get("message") as string);

  const jsonObject = Object.fromEntries(filteredFormData.entries());

  const pageRes = await fetch(`${BASE_URL}/api/contacts`, {
    method: "POST",
    headers,
    body: JSON.stringify({ data: jsonObject }),
  });

  if (!pageRes.ok) {
    // Read the error message from the response body
    const errorBody = await pageRes.json();
    throw new Error(errorBody.error?.message || pageRes.statusText);
  }

  const pageData = await pageRes.json();

  if (pageData.data) {
    // After submission, redirect to thank you page
    redirect('/thank-you');
  } else {
    throw new Error('Failed to submit contact form');
  }
}
