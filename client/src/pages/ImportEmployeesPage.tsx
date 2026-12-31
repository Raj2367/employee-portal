import { SimplePage } from "./SimplePage";
export function ImportEmployeesPage() {
  return (
    <SimplePage
      title="Import Employees"
      description="Upload an Excel or CSV file to add employee records."
      action="Choose File"
    />
  );
}
