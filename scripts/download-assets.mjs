import { mkdir, writeFile } from "node:fs/promises";

const root = new URL("../public/images/", import.meta.url);

const assets = [
  // Project covers
  { file: "work/aperture.jpg", id: "photo-1558655146-9f40138edfeb", w: 1600, h: 1100 },
  { file: "work/marea.jpg", id: "photo-1414235077428-338989a2e8c0", w: 1600, h: 1100 },
  { file: "work/northwind.jpg", id: "photo-1487958449943-2429e8be8625", w: 1600, h: 1100 },
  { file: "work/fieldnote.jpg", id: "photo-1551288049-bebda4e38f71", w: 1600, h: 1100 },
  { file: "work/solis.jpg", id: "photo-1509391366360-2e959784a276", w: 1600, h: 1100 },
  { file: "work/forma.jpg", id: "photo-1445205170230-053b83016050", w: 1600, h: 1100 },
  { file: "work/cadence.jpg", id: "photo-1576091160399-112ba8d25d1d", w: 1600, h: 1100 },
  { file: "work/orbit.jpg", id: "photo-1561214115-f2f134cc4912", w: 1600, h: 1100 },
  // Studio and culture
  { file: "studio/team.jpg", id: "photo-1522071820081-009f0129c71c", w: 1600, h: 1100 },
  { file: "studio/workspace.jpg", id: "photo-1497366754035-f200968a6e72", w: 1600, h: 1100 },
  { file: "studio/collaboration.jpg", id: "photo-1521737711867-e3b97375f902", w: 1600, h: 1100 },
  { file: "studio/workshop.jpg", id: "photo-1556761175-b413da4baf72", w: 1600, h: 1100 },
  { file: "studio/desk.jpg", id: "photo-1487014679447-9f8336841d58", w: 1600, h: 1100 },
  { file: "studio/abstract.jpg", id: "photo-1614850523459-c2f4c699c52e", w: 1600, h: 1100 },
  // Journal
  { file: "journal/strategy.jpg", id: "photo-1454165804606-c3d57bc86b40", w: 1400, h: 950 },
  { file: "journal/design.jpg", id: "photo-1553877522-43269d4ea984", w: 1400, h: 950 },
  { file: "journal/craft.jpg", id: "photo-1523726491678-bf852e717f6a", w: 1400, h: 950 },
  { file: "journal/workshop.jpg", id: "photo-1552664730-d307ca884978", w: 1400, h: 950 },
  // Team portraits
  { file: "team/amara.jpg", id: "photo-1494790108377-be9c29b29330", w: 900, h: 1100, crop: "faces" },
  { file: "team/jonas.jpg", id: "photo-1500648767791-00dcc994a43e", w: 900, h: 1100, crop: "faces" },
  { file: "team/ines.jpg", id: "photo-1534528741775-53994a69daeb", w: 900, h: 1100, crop: "faces" },
  { file: "team/theo.jpg", id: "photo-1506794778202-cad84cf45f1d", w: 900, h: 1100, crop: "faces" },
  { file: "team/priya.jpg", id: "photo-1517841905240-472988babdf9", w: 900, h: 1100, crop: "faces" },
  { file: "team/marcus.jpg", id: "photo-1507003211169-0a1dd7228f2d", w: 900, h: 1100, crop: "faces" },
  { file: "team/sofia.jpg", id: "photo-1524504388940-b1c1722653e1", w: 900, h: 1100, crop: "faces" },
  { file: "team/elliot.jpg", id: "photo-1519085360753-af0119f7cbe7", w: 900, h: 1100, crop: "faces" },
];

const results = await Promise.allSettled(
  assets.map(async (asset) => {
    const target = new URL(asset.file, root);
    await mkdir(new URL("./", target), { recursive: true });
    const url = `https://images.unsplash.com/${asset.id}?fm=jpg&fit=crop&w=${asset.w}&h=${asset.h}${asset.crop ? `&crop=${asset.crop}` : ""}&q=82`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${asset.file}: ${response.status}`);
    const buffer = Buffer.from(await response.arrayBuffer());
    await writeFile(target, buffer);
    return `${asset.file} (${Math.round(buffer.length / 1024)} KB)`;
  }),
);

for (const result of results) {
  if (result.status === "fulfilled") console.log(`✓ ${result.value}`);
  else console.error(`✗ ${result.reason}`);
}
