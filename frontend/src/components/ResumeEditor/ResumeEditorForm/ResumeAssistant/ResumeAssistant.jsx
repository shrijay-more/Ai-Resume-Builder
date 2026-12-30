import "./ResumeAssistant.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactMarkdown from "react-markdown";
import {
  Bot,
  CircleAlert,
  LoaderCircle,
  Minus,
  Save,
  Send,
  Trash2,
  X,
  ChevronUp,
} from "lucide-react";

const MAX_MESSAGE_LENGTH = 1000;

const suggestedQuestions = [
  "Review my resume and suggest improvements.",
  "What information is missing from my resume?",
  "Help me improve my project descriptions.",
];

// Render a completed or pending message consistently.
function ChatMessage({ message }) {
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={
        "resume-assistant-message-row " +
        (isAssistant ? "is-assistant" : "is-user")
      }
    >
      {isAssistant && (
        <div className="resume-assistant-avatar">
          <Bot size={18} aria-hidden="true" />
        </div>
      )}

      <div className="resume-assistant-bubble">
        <span className="resume-assistant-sr-only">
          {isAssistant ? "Assistant: " : "You: "}
        </span>

        {isAssistant ? (
          <div className="resume-assistant-markdown">
            <ReactMarkdown
              skipHtml
              allowedElements={[
                "p",
                "strong",
                "em",
                "ul",
                "ol",
                "li",
                "h1",
                "h2",
                "h3",
                "h4",
                "br",
                "code",
                "blockquote",
              ]}
              unwrapDisallowed
            >
              {message.content}
            </ReactMarkdown>
          </div>
        ) : (
          message.content
        )}
      </div>
    </div>
  );
}

// useResumeChat stores successful messages as user/assistant pairs.
// Appending the pending question gives it the same index when its reply arrives.
function getChatTurns(messages, pendingMessage) {
  const turns = [];

  for (let index = 0; index < messages.length; index += 2) {
    turns.push({
      question: messages[index],
      answer: messages[index + 1],
      isPending: false,
    });
  }

  if (pendingMessage) {
    turns.push({
      question: { role: "user", content: pendingMessage },
      answer: null,
      isPending: true,
    });
  }

  return turns;
}

