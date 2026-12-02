import { getAllTools } from "@/lib/github";
import ToolsClient from "@/components/ToolsClient";

export const revalidate = 86400; // ISR: rebuild once a day (tools are generated nightly)

export default async function HomePage() {
  const data = await getAllTools();

  return (
    <ToolsClient
      tools={data.tools}
      lastUpdated={data.last_updated}
      totalTools={data.total_tools}
    />
  );
}
