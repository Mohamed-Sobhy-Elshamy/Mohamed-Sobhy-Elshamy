import { programs, schedule } from "@/data/classes";
import ClassesList from "@/components/ClassesList";
import ClassSchedule from "@/components/ClassSchedule";

export default function ClassesPage() {
  return (
    <div className="pt-20">
      <div className="bg-blue-700 text-white py-20 px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Classes & Schedule
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl text-blue-100">
          Discover our wide range of fitness programs and find a schedule that fits your lifestyle.
        </p>
      </div>
      
      <section id="programs">
        <ClassesList programs={programs} />
      </section>
      
      <section id="schedule">
        <ClassSchedule schedule={schedule} programs={programs} />
      </section>
    </div>
  );
}