function ResumeAssistant({
  view,
  onClose,
  onMinimize,
  onExpand,
  onSave,
  messages,
  pendingMessage,
  isSending,
  chatError,
  onSend,
  onClear,
  hasUnsavedChanges,
  isSaving,
  isBusy,
  isEditingTitle,
  saveError,
  canSend,
}) {
  const [draft, setDraft] = useState("");
  const messageListRef = useRef(null);
  const latestTurnRef = useRef(null);
  const titleRef = useRef(null);
  const expandButtonRef = useRef(null);
  const inputRef = useRef(null);

  // If unsaved changes remain after a save, do not unlock the chat.
  const showSaveGate =
    view === "save" ||
    (view === "open" &&
      hasUnsavedChanges &&
      messages.length === 0 &&
      !isSending);

  useEffect(() => {
    if (view === "open" || view === "save") {
      titleRef.current?.focus({ preventScroll: true });
    } else if (view === "minimized") {
      expandButtonRef.current?.focus({ preventScroll: true });
    }
  }, [view]);

  const turns = getChatTurns(messages, pendingMessage);
  const latestTurnIndex = turns.length - 1;

  useLayoutEffect(() => {
    if (view !== "open" || showSaveGate) return;

    const list = messageListRef.current;
    const latestTurn = latestTurnRef.current;

    if (!list) return;

    if (!latestTurn) {
      list.scrollTop = 0;
      return;
    }

    // Scroll only the message area, keeping the header and composer fixed.
    const paddingTop =
      Number.parseFloat(window.getComputedStyle(list).paddingTop) || 0;

    const targetTop =
      list.scrollTop +
      latestTurn.getBoundingClientRect().top -
      list.getBoundingClientRect().top -
      list.clientTop -
      paddingTop;

    list.scrollTop = Math.max(0, targetTop);

    // The latest turn index remains unchanged when the reply replaces
    // the pending indicator. Do not jump to the bottom of the new reply.
  }, [view, showSaveGate, latestTurnIndex]);

  const isSendDisabled =
    !canSend || isSending || !draft.trim();

  const handleSend = async () => {
    if (isSendDisabled) return;

    const submittedMessage = draft;
    const success = await onSend(submittedMessage);

    if (success) {
      setDraft((previous) =>
        previous === submittedMessage ? "" : previous,
      );
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    void handleSend();
  };

  const handleInputKeyDown = (event) => {
    if (event.nativeEvent.isComposing) return;

    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  const handleWindowKeyDown = (event) => {
    if (event.key === "Escape" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    }
  };

  const handleSuggestedQuestion = (question) => {
    setDraft(question);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    if (isSending) return;
    onClear();
    setDraft("");
  };

  if (view === "closed") return null;

  if (view === "minimized") {
    return createPortal(
      <div
        className="resume-assistant-minimized"
        onKeyDown={handleWindowKeyDown}
      >
        <button
          ref={expandButtonRef}
          type="button"
          className="resume-assistant-expand"
          onClick={onExpand}
          disabled={isBusy}
          aria-label="Expand AI Resume Assistant"
        >
          <Bot size={22} aria-hidden="true" />
          <span>Resume Assistant</span>
          {isSending ? (
            <LoaderCircle
              size={17}
              className="resume-assistant-spinner"
              aria-hidden="true"
            />
          ) : (
            <ChevronUp size={18} aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="resume-assistant-header-button"
          onClick={onClose}
          aria-label="Close AI Resume Assistant"
          title="Close assistant"
        >
          <X size={19} aria-hidden="true" />
        </button>
      </div>,
      document.body,
    );
  }

  return createPortal(
    <section
      className="resume-assistant"
      role="dialog"
      aria-modal="false"
      aria-labelledby="resume-assistant-title"
      onKeyDown={handleWindowKeyDown}
    >
      <header className="resume-assistant-header">
        <div className="resume-assistant-header-icon">
          <Bot size={24} aria-hidden="true" />
        </div>

        <h2
          id="resume-assistant-title"
          ref={titleRef}
          tabIndex={-1}
        >
          Resume Assistant
        </h2>

        <div className="resume-assistant-header-actions">
          {!showSaveGate && (
            <button
              type="button"
              className="resume-assistant-header-button"
              onClick={handleClear}
              disabled={isSending || messages.length === 0}
              aria-label="Clear conversation"
              title="Clear conversation"
            >
              <Trash2 size={18} aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            className="resume-assistant-header-button"
            onClick={onMinimize}
            aria-label="Minimize AI Resume Assistant"
            title="Minimize assistant"
          >
            <Minus size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="resume-assistant-header-button"
            onClick={onClose}
            aria-label="Close AI Resume Assistant"
            title="Close assistant"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      {showSaveGate ? (
        <div className="resume-assistant-gate">
          <div className="resume-assistant-gate-icon">
            <Save size={26} aria-hidden="true" />
          </div>

          <h3>
            {hasUnsavedChanges
              ? "Save your resume first"
              : "Resume is saved"}
          </h3>

          <p>
            {hasUnsavedChanges
              ? "Save your latest changes so the assistant can use your current resume."
              : "Open the assistant to get guidance based on your saved resume."}
          </p>

          {isEditingTitle && (
            <p className="resume-assistant-notice">
              Confirm or cancel your title edit before continuing.
            </p>
          )}

          {hasUnsavedChanges && saveError && !isSaving && (
            <p className="resume-assistant-error" role="alert">
              {saveError}
            </p>
          )}

          <button
            type="button"
            className="resume-assistant-primary-button"
            disabled={isBusy}
            onClick={onSave}
            aria-busy={isSaving}
          >
            {isSaving ? (
              <LoaderCircle
                size={17}
                className="resume-assistant-spinner"
                aria-hidden="true"
              />
            ) : (
              <Save size={17} aria-hidden="true" />
            )}
            <span>
              {isSaving
                ? "Saving..."
                : hasUnsavedChanges
                  ? "Save & Open Assistant"
                  : "Open Assistant"}
            </span>
          </button>

          <button
            type="button"
            className="resume-assistant-secondary-button"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <div
            className={
              "resume-assistant-status" +
              (hasUnsavedChanges || isBusy
                ? " resume-assistant-status-warning"
                : "")
            }
          >
            {hasUnsavedChanges ? (
              <div className="resume-assistant-save-row">
                <span>Save your changes before sending another message.</span>
                <button
                  type="button"
                  className="resume-assistant-save-button"
                  disabled={isBusy}
                  onClick={onSave}
                >
                  {isSaving ? "Saving..." : "Save resume"}
                </button>
              </div>
            ) : isEditingTitle ? (
              <p>Confirm or cancel your title edit before chatting.</p>
            ) : isBusy ? (
              <p>Wait for the current operation to finish.</p>
            ) : (
              <p>
                <span
                  className="resume-assistant-status-dot"
                  aria-hidden="true"
                />
                Using your latest saved resume
              </p>
            )}
          </div>

          {hasUnsavedChanges && saveError && !isSaving && (
            <p className="resume-assistant-error" role="alert">
              {saveError}
            </p>
          )}

          <div
            className="resume-assistant-messages"
            ref={messageListRef}
            role="log"
            aria-label="Chat conversation"
            aria-live="polite"
            aria-relevant="additions text"
          >
            <div className="resume-assistant-message-row is-assistant">
              <div className="resume-assistant-avatar">
                <Bot size={18} aria-hidden="true" />
              </div>
              <div className="resume-assistant-bubble">
                Hi! I can review your saved resume, suggest improvements,
                and help you fill in missing information.
              </div>
            </div>

            {messages.length === 0 && !isSending && (
              <div className="resume-assistant-suggestions">
                {suggestedQuestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    disabled={!canSend}
                    onClick={() => handleSuggestedQuestion(question)}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {turns.map((turn, index) => {
              const isLatest = index === latestTurnIndex;

              return (
                <div
                  key={index}
                  ref={isLatest ? latestTurnRef : undefined}
                  className={
                    "resume-assistant-turn" +
                    (isLatest ? " is-latest" : "")
                  }
                >
                  <ChatMessage message={turn.question} />

                  {turn.answer && <ChatMessage message={turn.answer} />}

                  {turn.isPending && isSending && (
                    <div className="resume-assistant-message-row is-assistant">
                      <div className="resume-assistant-avatar">
                        <Bot size={18} aria-hidden="true" />
                      </div>
                      <div className="resume-assistant-bubble resume-assistant-thinking">
                        <LoaderCircle
                          size={16}
                          className="resume-assistant-spinner"
                          aria-hidden="true"
                        />
                        <span>Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {chatError && (
            <div className="resume-assistant-error" role="alert">
              <CircleAlert size={16} aria-hidden="true" />
              <span>{chatError}</span>
            </div>
          )}

          <form
            className="resume-assistant-composer"
            onSubmit={handleSubmit}
          >
            <div className="resume-assistant-input-row">
              <textarea
                ref={inputRef}
                aria-label="Message AI Resume Assistant"
                placeholder="Ask about your resume..."
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                value={draft}
                disabled={!canSend || isSending}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleInputKeyDown}
              />

              <button
                type="submit"
                className="resume-assistant-send-button"
                disabled={isSendDisabled}
                aria-busy={isSending}
                aria-label="Send message"
                title="Send message"
              >
                {isSending ? (
                  <LoaderCircle
                    size={19}
                    className="resume-assistant-spinner"
                    aria-hidden="true"
                  />
                ) : (
                  <Send size={19} aria-hidden="true" />
                )}
              </button>
            </div>

            <p className="resume-assistant-composer-hint">
              Gemini uses saved resume details and recent chat. Verify suggestions.
            </p>
          </form>
        </>
      )}
    </section>,
    document.body,
  );
}

export default ResumeAssistant;
