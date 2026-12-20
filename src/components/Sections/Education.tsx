import React from "react";
import SessionBase, { SectionBase } from "./Base";

interface EducationEntry {
  date: string;
  qualification: string;
  institution: string;
  location: string;
}

const educationData: EducationEntry[] = [
  {
    date: "12/2023 – 02/2025",
    qualification: "Bachelor’s Degree, First-Class Honours, in Computing",
    institution: "University of Greenwich",
    location: "United Kingdom",
  },
  {
    date: "12/2017 – 05/2020",
    qualification: "Diploma in Electronic Communication and Engineering",
    institution: "Myanmar Institute of Information Technology",
    location: "Mandalay, Myanmar",
  },
];

const Education: React.FC<Pick<SectionBase, "id">> = ({ id }) => (
  <SessionBase id={id} title="Education">
    <div className="space-y-10">
      {educationData.map((entry) => (
        <div
          className="flex flex-col md:flex-row items-start gap-x-6 gap-y-2"
          key={entry.qualification}
        >
          <div className="md:w-30 shrink-0 text-muted-foreground">{entry.date}</div>
          <div className="grid gap-1">
            <h3 className="font-semibold">{entry.qualification}</h3>
            <span className="text-sm text-muted-foreground">
              {entry.institution} - {entry.location}
            </span>
          </div>
        </div>
      ))}
    </div>
  </SessionBase>
);

export default Education;
