const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const getContacts = async () => {
  const response = await fetch(`${API_URL}/api/contacts`);
  
  if (!response.ok) {
    throw new Error('Failed to fetch contacts');
  }
  
  return response.json();
};

export const createContact = async (contactData) => {
  const response = await fetch(`${API_URL}/api/contacts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(contactData),
  });
  
  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || 'Failed to create contact');
  }
  
  return data;
};

export const deleteContact = async (id) => {
  const response = await fetch(`${API_URL}/api/contacts/${id}`, {
    method: 'DELETE',
  });
  
  if (!response.ok) {
    throw new Error('Failed to delete contact');
  }
  
  return response.json();
};
