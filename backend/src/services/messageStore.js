import fs from 'fs/promises';
import path from 'path';
import { randomUUID } from 'crypto';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { Message } from '../models/Message.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const fallbackFile = path.resolve(__dirname, '../data/messages.json');

function normalizeMessage(payload) {
  return {
    name: payload.name?.trim(),
    email: payload.email?.trim().toLowerCase(),
    message: payload.message?.trim()
  };
}

export function validateMessage(payload) {
  const message = normalizeMessage(payload);

  if (!message.name || !message.email || !message.message) {
    return { valid: false, error: 'Name, email, and message are required.' };
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(message.email);

  if (!emailOk) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }

  return { valid: true, data: message };
}

async function saveToFile(message) {
  const raw = await fs.readFile(fallbackFile, 'utf-8');
  const current = JSON.parse(raw);
  const entry = {
    id: randomUUID(),
    ...message,
    createdAt: new Date().toISOString()
  };

  current.push(entry);
  await fs.writeFile(fallbackFile, JSON.stringify(current, null, 2));
  return entry;
}

async function listFromFile() {
  const raw = await fs.readFile(fallbackFile, 'utf-8');
  return JSON.parse(raw);
}

export async function createMessage(message) {
  if (mongoose.connection.readyState === 1) {
    return Message.create(message);
  }

  return saveToFile(message);
}

export async function listMessages() {
  if (mongoose.connection.readyState === 1) {
    return Message.find().sort({ createdAt: -1 }).lean();
  }

  return listFromFile();
}
