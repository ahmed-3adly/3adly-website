export type PersonKind = "Teachers" | "Offices" | "Help";

export interface Person {
  id: string;
  name: string;
  kind: PersonKind;
  job: string;
  buildingId: string;
  room: string;
  hours: string;
  phone: string;
}

export const PERSON_KINDS: PersonKind[] = ["Teachers", "Offices", "Help"];

export const PEOPLE: Person[] = [
  { id: "hala", name: "Dr. Hala Fawzy", kind: "Teachers", job: "Design studio 3", buildingId: "studios", room: "D220", hours: "Free now, until 13:00", phone: "2220" },
  { id: "karim", name: "Dr. Karim Adel", kind: "Teachers", job: "Building physics", buildingId: "labs", room: "S031", hours: "Free Sunday, 10:00", phone: "3031" },
  { id: "mona", name: "Dr. Mona Shafik", kind: "Teachers", job: "History of Cairo", buildingId: "studios", room: "D112", hours: "Free Monday, 12:00", phone: "2112" },
  { id: "samir", name: "Samir Nabil", kind: "Offices", job: "Student housing", buildingId: "gate", room: "Office 4", hours: "09:00 to 15:00", phone: "1004" },
  { id: "dina", name: "Dina Rashad", kind: "Offices", job: "Fees and payments", buildingId: "gate", room: "Office 2", hours: "09:00 to 14:00", phone: "1002" },
  { id: "amira", name: "Dr. Amira Lotfy", kind: "Teachers", job: "Structures 2", buildingId: "studios", room: "D210", hours: "Free Tuesday, 11:00", phone: "2210" },
  { id: "bassem", name: "Bassem Fouad", kind: "Help", job: "Computers and Wi-Fi", buildingId: "library", room: "Computers", hours: "08:00 to 20:00", phone: "4010" },
  { id: "farida", name: "Farida Helmy", kind: "Offices", job: "Study abroad", buildingId: "gate", room: "Office 4", hours: "10:00 to 14:00", phone: "1014" },
  { id: "ghada", name: "Ghada Sabry", kind: "Help", job: "Library desk", buildingId: "library", room: "Help desk", hours: "09:00 to 22:00", phone: "4000" },
  { id: "hossam", name: "Dr. Hossam Zayed", kind: "Teachers", job: "City planning", buildingId: "studios", room: "D218", hours: "Free Sunday, 13:00", phone: "2218" },
  { id: "ibrahim", name: "Ibrahim Taha", kind: "Help", job: "Lost and found", buildingId: "gate", room: "Security", hours: "Always open", phone: "1000" },
  { id: "lamia", name: "Dr. Lamia Osman", kind: "Teachers", job: "Light and color", buildingId: "labs", room: "S114", hours: "Free Wednesday, 10:00", phone: "3114" },
  { id: "nadia", name: "Nadia Galal", kind: "Offices", job: "Student records", buildingId: "gate", room: "Office 1", hours: "09:00 to 14:00", phone: "1001" },
  { id: "rania", name: "Dr. Rania Sobhy", kind: "Help", job: "Clinic doctor", buildingId: "clinic", room: "Doctor 1", hours: "Sunday, 13:00 to 17:00", phone: "5001" },
  { id: "sherif", name: "Sherif Magdy", kind: "Offices", job: "Buses", buildingId: "gate", room: "Bus hall", hours: "06:00 to 20:30", phone: "1020" },
  { id: "tamer", name: "Dr. Tamer Wahba", kind: "Teachers", job: "Drawing by hand", buildingId: "studios", room: "D104", hours: "Free Monday, 09:00", phone: "2104" },
  { id: "walid", name: "Walid Hamdy", kind: "Help", job: "Bike workshop", buildingId: "sports", room: "Desk", hours: "08:00 to 18:00", phone: "6001" },
  { id: "yasmin", name: "Yasmin Refaat", kind: "Offices", job: "Career center", buildingId: "library", room: "Silent hall", hours: "10:00 to 15:00", phone: "4200" },
];

const TITLE = /^Dr\. /;
/** Contacts are sorted by first name, and “Dr.” does not count. */
export const getLetter = (name: string) => name.replace(TITLE, "").charAt(0);
export const getInitials = (name: string) => name.replace(TITLE, "").split(" ").map((part) => part.charAt(0)).join("").slice(0, 2);
export const toEmail = (name: string) => `${name.replace(TITLE, "").toLowerCase().replace(" ", ".")}@campus.example`;
export const getPerson = (id: string) => PEOPLE.find((person) => person.id === id) ?? PEOPLE[0];
