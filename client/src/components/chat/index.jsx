/* eslint-disable react/prop-types */
// import React from "react";

//* -------------------------------------------------------------------------- */
//*                                 Chat Engine                                */
//* -------------------------------------------------------------------------- */
import {
  useMultiChatLogic,
  MultiChatSocket,
  MultiChatWindow,
} from "react-chat-engine-advanced";

//* -------------------------------------------------------------------------- */
//*                                 Components                                 */
//* -------------------------------------------------------------------------- */
import Header from "@/components/customHeader";

//* -------------------------------------------------------------------------- */
//*                             customMessageForms                             */
//* -------------------------------------------------------------------------- */
import Ai from "@/components/customMessageForms/Ai";
import AiAssist from "@/components/customMessageForms/AiAssist";
import AiCode from "@/components/customMessageForms/AiCode";
import StandardMessageForm from "@/components/customMessageForms/StandardMessageForm";

//* -------------------------------------------------------------------------- */
//*                                    Chat                                    */
//* -------------------------------------------------------------------------- */
const Chat = ({ user, secret }) => {

  /* -------------------------------------------------------------------------- */
  /*                                  chatProps                                 */
  /* -------------------------------------------------------------------------- */
  const chatProps = useMultiChatLogic(
    import.meta.env.VITE_PROJECT_ID, // import from .env in Vite
    user,
    secret
  );

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <div style={{ flexBasis: "100%" }}>
      
      {/* -------------------------------------------------------------------------- */}
      {/*                                   Socket                                   */}
      {/* -------------------------------------------------------------------------- */}
      <MultiChatSocket {...chatProps} />

      {/* -------------------------------------------------------------------------- */}
      {/*                                Chat Options                                */}
      {/* -------------------------------------------------------------------------- */}
      <MultiChatWindow
        {...chatProps}
        style={{ height: "100vh" }}
        renderChatHeader={(chat) => <Header chat={chat} />}
        renderMessageForm={(props) => {

          if (chatProps.chat?.title.startsWith("AiChat_")) {
            return <Ai props={props} activeChat={chatProps.chat} />;
          }

          if (chatProps.chat?.title.startsWith("AiCode_")) {
            return <AiCode props={props} activeChat={chatProps.chat} />;
          }

          if (chatProps.chat?.title.startsWith("AiAssist_")) {
            return <AiAssist props={props} activeChat={chatProps.chat} />;
          }

          return (
            <StandardMessageForm props={props} activeChat={chatProps.chat} />
          );
          
        }}
      />
    </div>
  );
};

export default Chat;
