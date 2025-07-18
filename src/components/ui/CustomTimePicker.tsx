/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";

function CustomTimePicker() {
  const [time, setTime] = useState("10:00");

  const handleTimeChange = (newTime: any) => {
    setTime(newTime);
    console.log("Selected time:", newTime);
  };

  return (
    <div style={{ padding: "20px" }}>
      <div>
        <TimePicker
          onChange={handleTimeChange}
          value={time}
          disableClock={false} // Hide the clock popup if you prefer
          format="h:mm a" // 12-hour format with AM/PM
          // clearIcon={null}
          // clockIcon={null}
        />
      </div>
      <div style={{ marginTop: "20px" }}>
        Selected Time: <strong>{time || "Not selected"}</strong>
      </div>
    </div>
  );
}

export { CustomTimePicker };
