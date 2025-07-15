import clsx from "clsx";
import { capitalize } from "../../utils/util";
import { CalendarView } from "../../utils/types";

interface TabItem {
  id: string | number;
  name: string;
}

interface TabSwitcherProps {
  items: TabItem[];
  active: string;
  onChange: (name: CalendarView) => void;
}

const TabSwitcher = ({ active, items, onChange }: TabSwitcherProps) => {
  return (
    <section className="flex items-center bg-weak_100 w-fit rounded-[10px] py-1 px-5">
      {items.map(({ id, name }) => (
        <div
          key={id}
          className={clsx(
            "py-1 px-5 cursor-pointer rounded-md",
            active === name ? "bg-white shadow-switch-toggle-active" : ""
          )}
          onClick={() => onChange(name)}
        >
          <p
            className={`${
              active === name ? "text-main_900" : "text-sub_500"
            } text-sm font-medium`}
          >
            {capitalize(name)}
          </p>
        </div>
      ))}
    </section>
  );
};

export { TabSwitcher };
