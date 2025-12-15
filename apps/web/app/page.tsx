"use client";

import { useState } from "react";
import { useSocket } from "../contexts/SocketProvider";

export default function Page() {
  const [msg, setMsg] = useState<string>("");

  const { sendMessage, allMsgs } = useSocket();
  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (msg === "") return;
    sendMessage(msg);
    setMsg("");
  };
  return (
    <div>
      <div>
        <h1>all messages will appear here</h1>
        {allMsgs.map((msg, key) => {
          return <li key={key}>{msg}</li>;
        })}
      </div>
      <div>
        <form action="">
          <input
            type="text"
            placeholder="Message..."
            onChange={(e) => setMsg(e.target.value)}
            value={msg}
          />
          <button onClick={handleSubmit}>Send</button>
        </form>
      </div>
    </div>
  );
}
