/* eslint-disable @typescript-eslint/no-explicit-any */
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

import {
  addDays,
  addWeeks,
  isValid,
  parseISO,
  // setHours,
  // setMinutes,
} from "date-fns";
import { format, parse, startOfWeek, getDay } from "date-fns";

import { Appointment, ScheduleItem } from "./types";
import { enUS } from "date-fns/locale/en-US";
import { dateFnsLocalizer } from "react-big-calendar";

const locales = {
  "en-US": enUS,
};

export const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

type AvailabilityData = {
  dayOfTheWeek: string;
  availableTimes: number;
};

type DayStatus = {
  id: number;
  name: string;
  filled: boolean;
};

interface ScheduleData {
  sessions: ScheduleItem[];
  recurring: boolean;
  date: string;
}

export const dayNameToIndex: Record<string, number> = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6,
};

export const transformToCalendarEvents = (scheduleData: ScheduleData) => {
  let startDate = new Date();
  try {
    if (scheduleData?.date) {
      const parsed = parseISO(scheduleData?.date);
      if (isValid(parsed)) startDate = parsed;
    }
  } catch (e) {
    console.warn("Invalid date format, using current date instead", e);
  }

  const { sessions = [], recurring = false } = scheduleData;

  const events: {
    id: string;
    title: string;
    start: Date;
    end: Date;
    resource: ScheduleItem;
  }[] = [];

  if (recurring) {
    // Handle recurring schedule - generate events for 1 year
    const weeksToGenerate = 52;

    for (let week = 0; week < weeksToGenerate; week++) {
      // Always start from SUNDAY of each week
      const rawWeekStart = addWeeks(startDate, week);
      const sundayStart = addDays(rawWeekStart, -rawWeekStart.getDay());
      // const weekStart = addWeeks(startDate, week);

      sessions.forEach((session) => {
        if (session?.localTimes?.length > 0 && session?.available) {
          const dayIndex = dayNameToIndex[session?.dayOfTheWeek];
          const eventDate = addDays(sundayStart, dayIndex);

          // Sort times to ensure earliest is first
          const sortedTimes = [...session.localTimes].sort();
          const firstTime = sortedTimes[0];
          const lastTime = sortedTimes[sortedTimes.length - 1];

          const [startHours, startMinutes] = firstTime.split(":").map(Number);
          const [endHours, endMinutes] = lastTime.split(":").map(Number);

          const startDateTime = new Date(
            eventDate.getFullYear(),
            eventDate.getMonth(),
            eventDate.getDate(),
            startHours,
            startMinutes
          );

          const endDateTime = new Date(
            eventDate.getFullYear(),
            eventDate.getMonth(),
            eventDate.getDate(),
            endHours,
            endMinutes
          );
          // Add 1 hour to the end time
          endDateTime?.setHours(endDateTime.getHours() + 1);

          events.push({
            id: `${session.publicId}-${week}`,
            // title: `${session?.availableTimes} Available (${session?.localTimes?.length} slots)`,
            title: ``,
            start: startDateTime,
            end: endDateTime,
            resource: session,
          });
        }
      });
    }
  } else {
    // Handle non-recurring schedule - just generate for the current week
    sessions.forEach((session) => {
      if (session?.localTimes.length > 0 && session?.available) {
        const scheduleDate = new Date(scheduleData?.date);
        const scheduleWeekStart = new Date(scheduleDate);
        scheduleWeekStart.setDate(
          scheduleDate.getDate() - scheduleDate.getDay()
        ); // Sunday of that week

        const dayIndex = dayNameToIndex[session?.dayOfTheWeek];
        const eventDate = addDays(scheduleWeekStart, dayIndex);

        // Sort times to ensure earliest is first
        const sortedTimes = [...session.localTimes].sort();
        const firstTime = sortedTimes[0];
        const lastTime = sortedTimes[sortedTimes.length - 1];

        const [startHours, startMinutes] = firstTime.split(":").map(Number);
        const [endHours, endMinutes] = lastTime.split(":").map(Number);

        const startDateTime = new Date(
          eventDate.getFullYear(),
          eventDate.getMonth(),
          eventDate.getDate(),
          startHours,
          startMinutes
        );

        const endDateTime = new Date(
          eventDate.getFullYear(),
          eventDate.getMonth(),
          eventDate.getDate(),
          endHours,
          endMinutes
        );
        // Add 1 hour to the end time
        endDateTime?.setHours(endDateTime.getHours() + 1);

        events.push({
          id: `${session.publicId}`,
          // title: `${session?.availableTimes} Available (${session?.localTimes?.length} slots)`,
          title: ``,
          start: startDateTime,
          end: endDateTime,
          resource: session,
        });
      }
    });
  }

  return events;
};

