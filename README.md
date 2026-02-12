Lead Capture System with Webhook Integration
--------------------------------------------
Project Overview
----------------
>>This is a full-stack Lead Capture Web Application built using the MERN stack.
>>Users submit their details through a form. The data is stored in MongoDB and at the same time sent to an external service using a webhook.
>>This project demonstrates frontend, backend, database, API handling, and real-time webhook communication.

Tech Stack Used
---------------
>React.js (Frontend)
>Node.js & Express.js (Backend)
>MongoDB (Database)
>Postman (API testing)
>Git & GitHub (Version control)
>webhook.site (Webhook testing)

..Setup Steps (Run Locally)
---------------------------
1) Clone the repository
2) git clone https://github.com/sivasaravanan904/lead_capture.git
3) cd lead-capture
4) Backend Setup
5) cd server
6) npm install
7) npm start
8) Server runs on: http://localhost:5000
9) frontend setup
10) cd client
11) npm install
12) npm start
13) Frontend runs on: http://localhost:3000

🔗 Webhook Integration Explanation

***A webhook is used to send real-time lead data to an external URL whenever a new lead is submitted.

Flow:
-----
>User fills the lead form in React frontend.
>Data is sent to Express backend API.
>Backend saves the lead into MongoDB.
>After saving, backend triggers a POST request to the webhook URL.
>Webhook.site receives and displays the payload.

Sample Payload Sent to Webhook------
JSON....
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "message": "Interested in your service"
}
This proves real-time server-to-server communication....

🧪 How to Test Webhook...
1.Go to: https://webhook.site
2.Copy your unique URL.
3.Paste it in .env as WEBHOOK_URL.
4.Submit the form from the frontend.
5.You will see the request appear in webhook.site.

👤 Author...
Siva S
