import Navbar from "@/components/ui/Navbar";
import Landing from "@/components/sections/Landing";
import Company from "@/components/sections/Company";
import Opportunity from "@/components/sections/Opportunity";
import ThePlan from "@/components/sections/ThePlan";
import Timeline from "@/components/sections/Timeline";
import TheNumber from "@/components/sections/TheNumber";
import NextStep from "@/components/sections/NextStep";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Landing />
        <Company />
        <Opportunity />
        <ThePlan />
        <Timeline />
        <TheNumber />
        <NextStep />
      </main>
    </>
  );
}
