import React, { useState } from "react";

const Checkout = ({ cart = [], onClose, onPaymentSuccess }) => {
  const [method, setMethod] = useState("UPI");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Payment details
  const [upiId, setUpiId] = useState("");
  const [bank, setBank] = useState("HDFC");
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvv: "" });
  const [codAddress, setCodAddress] = useState("");

  // Validation
  const validate = () => {
    if (method === "UPI" && !/^[\w.-]+@[\w.-]+$/.test(upiId)) {
      return "Enter a valid UPI ID (example: name@bank)";
    }
    if (method === "Card") {
      if (!/^[0-9]{12,19}$/.test(card.number)) return "Invalid card number";
      if (!card.name) return "Enter cardholder name";
      if (!/^[0-9]{2}\/([0-9]{2})$/.test(card.exp))
        return "Invalid expiry (use MM/YY)";
      if (!/^[0-9]{3,4}$/.test(card.cvv)) return "Invalid CVV";
    }
    if (method === "COD" && codAddress.length < 5)
      return "Enter a valid delivery address";
    return "";
  };

  // Pay button action
  const handlePay = () => {
    const validationMessage = validate();
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setProcessing(true);

    setTimeout(() => {
      setProcessing(false);
      const receipt = `${method}-REC-${Date.now()}`;
      onPaymentSuccess(receipt);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-lg">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Checkout</h2>
          <button className="text-xl" onClick={onClose}>✖</button>
        </div>

        {/* Payment Method Buttons */}
        <div>
          <h3 className="font-medium mb-2">Choose Payment Method</h3>
          <div className="flex gap-2 flex-wrap">
            {["UPI", "NetBanking", "Card", "COD"].map((m) => (
              <button
                key={m}
                onClick={() => setMethod(m)}
                className={`px-4 py-2 border rounded 
                  ${method === m ? "bg-pink-500 text-white" : ""}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Payment Fields */}
        <div className="bg-gray-100 p-4 rounded mt-4">
          {method === "UPI" && (
            <input
              className="w-full p-2 border rounded"
              placeholder="name@bank"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
            />
          )}

          {method === "NetBanking" && (
            <select
              className="w-full p-2 border rounded"
              value={bank}
              onChange={(e) => setBank(e.target.value)}
            >
              <option>HDFC</option>
              <option>ICICI</option>
              <option>SBI</option>
              <option>Axis Bank</option>
            </select>
          )}

          {method === "Card" && (
            <div className="space-y-2">
              <input
                className="w-full p-2 border rounded"
                placeholder="Card Number"
                value={card.number}
                onChange={(e) =>
                  setCard({ ...card, number: e.target.value })
                }
              />
              <input
                className="w-full p-2 border rounded"
                placeholder="Name on Card"
                value={card.name}
                onChange={(e) =>
                  setCard({ ...card, name: e.target.value })
                }
              />
              <div className="flex gap-2">
                <input
                  className="w-1/2 p-2 border rounded"
                  placeholder="MM/YY"
                  value={card.exp}
                  onChange={(e) =>
                    setCard({ ...card, exp: e.target.value })
                  }
                />
                <input
                  className="w-1/2 p-2 border rounded"
                  placeholder="CVV"
                  value={card.cvv}
                  onChange={(e) =>
                    setCard({ ...card, cvv: e.target.value })
                  }
                />
              </div>
            </div>
          )}

          {method === "COD" && (
            <textarea
              className="w-full p-2 border rounded"
              placeholder="Full delivery address"
              value={codAddress}
              onChange={(e) => setCodAddress(e.target.value)}
            />
          )}
        </div>

        {/* Error message */}
        {error && <p className="text-red-600 mt-2">{error}</p>}

        {/* Pay Button */}
        <button
          className={`w-full py-2 mt-4 rounded text-white ${
            processing ? "bg-gray-400" : "bg-green-600"
          }`}
          onClick={handlePay}
          disabled={processing}
        >
          {processing ? "Processing..." : `Pay ₹${total}`}
        </button>
      </div>
    </div>
  );
};

export default Checkout;
