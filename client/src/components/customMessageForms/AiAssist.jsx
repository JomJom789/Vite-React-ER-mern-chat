/* eslint-disable react/prop-types */
import /*React,*/ { 
  useEffect, useState 
} from "react";
import { usePostAiAssistMutation } from "@/state/api";
import MessageFormUI from "./MessageFormUI";

//* -------------------------------------------------------------------------- */
//*                                 useDebounce                                */
//* -------------------------------------------------------------------------- */
function useDebounce(value, delay) {

  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {

    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };

  }, [value, delay]);

  return debouncedValue;

}

//* -------------------------------------------------------------------------- */
//*                                  AiAssist                                  */
//* -------------------------------------------------------------------------- */
const AiAssist = ({ props, activeChat }) => {

  /* -------------------------------------------------------------------------- */
  /*                                    Hooks                                   */
  /* -------------------------------------------------------------------------- */
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState("");
  const [triggerAssist, resultAssist] = usePostAiAssistMutation();
  const [appendText, setAppendText] = useState("");

  const handleChange = (e) => setMessage(e.target.value);

  /* -------------------------------------------------------------------------- */
  /*                                handleSubmit                                */
  /* -------------------------------------------------------------------------- */
  const handleSubmit = async () => {
    
    const date = new Date()
      .toISOString()
      .replace("T", " ")
      .replace("Z", `${Math.floor(Math.random() * 1000)}+00:00`);

    const at = attachment ? [{ blob: attachment, file: attachment.name }] : [];

    /* -------------------------------------------------------------------------- */
    /*                      form: Send to Redux Toolkit Query                     */
    /* -------------------------------------------------------------------------- */
    const form = {
      attachments: at,
      created: date,
      sender_username: props.username,
      text: message,
      activeChatId: activeChat.id,
    };

    // * Send to Chat Engine
    props.onSubmit(form);

    /* -------------------------------------------------------------------------- */
    /*                        Clean Messages and Attachment                       */
    /* -------------------------------------------------------------------------- */
    setMessage("");
    setAttachment("");

  };

  const debouncedValue = useDebounce(message, 1000);

  /* -------------------------------------------------------------------------- */
  /*                                  useEffect                                 */
  /* -------------------------------------------------------------------------- */
  useEffect(() => {
    if (debouncedValue) {
      const form = { text: message };
      triggerAssist(form);
    }
  }, [debouncedValue]); // eslint-disable-line

  /* -------------------------------------------------------------------------- */
  /*                                handleKeyDown                               */
  /* -------------------------------------------------------------------------- */
  const handleKeyDown = (e) => {
    // handle enter and tab
    if (e.keyCode === 9 || e.keyCode === 13) {
      e.preventDefault();
      setMessage(`${message} ${appendText}`);
    }
    setAppendText("");
  };

  /* -------------------------------------------------------------------------- */
  /*                                  useEffect                                 */
  /* -------------------------------------------------------------------------- */
  useEffect(() => {
    if (resultAssist.data?.text) {
      setAppendText(resultAssist.data?.text);
    }
  }, [resultAssist]); // eslint-disable-line

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <MessageFormUI
      setAttachment={setAttachment}
      message={message}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
      appendText={appendText}
      handleKeyDown={handleKeyDown}
    />
  );
};

export default AiAssist;
