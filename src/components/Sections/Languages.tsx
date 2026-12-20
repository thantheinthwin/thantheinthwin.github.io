import React from "react";
import SessionBase, { SectionBase } from "./Base";

interface Language {
  name: string;
  level: string;
}

const languages: Language[] = [
  { name: "English", level: "IELTS Band Score 7.5" },
  { name: "Burmese", level: "Native" },
  { name: "German", level: "A2" },
];

const Languages: React.FC<Pick<SectionBase, "id">> = ({ id }) => (
  <SessionBase id={id} title="Languages">
    <ul className="grid gap-2">
      {languages.map(({ name, level }) => (
        <li
          key={name}
          className="flex flex-col md:flex-row items-start gap-x-6"
        >
          <span className="md:w-30 shrink-0 font-semibold">{name}</span>
          <span className="text-sm text-muted-foreground md:leading-6">
            {level}
          </span>
        </li>
      ))}
    </ul>
  </SessionBase>
);

export default Languages;
