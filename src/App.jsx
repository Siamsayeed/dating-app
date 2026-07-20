import { useState } from "react";

import Welcome from "./components/Welcome";
import Proposal from "./components/Proposal";
import Success from "./components/Success";
import Calendar from "./components/Calendar";
import TimePicker from "./components/TimePicker";
import PlacePicker from "./components/PlacePicker";
import Confirmation from "./components/Confirmation";
import ThankYou from "./components/ThankYou";

function App() {
  const [screen, setScreen] = useState("welcome");

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");

  return (
    <>
      {screen === "welcome" && (
        <Welcome onContinue={() => setScreen("proposal")} />
      )}

      {screen === "proposal" && (
        <Proposal onYes={() => setScreen("success")} />
      )}

      {screen === "success" && (
        <Success onNext={() => setScreen("calendar")} />
      )}

      {screen === "calendar" && (
        <Calendar
          onNext={(selectedDate) => {
            setDate(selectedDate);
            setScreen("time");
          }}
        />
      )}

      {screen === "time" && (
        <TimePicker
          onNext={(selectedTime) => {
            setTime(selectedTime);
            setScreen("place");
          }}
        />
      )}

      {screen === "place" && (
        <PlacePicker
          onNext={(selectedPlace) => {
            setPlace(selectedPlace);
            setScreen("confirmation");
          }}
        />
      )}

      {screen === "confirmation" && (
        <Confirmation
          date={date}
          time={time}
          place={place}
          onNext={() => setScreen("thankyou")}
        />
      )}

      {screen === "thankyou" && (
        <ThankYou onNext={() => setScreen("welcome")} />
      )}
    </>
  );
}

export default App;