export const getDayWithSuffix = (day: number) => {
  if (day > 3 && day < 21) return `${day}th`;
  switch (day % 10) {
    case 1:
      return `${day}st`;
    case 2:
      return `${day}nd`;
    case 3:
      return `${day}rd`;
    default:
      return `${day}th`;
  }
};

export const transformAvailabilityToDays = (
  availability: AvailabilityData[]
): DayStatus[] => {
  const dayOrder = [
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ];

  return dayOrder?.map((day, index) => {
    const match = availability?.find((d) => d?.dayOfTheWeek === day);

    return {
      id: index + 1,
      name: day[0], // First letter only
      filled: match ? match?.availableTimes > 0 : false,
    };
  });
};

export const getTotalAvailableTimes = (weeklyData: any[]): number => {
  return weeklyData?.reduce(
    (total: any, day: { availableTimes: any }) =>
      total + (day.availableTimes || 0),
    0
  );
};

export const sortUpcomingAppointments = (
  data: Appointment[]
): Appointment[] => {
  const currentDateTime = new Date();

  // return data
  //   ?.filter((app) => app?.appointmentStatus === "UPCOMING"
  // )
  return data
    ?.filter((app) => {
      // Check if status is UPCOMING AND date/time is in the future
      const isUpcoming = app?.appointmentStatus === "UPCOMING";
      if (!isUpcoming) return false;

      const appointmentDateTime = new Date(
        `${app?.appointmentDate}T${app?.appointmentTime}`
      );
      return appointmentDateTime > currentDateTime; // Only keep future appointments
    })
    .sort((a, b) => {
      const dateTimeA = new Date(`${a.appointmentDate}T${a.appointmentTime}`);
      const dateTimeB = new Date(`${b.appointmentDate}T${b.appointmentTime}`);
      return dateTimeA.getTime() - dateTimeB.getTime();
    });
};

export const formatAppointmentTime = (date: string, time: string) => {
  const dateTime = dayjs(`${date}T${time}`);
  const formattedTime = dateTime?.format("hh:mmA"); // e.g. "11:30PM"
  const relative = dayjs()?.to(dateTime); // e.g. "in 30 minutes"

  return `${formattedTime} (${relative})`;
};

// utils/formatDate.ts

export function formatDateToReadableString(dateString: string): string {
  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }

  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "long" });
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}

// utils/formatTime.ts

export function formatTimeTo12Hour(timeString: string): string {
  const [hours, minutes] = timeString.split(":").map(Number);

  if (isNaN(hours) || isNaN(minutes)) {
    return "Invalid Time";
  }

  const date = new Date();
  date.setHours(hours, minutes);

  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function combineDateAndTimeToISO(
  isoDateString: string,
  timeString: string
): string | null {
  try {
    const date = parseISO(isoDateString);
    const dateOnly = format(date, "yyyy-MM-dd");

    // Try parsing 12-hour format first
    let dateTime = parse(
      `${dateOnly} ${timeString}`,
      "yyyy-MM-dd h:mm a",
      new Date()
    );

    // If invalid, try 24-hour format
    if (!isValid(dateTime)) {
      dateTime = parse(
        `${dateOnly} ${timeString}`,
        "yyyy-MM-dd HH:mm",
        new Date()
      );
    }

    // Final check
    if (!isValid(dateTime)) {
      console.error("Invalid time string:", timeString);
      return null;
    }

    return dateTime.toISOString();
  } catch (error) {
    console.error("Error combining date and time:", error);
    return null;
  }
}
