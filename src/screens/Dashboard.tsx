import { format } from "date-fns";

export default function Dashboard() {
  const now = new Date();
  return (
    <div style={{ padding: 32 }}>
      <h1>Dashboard</h1>
      <p>Current time: {format(now, "PPpp")}</p>
      <p>Day of week: {format(now, "EEEE")}</p>
    </div>
  );
}
