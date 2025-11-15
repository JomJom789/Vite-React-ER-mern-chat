/* eslint-disable react/prop-types */
import /*React,*/ { useState } from "react";
// import PropTypes from 'prop-types';

//* -------------------------------------------------------------------------- */
//*                                    Icons                                   */
//* -------------------------------------------------------------------------- */
import {
  PaperAirplaneIcon,
  PaperClipIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";

import Dropzone from "react-dropzone";

//* -------------------------------------------------------------------------- */
//*                                MessageFormUI                               */
//* -------------------------------------------------------------------------- */
const MessageFormUI = ({
  setAttachment,
  message,
  handleChange,
  handleSubmit,
  appendText,
  handleKeyDown,
}) => {

  const [preview, setPreview] = useState("");

  /* -------------------------------------------------------------------------- */
  /*                                    View                                    */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="message-form-container">
      
      {/* -------------------------------------------------------------------------- */}
      {/*                        Preview: Image from Dropzone                        */}
      {/* -------------------------------------------------------------------------- */}
      {preview && (
        <div className="message-form-preview">
          <img
            alt="message-form-preview"
            className="message-form-preview-image"
            src={preview}
            onLoad={() => URL.revokeObjectURL(preview)}
          />
          <XMarkIcon
            className="message-form-icon-x"
            onClick={() => {
              setPreview("");
              setAttachment("");
            }}
          />
        </div>
      )}
      
      {/* -------------------------------------------------------------------------- */}
      {/*                                 Input Chat                                 */}
      {/* -------------------------------------------------------------------------- */}
      <div className="message-form">
        
        {/* -------------------------------- Send Text ------------------------------- */}
        <div className="message-form-input-container">
          
          <input
            className="message-form-input"
            type="text"
            value={message}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Send a message..."
          />

          {appendText && (
            <input
              className="message-form-assist"
              type="text"
              disabled="disabled"
              value={`${message} ${appendText}`}
            />
          )}

        </div>
        
        {/* ----------------------------- File Attachment ---------------------------- */}
        <div className="message-form-icons">

          {/* Attach Image */}
          <Dropzone
            acceptedFiles=".jpg,.jpeg,.png"
            multiple={false}
            noClick={true}
            onDrop={(acceptedFiles) => {
              setAttachment(acceptedFiles[0]);
              setPreview(URL.createObjectURL(acceptedFiles[0]));
            }}
          >
            {({ getRootProps, getInputProps, open }) => (
              <div {...getRootProps()}>
                <input {...getInputProps()} />
                <PaperClipIcon
                  className="message-form-icon-clip"
                  onClick={open}
                />
              </div>
            )}
          </Dropzone>

          <hr className="vertical-line" />
          
          {/* Submit */}
          <PaperAirplaneIcon
            className="message-form-icon-airplane"
            onClick={() => {
              setPreview("");
              handleSubmit();
            }}
          />

        </div>

      </div>

    </div>
  );
};

//* -------------------------------------------------------------------------- */
//*                          PropTypes: MessageFormUI                          */
//* -------------------------------------------------------------------------- */
// MessageFormUI.propTypes = {
//   setAttachment: PropTypes.func.isRequired,
//   message: PropTypes.func.isRequired,
//   handleChange: PropTypes.func.isRequired,
//   handleSubmit: PropTypes.func.isRequired,
//   appendText: PropTypes.func.isRequired,
//   handleKeyDown: PropTypes.func.isRequired,
// };

export default MessageFormUI;
