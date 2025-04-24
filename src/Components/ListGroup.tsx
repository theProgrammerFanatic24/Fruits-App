import { useState } from "react";

interface ListFruitProps {
  items: string[];
  heading: string;
  onClickFruit: (item: string) => void;
}

const fruitStyles: { [key: string]: { color: string; emoji: string } } = {
  Pineapple: { color: "#FFE135", emoji: "🍍" },
  Banana: { color: "#FFF700", emoji: "🍌" },
  Orange: { color: "#FFA500", emoji: "🍊" },
  Mango: { color: "#FDBE02", emoji: "🥭" },
  Grape: { color: "#6f2da8", emoji: "🍇" },
};

function ListGroup({ items, heading, onClickFruit }: ListFruitProps) {
  const [clickedFruit, setClickedFruit] = useState("");
  const [buttonClickCount, setbuttonClickCount] = useState(0);

  const multipleClicks = (response: string) => {
    if (response === "yes") {
      setbuttonClickCount(0);
    } else {
      window.location.reload();
    }
  };

  const fruitColor = clickedFruit ? fruitStyles[clickedFruit]?.color : "#fef9f6";
  const fruitEmoji = clickedFruit ? fruitStyles[clickedFruit]?.emoji : "";

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: fruitColor,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: "60px",
        transition: "background-color 0.6s ease",
      }}
    >
      <h1 style={{ color: "#6b2b06", marginBottom: "10px" }}>{heading}</h1>
      <p style={{ fontSize: "18px", color: "#333" }}>
        Click the Button Below to Generate a Fruit :
      </p>

      <button
        style={{
          backgroundColor: "#ff6b6b",
          color: "white",
          padding: "12px 24px",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px",
          cursor: "pointer",
          margin: "20px 0",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        }}
        onClick={() => {
          const trackRandomFruit = Math.floor(Math.random() * items.length);
          const selectedFruit = items[trackRandomFruit];
          setClickedFruit(selectedFruit);
          onClickFruit(selectedFruit);
          setbuttonClickCount((prev) => prev + 1);
        }}
      >
        Click Me to Select a Fruit
      </button>

      {clickedFruit && (
        <div
          style={{
            backgroundColor: "white",
            border: "2px solid #ff6b6b",
            borderRadius: "10px",
            padding: "20px 30px",
            maxWidth: "400px",
            textAlign: "center",
            color: "#6b2b06",
            fontSize: "20px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2>
            Thank You! You Selected: {fruitEmoji} {clickedFruit}
          </h2>

          {buttonClickCount >= 5 && (
            <div style={{ marginTop: "20px" }}>
              <p style={{ fontWeight: "bold" }}>
                You've reached your limit. Continue?
              </p>
              <button
                style={{
                  backgroundColor: "#4caf50",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  marginRight: "10px",
                  cursor: "pointer",
                }}
                onClick={() => multipleClicks("yes")}
              >
                Yes
              </button>
              <button
                style={{
                  backgroundColor: "#d32f2f",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
                onClick={() => multipleClicks("no")}
              >
                No
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default ListGroup;
