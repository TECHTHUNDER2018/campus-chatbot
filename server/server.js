const express = require('express');
const cors = require('cors');
const dialogflow = require('@google-cloud/dialogflow');
const path = require('path');
const { v4: uuidv4 } = require('uuid'); // To generate unique session IDs

const app = express();

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- Dialogflow Configuration ---
// ========================== IMPORTANT ==========================
// 1. CHANGE THIS LINE: Replace 'YOUR_PROJECT_ID_HERE' with the actual Project ID
//    you copied from your Dialogflow agent's settings page in the Google Cloud Console.
// =============================================================
const PROJECT_ID = 'campusbot-msev'; 
const KEY_FILE_PATH = path.join(__dirname, 'config/google-credentials.json');

// Create a new session client
const sessionClient = new dialogflow.SessionsClient({
  projectId: PROJECT_ID,
  keyFilename: KEY_FILE_PATH,
});

// --- API Endpoints ---

// This handles chat messages sent to /api/chat
app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;
  // A unique identifier for the conversation
  const sessionId = uuidv4(); 
  const sessionPath = sessionClient.projectAgentSessionPath(PROJECT_ID, sessionId);

  // The text query request.
  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: userMessage,
        languageCode: 'en-US', // You can change this or detect it automatically
      },
    },
  };

  try {
    console.log(`Sending message to Dialogflow: "${userMessage}"`);

    // Send request and log result
    const responses = await sessionClient.detectIntent(request);
    const result = responses[0].queryResult;

    console.log(`Received response from Dialogflow: "${result.fulfillmentText}"`);

    // Send the bot's reply back to the React client
    res.json({ 
      reply: result.fulfillmentText 
    });

  } catch (error) {
    console.error('ERROR from Dialogflow:', error);
    res.status(500).json({
      reply: "Sorry, I'm having trouble connecting to my brain. Please try again later."
    });
  }
});

// --- Start the Server ---
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

