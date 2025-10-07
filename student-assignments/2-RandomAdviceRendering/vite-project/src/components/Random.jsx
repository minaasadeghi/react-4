import React, { useState, useEffect } from "react";

function RandomAdvice() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(false);

  const getAdvice = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://api.adviceslip.com/advice");
      const data = await response.json();
      setAdvice(data.slip.advice);
    } catch (error) {
      console.error("error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAdvice(); 
  }, []);

  return (
    <div>
      <button onClick={getAdvice}>getRandomAdvice</button>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {advice && <li>{advice}</li>}
        </ul>
      )}
    </div>
  );
}

export default RandomAdvice;