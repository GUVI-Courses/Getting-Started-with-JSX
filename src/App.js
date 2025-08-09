import { useState } from "react";
import GInput from "../components/GInput";
import GButton from "../components/GButton";
import "./styles.css";

export default function App() {
  const [userText, setUserText] = useState("");

  const onHandleUserInput = (event) => {
    const text = event.target.value;
    setUserText(text);
  };

  const gInputProps1 = {
    type: "text",
    placeholder: "Enter username",
    onChange: onHandleUserInput,
    style: {
      borderRadius: "10px",
      border: "none",
      background: "blue",
      padding: "12px",
      color: "white",
    },
  };

  const gInputProps2 = {
    type: "text",
    placeholder: "Enter username",
    onChange: onHandleUserInput,
    style: {
      borderRadius: "10px",
      border: "none",
      background: "red",
      padding: "12px",
      color: "white",
    },
  };

  return (
    <div className="">
      <main>GUVI: JSX Course</main>
      {userText === "" ? "Start Typing" : userText}
      <br />
      <GInput {...gInputProps1} />
      <GInput {...gInputProps2} />
      <br />
      <GButton label="Click Me" />
    </div>
  );
}
