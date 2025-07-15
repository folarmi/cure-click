import { useForm } from "react-hook-form";
import {
  useEffect,
  // useLayoutEffect,
  useRef,
  useState,
} from "react";
import { CalendarFormValues, CalendarView } from "../../utils/types";
import {
  useGetDoctorAvailableSessions,
  useGetDoctorProfile,
} from "../../lib/apiCalls";
import { Loader } from "../../components/ui/Loader";
import { transformScheduleToFormDefaults } from "../../utils/util";

import { CalendarIcon } from "@radix-ui/react-icons";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { DoctorDashboardHeader } from "../../components/ui/DoctorDashboardHeader";
import { AppointmentTab } from "../../components/atoms/AppointmentTab";
import { format, getDay, parse, startOfWeek } from "date-fns";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import { enUS } from "date-fns/locale/en-US";
import { TabSwitcher } from "../../components/atoms/TabSwitcher";
import { calendarSwitch } from "../../utils/data";
import rightArrow from "../../assets/icons/rightArrow.svg";
import leftArrow from "../../assets/icons/leftArrow.svg";
import { Button } from "@radix-ui/themes";
import Modal from "../../components/ui/Modal";
import { CreateSchedule } from "../../components/modals/CreateSchedule";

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

const sessionsPerDay: Record<string, number> = {
  "2025-08-06": 0,
};

function getDateKey(date: Date): string {
  return date.toISOString().split("T")[0];
}

const CalendarWrapper = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 7)); // August 2025
  const [calendarView, setCalendarView] = useState<CalendarView>("month");
  const [createAvailability, setCreateAvailability] = useState(true);

  const { data: doctorProfile, isLoading: doctorProfileIsLoading } =
    useGetDoctorProfile();
  const {
    data: doctorAvailableSessions,
    isLoading: doctorAvailableSessionsIsLoading,
  } = useGetDoctorAvailableSessions(doctorProfile?.data?.publicId);

  const { getValues, reset } = useForm<CalendarFormValues>({
    defaultValues: transformScheduleToFormDefaults(
      doctorAvailableSessions?.data?.sessions ?? []
    ),
  });

  const getValuesRef = useRef(getValues);
  getValuesRef.current = getValues;

  useEffect(() => {
    if (doctorAvailableSessions?.data) {
      // Assuming doctorAvailableSessions.data is the raw data from the backend
      const transformedData = transformScheduleToFormDefaults(
        doctorAvailableSessions.data
      );

      // Reset the form values after transforming the data
      reset(transformedData);
    }
  }, [doctorAvailableSessions?.data, reset]);

  const handleNavigate = (direction: "PREV" | "NEXT") => {
    const newDate =
      direction === "PREV"
        ? new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
        : new Date(currentDate.getFullYear(), currentDate.getMonth() + 1);
    setCurrentDate(newDate);
  };

  const renderDateCell = (date: Date) => {
    const key = getDateKey(date);
    const sessionCount = sessionsPerDay[key] ?? 73;
    const isZero = sessionCount === 0;

    return (
      <div
        className="h-full w-full flex flex-col items-end justify-center cursor-pointer  border-b border-r border-[#dcdcdc]"
        onClick={() =>
          alert(`${sessionCount} sessions on ${format(date, "PPP")}`)
        }
      >
        <div className="flex items-center border border-soft_200 rounded-md px-2 py-1 mr-2">
          <div
            className={`w-2 h-2 rounded-full mr-1 ${
              isZero ? "bg-red-500" : "bg-green-500"
            }`}
          />
          <span className="text-xs text-sub_500 font-medium inter">
            {sessionCount} Sessions
          </span>
        </div>
      </div>
    );
  };

  const toggleAvailabilityModal = () => {
    setCreateAvailability(!createAvailability);
  };

  function getDayStyles(date: Date, currentVisibleDate: Date) {
    const isSameMonth =
      date.getMonth() === currentVisibleDate.getMonth() &&
      date.getFullYear() === currentVisibleDate.getFullYear();

    if (!isSameMonth) {
      // Filler dates from previous or next month
      return {
        className: "bg-gray-100 text-gray-400",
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

  return (
    <>
      {doctorAvailableSessionsIsLoading || doctorProfileIsLoading ? (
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
                    {format(currentDate, "MMMM yyyy")}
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

              <div className="h-[700px]">
                <Calendar
                  localizer={localizer}
                  date={currentDate}
                  onNavigate={setCurrentDate}
                  events={[]} // No events, just placeholders
                  views={["month", "week", "day"]}
                  onView={(view: CalendarView) => setCalendarView(view)}
                  defaultView="month"
                  view={calendarView}
                  toolbar={false}
                  components={{
                    dateCellWrapper: ({ value }) => renderDateCell(value),
                  }}
                  dayPropGetter={(date) => getDayStyles(date, currentDate)}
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
