import Landing from "@/components/sections/Landing";
import Company from "@/components/sections/Company";
import ThePlan from "@/components/sections/ThePlan";
import Timeline from "@/components/sections/Timeline";
import TheNumber from "@/components/sections/TheNumber";
import WhyMe from "@/components/sections/WhyMe";
import NextStep from "@/components/sections/NextStep";

export default function Page() {
  return (
    <main>
      <Landing />
      <Company />
      <ThePlan />
      <Timeline />
      <TheNumber />
      <WhyMe />
      <NextStep />
    </main>
  );
}
