import { sectors } from "../lists.json";
const rows: [string, number[], string, string][] = [
  [
    "government",
    [2, 1, 4, 5],
    "Public services depend on records that can move between offices without losing their history.",
    "Trace a request from assisted entry at a local counter through departmental approval to a receipt the citizen can retrieve.",
  ],
  [
    "defence-public-safety",
    [1, 4, 3],
    "A public safety control room needs a common view of incidents across multiple communications channels.",
    "Separate restricted feeds from general alerts. Assign review rights and retention periods to each source before connecting a console.",
  ],
  [
    "banking",
    [4, 0, 5, 3],
    "A branch transaction depends on connectivity, identity services and the availability of a central record.",
    "Design a recovery rehearsal that reconciles queued transactions and confirms the state visible to customers.",
  ],
  [
    "transport-railways",
    [6, 1, 3, 7],
    "Station teams need to distinguish a single failed sensor from a wider communications outage.",
    "Group equipment by corridor and station, then route maintenance events to the responsible depot.",
  ],
  [
    "energy-utilities",
    [7, 6, 4],
    "A feeder outage can remove both power and visibility at a remote site.",
    "Buffer time-stamped readings locally and reconcile them after communications return.",
  ],
  [
    "healthcare",
    [0, 5, 4],
    "Clinical and administrative systems share infrastructure while serving different access needs.",
    "Map imaging storage, appointment workflows and staff access separately before planning a hospital network upgrade.",
  ],
  [
    "education",
    [1, 10, 2],
    "A digital campus needs enough capacity for the busiest examination window and support for shared devices.",
    "Model simultaneous logins by teaching block and plan assisted access and support coverage.",
  ],
  [
    "telecommunications",
    [1, 0, 4, 8],
    "Telecom operations bring together thousands of physical connections and a changing inventory of devices.",
    "Tie fibre routes to equipment records so an operations team can locate shared dependencies during maintenance.",
  ],
  [
    "manufacturing",
    [6, 8, 7, 9],
    "A plant upgrade has to fit the production calendar and the limits of existing equipment.",
    "Start with read-only telemetry on one line and validate the signal against operator records before wider integration.",
  ],
  [
    "smart-cities",
    [2, 6, 3, 7],
    "City operations need to coordinate services across departmental boundaries and changing street conditions.",
    "Link a geocoded incident to the relevant asset, work order and field confirmation.",
  ],
  [
    "enterprise",
    [0, 1, 5, 10, 9],
    "An enterprise estate evolves one lease, application and acquisition at a time.",
    "Map branch dependencies before migrating shared services. Include support ownership for the period when old and new systems coexist.",
  ],
  [
    "mining",
    [6, 1, 7],
    "Remote extraction sites need local visibility when backhaul links are intermittent.",
    "Keep equipment history at the edge and synchronise maintenance summaries when connectivity permits.",
  ],
];
export const industries = rows.map(([slug, ids, description, scenario], i) => ({
  slug,
  ids,
  description,
  scenario,
  image: "sector" + i,
  name: sectors[i],
  href: "/industries/" + slug,
}));
