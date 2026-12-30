import { useState, useRef, useEffect } from "react";
import API from "../../../services/api.js";

const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 8;
const MAX_HISTORY_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_LENGTH = 10000;

function prepareChatHistory(messages) {
  let history = messages
    .slice(-MAX_HISTORY_MESSAGES)
    .map((message) => ({
      role: message.role,
      content: message.content
        .slice(0, MAX_HISTORY_MESSAGE_LENGTH)
        .trim(),
    }));

  // Remove the oldest conversation pair if the history
  // exceeds the backend request limit.
  while (
    history.length > 0 &&
    JSON.stringify(history).length > MAX_HISTORY_LENGTH
  ) {
    history = history.slice(2);
  }

  return history;
}

function useResumeChat({ resumeId, canSend = false }) {
  const [messages, setMessages] = useState([]);
  const [pendingMessage, setPendingMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [chatError, setChatError] = useState("");

  const messagesRef = useRef([]);
  const activeRequestRef = useRef(null);

  useEffect(() => {
    return () => {
      const controller = activeRequestRef.current;

      activeRequestRef.current = null;

      controller?.abort();
    };
  }, []);

  const sendMessage = async (value) => {
    if (
      !resumeId ||
      !canSend ||
      activeRequestRef.current ||
      typeof value !== "string"
    ) {
      return false;
    }

    const message = value.trim();

    if (!message) {
      return false;
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      setChatError(
        `Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`,
      );

      return false;
    }

    const controller = new AbortController();

    activeRequestRef.current = controller;

    setIsSending(true);
    setChatError("");
    setPendingMessage(message);

    try {
      const history = prepareChatHistory(messagesRef.current);

      const response = await API.post(
        `/resumes/${resumeId}/chat`,
        {
          message,
          history,
        },
        {
          signal: controller.signal,
        },
      );

      if (activeRequestRef.current !== controller) {
        return false;
      }

      const reply = response.data?.data?.reply;

      if (typeof reply !== "string" || !reply.trim()) {
        setChatError(
          "The AI assistant did not return a response. Please try again.",
        );

        return false;
      }

      const updatedMessages = [
        ...messagesRef.current,
        {
          role: "user",
          content: message,
        },
        {
          role: "assistant",
          content: reply.trim(),
        },
      ];

      messagesRef.current = updatedMessages;
      setMessages(updatedMessages);

      return true;
    } catch (error) {
      if (
        controller.signal.aborted ||
        activeRequestRef.current !== controller
      ) {
        return false;
      }

      setChatError(
        error.response?.data?.message ||
          "Failed to get a response. Please try again.",
      );

      return false;
    } finally {
      if (activeRequestRef.current === controller) {
        activeRequestRef.current = null;

        setIsSending(false);
        setPendingMessage("");
      }
    }
  };

  const clearChat = () => {
    if (activeRequestRef.current) {
      return;
    }

    messagesRef.current = [];

    setMessages([]);
    setPendingMessage("");
    setChatError("");
  };

  return {
    messages,
    pendingMessage,
    isSending,
    chatError,
    sendMessage,
    clearChat,
  };
}

export default useResumeChat;