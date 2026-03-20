import "./App.css";

function App() {
  return (
    <>
      <div style={{ width: "100%", height: "100vh" }}>
        <iframe
          src="http://localhost:8085/player.html"
          title="Pixel Streaming Player"
          style={{
            width: "100%",
            height: "100%",
            border: "none",
          }}
          allow="autoplay; microphone; camera; fullscreen"
        />
      </div>
    </>
  );
}

export default App;
