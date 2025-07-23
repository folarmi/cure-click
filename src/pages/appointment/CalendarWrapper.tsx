/* eslint-disable @typescript-eslint/no-explicit-any */
import { useForm } from "react-hook-form";
import React, {
  useCallback,
  useEffect,
  // useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  CalendarFormValues,
  CalendarView,
  getStatusBgClass,
} from "../../utils/types";
import { useGetData, useGetDoctorAvailableSessions } from "../../lib/apiCalls";
import { Loader } from "../../components/ui/Loader";
import { Tooltip } from "react-tooltip";
import { CalendarIcon } from "@radix-ui/react-icons";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { DoctorDashboardHeader } from "../../components/ui/DoctorDashboardHeader";
import { AppointmentTab } from "../../components/atoms/AppointmentTab";
import {
  endOfWeek,
  format,
  getDay,
  isSameDay,
  parse,
  startOfWeek,
} from "date-fns";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { enUS } from "date-fns/locale/en-US";
import { TabSwitcher } from "../../components/atoms/TabSwitcher";
import { calendarSwitch, convertToEvents, events } from "../../utils/data";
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
  const clickRef = useRef<number | null>(null);
  const { publicId } = useAppSelector((state: RootState) => state.auth);

  const toggleAvailabilityModal = () => {
    setCreateAvailability(!createAvailability);
  };

  const {
    data: doctorAvailableSessions,
    isLoading: doctorAvailableSessionsIsLoading,
  } = useGetDoctorAvailableSessions(publicId);
  const availableSessions = doctorAvailableSessions?.data?.dateTimes;

  const { data: appointmentsData } = useGetData({
    url: `appointment/api/appointments?doctor=${publicId}&page=0&size=200&sort=createdDate,desc`,
    queryKey: ["GetAllBookings"],
    enabled: !!publicId,
  });

  const { getValues } = useForm<CalendarFormValues>({
    defaultValues: {},
  });
  console.log(
    convertToEvents(availableSessions, appointmentsData?.data?.content)
  );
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
  const sessionsPerDay = availableSessions?.reduce(
    (acc: Record<string, number>, sessionDate: string) => {
      const dateKey = format(new Date(sessionDate), "yyyy-MM-dd");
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
        backgroundColor: isMonthView ? "transparent" : "#4CAF50",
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

  const onSelectSlot = useCallback((slotInfo: any) => {
    window.clearTimeout(clickRef.current ?? undefined);
    clickRef.current = window.setTimeout(() => {
      setSelectedDate(slotInfo?.start);
      setCreateAvailability(true); // open modal
    }, 0);
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(clickRef.current ?? undefined);
    };
  }, []);

  const TimeSlotWrapper: React.FC<TimeSlotWrapperProps> = ({
    children,
    value,
  }) => {
    // ✅ Skip logic if it's a gutter cell
    const isTimeGutterSlot =
      React.isValidElement(children) &&
      typeof children.props.children === "string" &&
      /^\d{1,2}:\d{2}/.test(children.props.children);

    if (!value || isTimeGutterSlot) {
      return <div className="rbc-time-slot">{children}</div>;
    }

    const slotStart = new Date(value);
    const slotEnd = new Date(slotStart);
    slotEnd.setMinutes(slotStart.getMinutes() + 30); // Each slot is 30 minutes

    const matchingEvent = convertToEvents(
      availableSessions,
      appointmentsData?.data?.content
    )?.find((event) => {
      const eventStart = new Date(event.start);
      const eventEnd = new Date(
        event.end ?? eventStart.getTime() + 60 * 60 * 1000
      );

      return eventEnd > slotStart && eventStart < slotEnd;
    });

    const isToday = isSameDay(new Date(), slotStart) && true;

    const eventStart = matchingEvent ? new Date(matchingEvent.start) : null;
    const eventEnd = matchingEvent?.end
      ? new Date(matchingEvent.end)
      : eventStart
      ? new Date(eventStart.getTime() + 60 * 60 * 1000)
      : null;

    const isStartOfBooking =
      eventStart &&
      eventStart.getTime() >= slotStart.getTime() &&
      eventStart.getTime() < slotEnd.getTime();

    // Calculate the percentage fill for the current slot based on overlap
    let partialHighlightStyle = {};

    if (matchingEvent && eventStart && eventEnd) {
      const overlapStart = new Date(
        Math.max(eventStart.getTime(), slotStart.getTime())
      );
      const overlapEnd = new Date(
        Math.min(eventEnd.getTime(), slotEnd.getTime())
      );

      const overlapMinutes =
        (overlapEnd.getTime() - overlapStart.getTime()) / (1000 * 60);
      const topOffset =
        ((overlapStart.getTime() - slotStart.getTime()) / (1000 * 60) / 30) *
        100;

      partialHighlightStyle = {
        position: "absolute",
        top: `${topOffset}%`,
        height: `${(overlapMinutes / 30) * 100}%`,
        left: 0,
        right: 0,
        backgroundColor:
          isToday && matchingEvent?.isBooked
            ? "rgba(0, 143, 10, 0.3)" // heavy green – booking today
            : matchingEvent?.isBooked
            ? "rgba(0, 153, 0, 0.09)" // green with card – booked slot
            : "rgba(0, 153, 0, 0.09)", // light green – available slot
        zIndex: 1,
        borderRadius: "4px",
      };
    }

    return (
      <div
        className="rbc-time-slot group relative bg-white"
        // onClick={handleClick}
      >
        {/* {isBooked && <div style={partialHighlightStyle} />} */}
        {<div style={partialHighlightStyle} />}
        {children}

        {matchingEvent?.isBooked && isStartOfBooking && (
          <>
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ zIndex: 3 }}
              data-tooltip-id={`tooltip-${value.toISOString()}`}
            >
              <div className="flex items-center gap-1 bg-white px-2 py-[1px] truncate max-w-[90%] border border-soft_200 rounded-md">
                <span
                  className={`w-[5px] h-[5px] rounded-full ${getStatusBgClass(
                    matchingEvent?.status
                  )}`}
                />
                <span className="text-sub_500 text-[10px] font-medium">
                  {matchingEvent?.title}
                </span>
              </div>
            </div>
            <Tooltip
              id={`tooltip-${value.toISOString()}`}
              place="top"
              content={`${matchingEvent?.title ?? "Booked"}${
                isToday ? " (Today)" : ""
              }`}
            />
          </>
        )}
      </div>
    );
  };

  // This removes the custom header from RBC and allows me style the header
  // on the week view, my custom style is coming from the week view of renderDateCell
  const CustomHeader = () => {
    // Return empty fragment to completely disable headers
    return <></>;
  };

  const CustomEvent = ({ event }: { event: any }) => {
    const eventStart = new Date(event.start);

    // Calculate exact positioning
    const startMinutes = eventStart.getHours() * 60 + eventStart.getMinutes();
    const top = `${(startMinutes / 1440) * 100}%`;
    const height = `${(60 / 1440) * 100}%`;

    return (
      <div
        className="rbc-custom-event" // Add this class
        style={{
          position: "absolute",
          top,
          height,
          left: "2%",
          right: "2%",
          backgroundColor: event.isBooked
            ? "rgba(76, 175, 80, 0.3)"
            : "rgba(76, 175, 80, 0.1)",
          border: "1px dashed rgba(76, 175, 80, 0.5)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      ></div>
    );
  };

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
                  events={events}
                  views={["month", "week", "day"]}
                  onView={(view: any) => setCalendarView(view)}
                  defaultView="month"
                  view={calendarView}
                  selectable="ignoreEvents"
                  longPressThreshold={0}
                  // onSelectSlot={handleSelectSlot} // slot click
                  onSelectSlot={onSelectSlot} // slot click
                  toolbar={false}
                  eventPropGetter={eventStyleGetter}
                  components={{
                    dateCellWrapper: ({ value }) => renderDateCell(value),
                    header: CustomHeader,
                    event: CustomEvent,
                    timeSlotWrapper: TimeSlotWrapper,
                    timeGutterWrapper: ({ children }: any) => (
                      <div style={{ position: "relative", height: "100%" }}>
                        {children}
                      </div>
                    ),
                  }}
                  dayPropGetter={(date) => getDayStyles(date, currentDate)}
                  formats={formats}
                  step={30} // This sets the 30-minute intervals
                  timeslots={2}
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
