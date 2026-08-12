<div align="center">

# CONTACT DESK

### A small, practical address book built as a full-stack MERN system

![React](https://img.shields.io/badge/React-client-0f766e?style=flat-square&logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-API-0f172a?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-records-16a34a?style=flat-square&logo=mongodb&logoColor=white)

</div>

---

> [!NOTE]
> The image below is a clearly labeled **concept UI**, included because this repository has no confirmed public deployment. It illustrates the product direction rather than claiming to show the current build.

<p align="center">
  <img src="./Contact-Management-concept-ui.png" alt="Clearly labeled concept UI for Contact Management" width="96%">
</p>

## The desk card

**Contact Management** keeps the everyday workflow deliberately simple: create a contact, retrieve the directory, update what changed, and remove records that no longer belong. The frontend and API are separated cleanly so each side can be developed or deployed independently.

## Record lifecycle

```mermaid
sequenceDiagram
    actor User
    participant UI as React client
    participant API as Express API
    participant DB as MongoDB
    User->>UI: Add or edit a contact
    UI->>API: Validate and submit request
    API->>DB: Persist contact document
    DB-->>API: Saved record
    API-->>UI: Updated contact payload
    UI-->>User: Refresh directory
```

## What belongs in a contact manager

| Capability | Responsibility |
|---|---|
| Create | Capture a new contact through a focused form |
| Read | Load the stored directory from the API |
| Update | Keep names and communication details current |
| Delete | Remove stale or unwanted records |
| Validation | Reject malformed data before persistence |
| Feedback | Make success and failure states visible to the user |

## Two rooms, one application

```text
Contact-Management/
├── frontend/   React interface and browser-side API calls
├── backend/    Express routes, controllers, and data access
└── README.md   operating notes for the complete system
```

The browser never connects directly to MongoDB. Requests move through the Express service, which owns validation and persistence through Mongoose.

## Put it on your desk

### 1. API

```bash
cd backend
npm install
cp .env.example .env
```

Configure:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Then start the service:

```bash
npm start
```

### 2. Client

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
```

Point the client at the API:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start React:

```bash
npm start
```

## Delivery routes

| Layer | Good fit | Required setting |
|---|---|---|
| Frontend | Vercel or Netlify | `REACT_APP_API_URL` |
| Backend | Render or Railway | `PORT`, `MONGODB_URI` |
| Database | MongoDB Atlas | Database user and network access |

After deployment, update the frontend environment variable to the public API URL and confirm the server's CORS policy allows the production client origin.

## Pre-flight card

- Add, edit, list, and delete a test contact.
- Confirm empty and invalid fields return useful feedback.
- Keep secrets out of Git and deployment logs.
- Restrict MongoDB network access for production where practical.
- Verify the public API and client URLs use HTTPS.
- Test a fresh browser session before declaring a release ready.

## License

The project source is released under the [MIT License](./LICENSE). The conceptual product illustration is documentation artwork and is not presented as a screenshot of a deployed application.

---

<div align="center">

**Less searching. More staying in touch.**

</div>
