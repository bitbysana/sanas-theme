const list = [
  ["amal", "Amal Rahimi", "Product lead", "Lisbon"],
  ["bilal", "Bilal Haddad", "Backend engineer", "Amman"],
  ["clara", "Clara Moreau", "Brand designer", "Lyon"],
  ["dev", "Dev Kapoor", "Data analyst", "Pune"],
  ["elif", "Elif Aydin", "Marketing manager", "Izmir"],
  ["farah", "Farah Siddiqui", "Customer success", "Lahore"],
  ["george", "George Lindqvist", "Finance", "Malmo"],
  ["hana", "Hana Sato", "Frontend engineer", "Osaka"],
  ["idris", "Idris Bello", "Operations", "Abuja"],
  ["june", "June Whitaker", "Chief of staff", "Leeds"],
  ["kofi", "Kofi Mensah", "Sales", "Accra"],
  ["lina", "Lina Castro", "Researcher", "Bogota"],
];

export const people = list.map(([id, name, role, city]) => ({
  id,
  name,
  role,
  city,
  email: `${id}@example.com`,
}));

export const who = Object.fromEntries(people.map((person) => [person.id, person]));

export const me = who.amal;
