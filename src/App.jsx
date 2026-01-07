import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

function RetryToast({ onRetry }) {
  const [loading, setLoading] = useState(false);

  const handleRetry = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onRetry();
      toast.dismiss();
    }, 1500);
  };

  return (
    <div className="custom-toast">
      <p>Failed to save changes.</p>
      <button onClick={handleRetry} disabled={loading}>
        {loading ? "Retrying..." : "Retry"}
      </button>
    </div>
  );
}

function App() {
  const showCustomToast = () => {
    toast(<RetryToast onRetry={() => alert("Retry triggered")} />, {
      autoClose: false,
      closeButton: false,
    });
  };

  return (
    <div>
      <button onClick={showCustomToast}>Show Custom Toast</button>
      <ToastContainer />
    </div>
  );
}

export default App;
