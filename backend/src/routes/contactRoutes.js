import express from 'express';
import { createMessage, listMessages, validateMessage } from '../services/messageStore.js';

const router = express.Router();

router.get('/messages', async (_request, response) => {
  try {
    const messages = await listMessages();
    response.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    response.status(500).json({ success: false, message: error.message || 'Unable to fetch messages.' });
  }
});

router.post('/messages', async (request, response) => {
  const validation = validateMessage(request.body);

  if (!validation.valid) {
    return response.status(400).json({ success: false, message: validation.error });
  }

  try {
    const savedMessage = await createMessage(validation.data);

    return response.status(201).json({
      success: true,
      message: 'Message received successfully.',
      data: savedMessage
    });
  } catch (error) {
    return response.status(500).json({
      success: false,
      message: error.message || 'Unable to store message.'
    });
  }
});

export default router;
