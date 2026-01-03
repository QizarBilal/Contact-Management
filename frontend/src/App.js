import { useState, useEffect } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import { getContacts } from './services/api';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
    }
  };

  const handleContactAdded = (newContact) => {
    setContacts([newContact, ...contacts]);
  };

  const handleContactDeleted = (id) => {
    setContacts(contacts.filter(contact => contact._id !== id));
  };

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>Contact Management</h1>
        </header>

        <div className="content">
          <section className="form-section">
            <ContactForm onContactAdded={handleContactAdded} />
          </section>

          <section className="list-section">
            <ContactList 
              contacts={contacts} 
              loading={loading}
              onContactDeleted={handleContactDeleted}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;
