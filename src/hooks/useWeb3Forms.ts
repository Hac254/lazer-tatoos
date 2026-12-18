export interface Web3FormsSubmission {
  formName: string;
  subject: string;
  fields: Record<string, string>;
}

export async function submitToWeb3Forms({ formName, subject, fields }: Web3FormsSubmission): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    throw new Error(
      'Email submissions are not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to the project environment variables and redeploy the site.'
    );
  }

  const formData = new FormData();
  formData.set('access_key', accessKey);
  formData.set('subject', subject);
  formData.set('form_name', formName);

  for (const [fieldName, value] of Object.entries(fields)) {
    formData.set(fieldName, value);
  }

  let response: Response;
  try {
    response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    });
  } catch {
    throw new Error('Unable to reach the email service. Check your connection and try again.');
  }

  let result: { success?: boolean; message?: string };
  try {
    result = await response.json();
  } catch {
    throw new Error('The email service returned an invalid response. Please try again.');
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || `Email submission failed (HTTP ${response.status}). Please try again.`);
  }
}
