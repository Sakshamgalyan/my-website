import fs from "fs";
import path from "path";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

function ensureDirectoryExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function getMessages(): ContactMessage[] {
  try {
    ensureDirectoryExists();
    if (!fs.existsSync(MESSAGES_FILE)) {
      return [];
    }
    const content = fs.readFileSync(MESSAGES_FILE, "utf-8");
    return JSON.parse(content) as ContactMessage[];
  } catch (error) {
    console.error("Error reading messages file:", error);
    return [];
  }
}

export function addMessage(msg: { name: string; email: string; message: string }): ContactMessage {
  ensureDirectoryExists();
  const messages = getMessages();
  const newMessage: ContactMessage = {
    id: `msg_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    name: msg.name,
    email: msg.email,
    message: msg.message,
    createdAt: new Date().toISOString(),
  };

  messages.unshift(newMessage);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf-8");
  return newMessage;
}

export function deleteMessage(id: string): boolean {
  ensureDirectoryExists();
  const messages = getMessages();
  const filtered = messages.filter((m) => m.id !== id);
  if (filtered.length !== messages.length) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(filtered, null, 2), "utf-8");
    return true;
  }
  return false;
}
