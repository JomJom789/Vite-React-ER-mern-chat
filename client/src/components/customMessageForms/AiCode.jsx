/* eslint-disable react/prop-types */
import /*React,*/ { useState } from "react";
import { usePostAiCodeMutation } from "@/state/api";
import MessageFormUI from "./MessageFormUI";

//* -------------------------------------------------------------------------- */
//*                                   AiCode                                   */
//* -------------------------------------------------------------------------- */
const AiCode = ({ props, activeChat }) => {

  /* -------------------------------------------------------------------------- */
  /*                                    Hooks                                   */
  /* -------------------------------------------------------------------------- */
  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState("");
  const [triggerCode] = usePostAiCodeMutation();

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
    
    // * Send to Redux via Mutation
    triggerCode(form);

    /* -------------------------------------------------------------------------- */
    /*                        Clean Messages and Attachment                       */
    /* -------------------------------------------------------------------------- */
    setMessage("");
    setAttachment("");

  };

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <MessageFormUI
      setAttachment={setAttachment}
      message={message}
      handleChange={handleChange}
      handleSubmit={handleSubmit}
    />
  );
};

export default AiCode;
