import { categories } from "../lists.json";
const essays: [string, string, number, string, string, string[]][] = [
  [
    "failure-domains",
    "Two connections can still have one point of failure",
    1,
    "compute",
    "A path through a building can reveal a dependency that a network diagram misses.",
    [
      "Start at the boundary|Consider a district office with two internet connections from different suppliers. Both links appear healthy. Both terminate on separate routers. Outside the building, the cables turn into the same duct. A single excavation could disconnect the office.",
      "Draw the physical route|Walk each route from the rack to the property boundary. Record shared trays, entry points, power feeds and cabinets. Ask each carrier to confirm the next segment. Mark unknown segments explicitly so a reviewer can see where an assumption begins.",
      "Test the service|Disconnect one path during an approved maintenance window. Have a user complete a representative task across the surviving connection. A router can switch paths while a session expires or a name service becomes unreachable. Record recovery from the user’s perspective.",
      "Keep the drawing current|When a carrier moves a termination or a building team changes a riser, repeat the review. Route diversity belongs in the change record.",
    ],
  ],
  [
    "public-service-handoffs",
    "Designing the handoff in a digital public service",
    2,
    "bridge",
    "A receipt, a clear status and a named owner can make a multi-department process easier to navigate.",
    [
      "Follow one application|Imagine a permit that needs a site inspection. The applicant submits a form at a service counter. A district office checks the supporting documents and a field team schedules the visit. Each team has its own view of progress.",
      "Define the transition|At the point of transfer, record a reference number, an outgoing status and the role that now owns the case. Require an acknowledgement. If the receiving system is offline, keep the request visible in a pending queue.",
      "Design for a second visit|A person who returns to another counter should be able to quote the same reference. Show the next action and any missing evidence in plain language. Keep internal notes separate from the applicant’s view.",
    ],
  ],
  [
    "human-review",
    "Where human review belongs in document AI",
    0,
    "silicon",
    "Design the exceptions queue before connecting an extraction model to a system of record.",
    [
      "Identify consequential fields|An error in a scan’s descriptive title and an error in a payment amount have different consequences. Classify fields by the decisions they affect and agree on which changes require an authorised reviewer.",
      "Make checking practical|Place a proposed value beside the relevant source passage. Let a reviewer correct the field or return the document for a clearer scan. Preserve the original and the reason for the change.",
      "Measure the whole task|Sample accepted records as well as exceptions. Review errors by document type and language. Include waiting time in the queue when deciding whether a workflow is ready for a wider trial.",
    ],
  ],
  [
    "restore-drills",
    "What a restore drill should prove",
    3,
    "control",
    "A restored file is one step on the way to a working service.",
    [
      "Choose a transaction|Pick an everyday action such as retrieving an approved work order. Set a recovery target and agree how much recent work could be reconstructed if records were lost.",
      "Check dependencies|Bring up a controlled recovery environment with the required identity, name and time services. Restore application settings and data together. Follow the original transaction through the restored system.",
      "Close the loop|Compare the result with a known record. Log the missing steps and assign each one to an owner. Run the exercise again after the procedure changes.",
    ],
  ],
  [
    "commissioning",
    "Writing acceptance criteria for a field installation",
    4,
    "sector7",
    "A clear test makes the boundary between installation and operations easier to manage.",
    [
      "Use an observable outcome|For a new field gateway, specify the reading that should arrive at the control desk, the units and the permitted delay. Agree who will witness the test.",
      "Include an interruption|Under controlled conditions, interrupt the link. Determine which readings should be stored locally and how an operator recognises stale information.",
      "Hand over evidence|Keep the configuration version, test record and remaining actions together. The next support engineer needs to know which conditions were actually checked.",
    ],
  ],
  [
    "edge-compute",
    "When is local computing worth the overhead?",
    5,
    "sector8",
    "Latency and link availability are only part of the case for moving processing into the field.",
    [
      "Map the deadline|For a camera inspecting a production line, measure the time available between capture and the operator’s decision. Compare it with the full round trip to a central service under load.",
      "Count the devices|Every local processor adds a software version, a maintenance location and a potential replacement visit. Identify who can update equipment and recover it if an update fails.",
      "Trial a narrow task|Compare a central design with local preprocessing at one representative site. Measure response time, traffic volume and support effort before expanding the trial.",
    ],
  ],
];
export const articles = essays.map(
  ([slug, name, cat, image, description, blocks]) => ({
    slug,
    name,
    category: categories[cat],
    image,
    description,
    blocks,
    date: "2026-12-19",
    minutes: Math.ceil(blocks.join(" ").split(" ").length / 200),
    href: "/insights/" + slug,
  }),
);
