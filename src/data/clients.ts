export type Client = {
  name: string;
  sector: string;
  type: "Client" | "Partner";
  since: string;
};

export const clients: Client[] = [
  { name: "Aperture Capital", sector: "Financial services", type: "Client", since: "2024" },
  { name: "Marea Hotels", sector: "Hospitality", type: "Client", since: "2023" },
  { name: "Northwind", sector: "Architecture", type: "Client", since: "2024" },
  { name: "Fieldnote", sector: "Technology", type: "Client", since: "2022" },
  { name: "Solis Energy", sector: "Climate", type: "Client", since: "2022" },
  { name: "Forma", sector: "Fashion", type: "Client", since: "2024" },
  { name: "Cadence Health", sector: "Healthcare", type: "Client", since: "2023" },
  { name: "Orbit Museum", sector: "Culture", type: "Client", since: "2021" },
  { name: "Halden", sector: "Manufacturing", type: "Client", since: "2019" },
  { name: "Kinship", sector: "Social impact", type: "Client", since: "2022" },
  { name: "Atelier Nord", sector: "Furniture", type: "Client", since: "2020" },
  { name: "Common Ground", sector: "Civic", type: "Client", since: "2021" },
  { name: "Vantage", sector: "Professional services", type: "Client", since: "2018" },
  { name: "Onda", sector: "Food & drink", type: "Client", since: "2023" },
  { name: "Meridian", sector: "Education", type: "Client", since: "2020" },
  { name: "Lumen", sector: "Lighting", type: "Client", since: "2017" },
  { name: "Studio Wren", sector: "Design", type: "Partner", since: "2019" },
  { name: "Openfield", sector: "Engineering", type: "Partner", since: "2021" },
  { name: "Paper & Pixel", sector: "Print production", type: "Partner", since: "2016" },
  { name: "Northstar Type", sector: "Typography", type: "Partner", since: "2020" },
  { name: "Good Measure", sector: "Research", type: "Partner", since: "2022" },
  { name: "Mono Sound", sector: "Sound design", type: "Partner", since: "2023" },
  { name: "Fieldwork Photo", sector: "Photography", type: "Partner", since: "2018" },
  { name: "Common Thread", sector: "PR", type: "Partner", since: "2021" },
];

export const clientNames = clients.filter((client) => client.type === "Client");
export const partners = clients.filter((client) => client.type === "Partner");
