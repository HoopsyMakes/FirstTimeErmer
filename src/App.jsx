import "./App.css";
// import ermSound from "./assets/MyErm.mp3";
import { useEffect, useRef, useState } from "react";
import Erm from "./assets/Erm.gif";

import tmi from "tmi.js";
function App() {
  const [count, setCount] = useState(0);
  // const audio = useRef(null);

  // const play = async () => {
  //   const element = audio.current;
  //   if (!element) return;
  //
  //   try {
  //     element.currentTime = 0;
  //     await element.play();
  //     console.log("Audio playback started");
  //   } catch (error) {
  //     console.error("Audio playback failed:", error);
  //   }
  // };

  useEffect(() => {
    let availible = true;
    let connectStarted = false;
    const client = new tmi.Client({
      channels: ["hoopsymakes"],
      options: {
        skipMembership: true,
        messagesLogLevel: "error", // logs into chat, I haven't found the way to do this without level of error
      },
      connection: {
        reconnect: false,
        reconnectInterval: 5000, // Milliseconds
        reconnectDecay: 2, // Multiplier for reconnect interval, applies every reconnect.
        maxReconnectInterval: 60000,
        maxReconnectAttempts: 5,
      },
    });
    const connect = client.connect.bind(client);
    client.connect = () => (availible ? connect() : Promise.resolve());

    const handleMessage = (channel, tags, message, self) => {
      if (self) {
        return;
      }
      if (message.toLocaleLowerCase().trim().includes("erm")) {
        setCount((previousNum) => previousNum + 1);
      }
      // if (!tags["first-msg"]) {
      //   return;
      // }
      // if (!message.toLocaleLowerCase().includes("erm")) {
      //   return;
      // }
      // play();
    };

    const handleDisconnected = (reason) => {
      console.log("TMI disconnected:", reason);
    };

    const handleReconnect = () => {
      console.log("TMI reconnected");
    };

    const handlePong = (reason) => {
      console.log("PONG", reason);
    };

    const handleConnected = (address, port) => {
      console.log(`Connected TMI: ${address}:${port}`);
    };

    client.on("message", handleMessage);
    // Debug
    client.on("disconnected", handleDisconnected);
    client.on("reconnect", handleReconnect);
    client.on("pong", handlePong);
    client.on("connected", handleConnected);

    queueMicrotask(() => {
      if (!availible) return;
      connectStarted = true;
      client.connect().catch((error) => {
        if (availible) {
          console.error("TMI connection failed:", error);
        }
      });
    });
    return () => {
      availible = false;

      client.off("message", handleMessage);
      // Debug
      client.off("disconnected", handleDisconnected);
      client.off("reconnect", handleReconnect);
      client.off("pong", handlePong);
      client.off("connected", handleConnected);

      if (connectStarted) {
        client.disconnect().catch((error) => {
          console.error("Disconnect error: " + error);
        });
      }
    };
  }, []);
  return (
    <>
      {/* <audio ref={audio} src={ermSound} preload="auto" /> */}
      <p style={{ fontSize: 48 }}>
        <img src={Erm} style={{ width: 64, height: 64 }} alt="Erm"></img>{" "}
        {"Count: "}
        {count}
      </p>
    </>
  );
}

export default App;
