import { Snowflake } from "lucide-react";

export function ChristmasDecor() {
  return (
    <div className="christmas-snowfall" aria-hidden="true">
      <Snowflake className="christmas-snowflake christmas-snowflake-one" size={15} strokeWidth={1.2} />
      <Snowflake className="christmas-snowflake christmas-snowflake-two" size={12} strokeWidth={1.2} />
      <Snowflake className="christmas-snowflake christmas-snowflake-three" size={18} strokeWidth={1.2} />
      <Snowflake className="christmas-snowflake christmas-snowflake-four" size={13} strokeWidth={1.2} />
      <Snowflake className="christmas-snowflake christmas-snowflake-five" size={16} strokeWidth={1.2} />
    </div>
  );
}
