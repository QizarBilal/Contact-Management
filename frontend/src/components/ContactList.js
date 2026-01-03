import { deleteContact } from '../services/api';

function ContactList({ contacts, loading, onContactDeleted }) {
  const handleDelete = async (id) => {
    try {
      await deleteContact(id);
      onContactDeleted(id);
    } catch (error) {
      alert('Failed to delete contact');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div>
        <h2>All Contacts</h2>
        <div className="loading">Loading</div>
      </div>
    );
  }

  return (
    <div>
      <h2>All Contacts</h2>
      
      {contacts.length === 0 ? (
        <div className="no-contacts">No contacts</div>
      ) : (
        <div className="contacts-list">
          {contacts.map(contact => (
            <div key={contact._id} className="contact-card">
              <h3>{contact.name}</h3>
              
              <div className="contact-info">
                <p><strong>Email</strong> {contact.email}</p>
                <p><strong>Phone</strong> {contact.phone}</p>
              </div>

              {contact.message && (
                <div className="contact-message">
                  {contact.message}
                </div>
              )}

              <div className="contact-date">
                {formatDate(contact.createdAt)}
              </div>

              <button 
                className="delete-btn"
                onClick={() => handleDelete(contact._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ContactList;
