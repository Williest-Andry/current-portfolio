import { InteractiveTag } from "@/shared/ui/interactive-tag";

type EducationCoursesProps = {
  courses: string[];
};

export function EducationCourses({ courses }: EducationCoursesProps) {
  if (courses.length === 0) return null;

  return (
    <div>
      <h4 className="text-sm font-medium text-foreground sm:text-base">
        Cours clés
      </h4>
      <ul aria-label="Cours clés" className="mt-3 flex flex-wrap gap-2">
        {courses.map((course) => (
          <li key={course}>
            <InteractiveTag>{course}</InteractiveTag>
          </li>
        ))}
      </ul>
    </div>
  );
}
