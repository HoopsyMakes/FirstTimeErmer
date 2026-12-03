import "./App.css";
import { useEffect, useState, useRef } from "react";
// import Erm from "./assets/Erm.gif";
import CErm from "./assets/CErm.avif";
import { useTimer } from "react-timer-hook";
import tmi from "tmi.js";
import { Audio, play } from "./FirstTimeErmer";
function App() {
  const audio = useRef(null);
  const [count, setCount] = useState(0);
  const [fade, setFade] = useState("fadeIn");
  let time = new Date();
  time.setSeconds(time.getSeconds() + 10);
  const { restart } = useTimer({
    expiryTimestamp: time,
    autoStart: true,
    onExpire: () => {
      console.warn("onExpire called");
      setFade("fadeOut");
    },
  });

  useEffect(() => {
    let availible = true;
    let connectStarted = false;
    const client = new tmi.Client({
      channels: ["anny"],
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

    const handleMessage = (_channel, _tags, message, self) => {
      if (self) {
        return;
      }
      if (message.includes("Erm")) {
        setCount((previousNum) => previousNum + 1);
        localStorage.ermcount++;
        setFade("fadeIn");
        time = new Date(); // possible bottleneck
        time.setSeconds(time.getSeconds() + 10);
        restart(time);
      }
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

    const handleReset = () => {
      localStorage.ermcount = 0;
      setCount(0);
    };

    window.addEventListener("obsStreamingStarted", handleReset);

    client.on("message", handleMessage);
    // Debug
    client.on("disconnected", handleDisconnected);
    client.on("reconnect", handleReconnect);
    client.on("pong", handlePong);
    client.on("connected", handleConnected);

    queueMicrotask(() => {
      if (!availible) return;
      connectStarted = true;
      if (localStorage.ermcount) {
        setCount(Number(localStorage.ermcount));
      } else {
        localStorage.ermcount = 0;
      }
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
      <Audio audio={audio} />
      <p className={fade}>
        <img
          src={CErm}
          alt="Erm"
          onClick={() => {
            setCount(0);
            localStorage.ermcount = 0;
          }}
        ></img>{" "}
        {count}
      </p>
    </>
  );
}

export default App;
