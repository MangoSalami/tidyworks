const WEB3FORMS_KEY = 'b0e97697-7d98-450d-97f8-315e862175fc';

export interface QuoteFormData {
  from_name:  string;
  from_email: string;
  phone:      string;
  service:    string;
  message:    string;
}

export async function sendQuoteEmail(data: QuoteFormData): Promise<void> {
  const payload = {
    access_key: WEB3FORMS_KEY,
    name:       data.from_name,
    email:      data.from_email,
    phone:      data.phone,
    service:    data.service,
    message:    data.message,
    subject:    `New Quote Request from ${data.from_name}`,
    from_name:  'TidyWorks Website',
    replyto:    data.from_email,
  };

  const response = await fetch('https://api.web3forms.com/submit', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(payload),
  });

  const result = await response.json();
  console.log('Web3Forms response:', result);

  if (!response.ok || !result.success) {
    throw new Error(result.message ?? 'Failed to send email');
  }
}
