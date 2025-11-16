import React, { useState } from "react";
import { IoClose } from "react-icons/io5";

const ContactUsModal = ({ open, onClose }) => {
  if (!open) return null;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Handle Send Button
  const handleSend = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields!");
      return;
    }

    // SUCCESS MESSAGE
    alert("Message sent successfully! We will contact you soon 😊");

    // CLEAR FIELDS
    setName("");
    setEmail("");
    setMessage("");

    // CLOSE MODAL
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded-xl w-[380px] relative shadow-lg">

        {/* Close Button */}
        <button
          className="absolute right-4 top-4 text-purple-600 text-2xl"
          onClick={onClose}
        >
          <IoClose />
        </button>

        <h2 className="text-2xl font-bold mb-6">Contact Us</h2>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded h-24 mb-4 resize-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={handleSend}
          className="bg-orange-500 w-full text-white p-3 rounded"
        >
          Send Message
        </button>

      </div>
    </div>
  );
};

export default ContactUsModal;
