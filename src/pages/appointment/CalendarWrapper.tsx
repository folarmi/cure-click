/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import {
  useCallback,
  // useLayoutEffect,
  useRef,
  useState,
} from "react";
import { CalendarFormValues, CalendarView } from "../../utils/types";
import { useGetDoctorAvailableSessions } from "../../lib/apiCalls";
import { Loader } from "../../components/ui/Loader";

import { CalendarIcon } from "@radix-ui/react-icons";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { DoctorDashboardHeader } from "../../components/ui/DoctorDashboardHeader";
import { AppointmentTab } from "../../components/atoms/AppointmentTab";
import { endOfWeek, format, getDay, parse, startOfWeek } from "date-fns";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { enUS } from "date-fns/locale/en-US";
import { TabSwitcher } from "../../components/atoms/TabSwitcher";
import { calendarSwitch } from "../../utils/data";
import rightArrow from "../../assets/icons/rightArrow.svg";
import leftArrow from "../../assets/icons/leftArrow.svg";
import { Button } from "@radix-ui/themes";
import Modal from "../../components/ui/Modal";
import { CreateSchedule } from "../../components/modals/CreateSchedule";
import { RootState } from "../../lib/store";
import { useAppSelector } from "../../lib/hook";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales,
});

type TimeSlotWrapperProps = {
  children?: React.ReactNode;
  value?: Date;
  resource?: any;
};

const CalendarWrapper = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [calendarView, setCalendarView] = useState<CalendarView>("week");
  const [createAvailability, setCreateAvailability] = useState(false);
  const { publicId } = useAppSelector((state: RootState) => state.auth);

  const toggleAvailabilityModal = () => {
    setCreateAvailability(!createAvailability);
  };

  const {
    data: doctorAvailableSessions,
    isLoading: doctorAvailableSessionsIsLoading,
  } = useGetDoctorAvailableSessions(publicId);

  const { getValues } = useForm<CalendarFormValues>({
    defaultValues: {},
  });

  const getValuesRef = useRef(getValues);
  getValuesRef.current = getValues;

  const handleNavigate = (direction: "PREV" | "NEXT") => {
    let newDate;

    switch (calendarView) {
      case "month":
        newDate = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth() + (direction === "PREV" ? -1 : 1)
        );
        break;

      case "week":
        newDate = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          currentDate.getDate() + (direction === "PREV" ? -7 : 7)
        );
        break;

      case "day":
        newDate = new Date(
          currentDate.getFullYear(),
          currentDate.getMonth(),
          currentDate.getDate() + (direction === "PREV" ? -1 : 1)
        );
        break;

      default:
        newDate = currentDate;
    }

    setCurrentDate(newDate);
  };

  // This gets the total number of sessions per day and is used in the renderDateCell function
  const sessionsPerDay = doctorAvailableSessions?.data?.dateTimes.reduce(
    (acc: Record<string, number>, dt: string | number | Date) => {
      const dateKey = format(new Date(dt), "yyyy-MM-dd");
      acc[dateKey] = (acc[dateKey] || 0) + 1;
      return acc;
    },
    {}
  );

  const renderDateCell = (date: Date) => {
    const key = format(date, "yyyy-MM-dd");
    const sessionCount = sessionsPerDay?.[key] ?? 0;
    const isZero = sessionCount === 0;
    const isCurrentMonth =
      date?.getMonth() === currentDate.getMonth() &&
      date?.getFullYear() === currentDate.getFullYear();
    const isMonthView = calendarView === "month";
    const isWeekView = calendarView === "week";
    const isDayView = calendarView === "day";

    return (
      <div
        className={`
        h-full w-full 
        ${isMonthView ? "flex flex-col items-end justify-center" : ""}
        ${isWeekView ? "flex flex-col items-end justify-end" : ""}
        ${isDayView ? "flex items-center justify-center" : ""}
        cursor-pointer
        border-b border-r border-[#dcdcdc]
        ${!isCurrentMonth && isMonthView ? "bg-[#F3F3F3]" : ""}
      `}
        onClick={() => {
          toggleAvailabilityModal();
          setSelectedDate(date);
        }}
      >
        {/* Week View - Date + Day */}
        {isWeekView && (
          <div className="mr-2">
            <div className="font-normal text-2xl text-gray_13 text-right">
              {format(date, "d")}
            </div>
            <div className="text-base text-gray_13">{format(date, "EEEE")}</div>
          </div>
        )}

        {/* Month View - Session Count */}
        {isMonthView && (
          <div
            className={`flex flex-wrap items-center border border-soft_200 rounded-md px-2 py-1 mr-2 mt-2 ${
              !isCurrentMonth ? "opacity-70" : ""
            }`}
          >
            <div
              className={`w-2 h-2 rounded-full mr-1 ${
                isZero ? "bg-red-500" : "bg-green-500"
              }`}
            />
            <span className="text-xs text-sub_500 font-medium inter ">
              {sessionCount} Session{sessionCount > 1 ? "s" : ""}
            </span>
          </div>
        )}

        {/* Day View - Optional content can go here */}
      </div>
    );
  };

  function getDayStyles(date: Date, currentVisibleDate: Date) {
    const isSameMonth =
      date.getMonth() === currentVisibleDate.getMonth() &&
      date.getFullYear() === currentVisibleDate.getFullYear();

    if (!isSameMonth) {
      // Filler dates from previous or next month
      return {
        // className: "bg-gray-100 text-gray-400",
        // style: {
        //   backgroundColor: "#F3F3F3", // A slightly different shade
        // },
      };
    }

    const today = new Date();
    const isBeforeToday =
      date < new Date(today.getFullYear(), today.getMonth(), today.getDate());

    if (isBeforeToday) {
      return {
        className: "text-gray-400",
      };
    }

    return {
      className: "text-gray-800",
    };
  }

  const eventStyleGetter = () => {
    const isMonthView = calendarView === "month";

    return {
      style: {
        // backgroundColor: isMonthView ? "transparent" : "#4CAF50",
        backgroundColor: isMonthView ? "transparent" : "red",
        border: "none",
        color: isMonthView ? "transparent" : "#065f46",
        borderRadius: isMonthView ? "0" : "0",
        padding: isMonthView ? "0" : "2px 8px",
        boxShadow: isMonthView ? "none" : undefined,
        height: isMonthView ? "4px" : "auto",
        minHeight: isMonthView ? "4px" : undefined,
      },
    };
  };

  // Create a custom TimeSlotWrapper to highlight busy times

  const handleSelectEvent = useCallback(
    (event: any) => window.alert(event.title),
    []
  );

  // Responsible for the bg-color for available days

  const TimeSlotWrapper: React.FC<TimeSlotWrapperProps> = ({
    children,
    value,
  }) => {
    // Ensure we have a valid time slot value
    if (!value) return <div className="rbc-time-slot">{children}</div>;

    // Check if any 1-hour session includes this time slot
    const hasSession = events?.some((event: { start: any }) => {
      const eventStart = event?.start;
      const eventEnd = new Date(eventStart?.getTime() + 60 * 60 * 1000); // Exactly 1 hour later
      // Is this time slot within any event's 1-hour block?
      return value >= eventStart && value < eventEnd;
    });

    // const handleClick = (e: React.MouseEvent) => {
    //   e.preventDefault(); // Add this
    //   e.stopPropagation();
    //   console.log("TimeSlot clicked", value);
    //   if (value) {
    //     toggleAvailabilityModal();
    //     setSelectedDate(value);
    //   }
    // };

    const handleClick = (e: React.MouseEvent) => {
      console.log("Click handler called", value, e);
    };

    return (
      <div
        className="rbc-time-slot"
        onClick={handleClick}
        // onClick={() => console.log("test")}
        style={{
          backgroundColor: hasSession
            ? "rgba(76, 175, 80, 0.1)"
            : "transparent",
          position: "relative",
        }}
      >
        {children}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1,
            pointerEvents: "none", // Lets clicks pass through to calendar's handler
          }}
        />
      </div>
    );
  };

  // This removes the custom header from RBC and allows me style the header
  // on the week view, my custom style is coming from the week view of renderDateCell
  const CustomHeader = () => {
    // Return empty fragment to completely disable headers
    return <></>;
  };

  const CustomEvent = () => {
    return null; // Completely removes event rendering
  };

  // creates event on
  const events = doctorAvailableSessions?.data?.dateTimes?.map(
    (i: string, index: number) => {
      const start = new Date(i);
      const end = new Date(start.getTime() + 60 * 60 * 1000); // 1 hour duration

      return {
        id: index + 1,
        // title: `Session ${index + 1}`, // Replace with real title if needed
        start,
        end,
      };
    }
  );

  const [myEvents, setEvents] = useState(events);

  const handleSelectSlot = useCallback(
    ({ start, end }) => {
      const title = window.prompt("New Event name");
      if (title) {
        setEvents((prev) => [...prev, { start, end, title }]);
      }
    },
    [setEvents]
  );

  // Time gutter for weekly view
  const formats = {
    timeGutterFormat: (date: Date, culture?: string, localizer?: any) => {
      const minutes = date.getMinutes();
      // Only show label for full hours (0 minutes)
      return minutes === 0 ? localizer.format(date, "ha", culture) : "";
    },
  };

  return (
    <>
      {doctorAvailableSessionsIsLoading ? (
        <Loader />
      ) : (
        <DashboardLayout ifHeader={false}>
          <DoctorDashboardHeader
            name="Appointments"
            Icon={CalendarIcon}
            ifBreadCrumb
            routeName="Appointments"
          />
          <div className="mx-12">
            <AppointmentTab />

            <div className="my-8 flex items-center justify-between">
              <TabSwitcher
                active={calendarView}
                items={calendarSwitch}
                onChange={setCalendarView}
              />

              <Button
                size="3"
                onClick={toggleAvailabilityModal}
                className=" bg-grass_9 font-medium text-base cursor-pointer"
              >
                Create Availability Schedule
              </Button>
            </div>

            <div className="bg-white min-h-screen">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-x-8">
                  <img src={leftArrow} onClick={() => handleNavigate("PREV")} />

                  <h2 className="text-2xl font-bold">
                    {calendarView === "month"
                      ? format(currentDate, "MMMM yyyy")
                      : calendarView === "week"
                      ? `${format(
                          startOfWeek(currentDate),
                          "MMM d"
                        )} - ${format(endOfWeek(currentDate), "MMM d, yyyy")}`
                      : format(currentDate, "MMMM d, yyyy")}{" "}
                  </h2>

                  <img
                    src={rightArrow}
                    onClick={() => handleNavigate("NEXT")}
                  />
                </div>

                <input
                  type="text"
                  placeholder="Search for appointment..."
                  className="w-[349px] px-4 py-2 border border-gray-300 rounded-md text-sm"
                />
              </div>

              <div className="h-[800px]">
                <Calendar
                  localizer={localizer}
                  date={currentDate}
                  onNavigate={setCurrentDate}
                  // events={events}
                  views={["month", "week", "day"]}
                  onView={(view: any) => setCalendarView(view)}
                  defaultView="month"
                  view={calendarView}
                  onSelectEvent={handleSelectEvent}
                  onSelectSlot={handleSelectSlot}
                  toolbar={false}
                  eventPropGetter={eventStyleGetter}
                  components={{
                    dateCellWrapper: ({ value }) => renderDateCell(value),
                    header: CustomHeader,
                    event: CustomEvent,
                    timeSlotWrapper: TimeSlotWrapper,
                  }}
                  // formats={{
                  //   timeGutterFormat: "ha",

                  // }}
                  dayPropGetter={(date) => getDayStyles(date, currentDate)}
                  formats={formats}
                  // min={new Date(0, 0, 0, 8, 0, 0)} // 8:00 AM start time
                  // max={new Date(0, 0, 0, 20, 0, 0)} // 8:00 PM end time
                  step={30} // This sets the 30-minute intervals
                  timeslots={2} // This divides each hour into 2 slots (30 minutes each)
                />
              </div>
            </div>
          </div>

          <Modal
            show={createAvailability}
            toggleModal={toggleAvailabilityModal}
          >
            <div className="p-4">
              <CreateSchedule
                selectedDate={selectedDate}
                toggleAvailabilityModal={toggleAvailabilityModal}
              />
            </div>
          </Modal>
        </DashboardLayout>
      )}
    </>
  );
};

export { CalendarWrapper };
