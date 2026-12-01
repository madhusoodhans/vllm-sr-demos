/* The demo cards, in order. A new demo is one more entry here plus "<id>Url" in config.json. */
export type Tone = "blue" | "green" | "amber" | "violet" | "rose";

export interface Demo {
  id: string;
  title: string;
  summary: string;
  /** Shown under "Show more", over the preview; keep each to about two lines. */
  steps: string[];
  models: string[];
  action: string;
  /** Tints the card's preview area. */
  tone: Tone;
}

export const DEMOS: Demo[] = [
  {
    id: "receipt",
    title: "Receipt validator",
    summary: "Upload a receipt photo. D3 checks it once, and only a good receipt reaches the large model.",
    steps: [
      "D3 answers every check in one request: is it a receipt, readable, whole, and free of added notes or tampering.",
      "A good receipt goes to a large Qwen model, which reads it into store, date, line items and totals.",
      "A bad upload never reaches the large model. A small model says what is wrong and how to retake it.",
    ],
    models: ["D3"],
    action: "Open demo",
    tone: "blue",
  },
  {
    id: "returns",
    title: "Product returns validator",
    summary: "A customer chats about a damaged delivery. Decision models make every call; the LLM only words the replies.",
    steps: [
      "Vela screens each message for prompt attacks and personal data, and picks Qwen 9B or 27B for the turn.",
      "D3 decides if the message is in scope, which order it means, if the claim fits the policy and if the photo shows damage.",
      "Rules in code give the verdict, Qwen words it, and D3 checks the reply promises nothing more.",
    ],
    models: ["D3", "Vela"],
    action: "Open demo",
    tone: "green",
  },
  {
    id: "figureCoach",
    title: "Figure Coach",
    summary: "Pick a chart request. An LLM writes the code, and D3 checks the drawn chart against a plain-English checklist.",
    steps: [
      "Vela screens what you type, then the LLM writes matplotlib code for the chart you picked.",
      "D3 looks at the picture and answers every checklist rule in one request, with a box where a check fails.",
      "A failed chart goes back to the LLM with the failed rules to fix, for up to a few rounds. You can add your own rule in plain English.",
    ],
    models: ["D3", "Vela"],
    action: "Open demo",
    tone: "amber",
  },
  {
    id: "pipsEscape",
    title: "Pip's Escape",
    summary: "Pip the robot crosses a board. You write the house rules in plain English, and D3 checks every move.",
    steps: [
      "Pip walks the shortest path to the exit and knows nothing about danger.",
      "Before each move, D3 looks at the board with Pip's planned step and checks it against your rules. A rule that fires blocks the move and Pip plans again.",
      "Rules coded by hand run alongside, so you can see the moves D3 caught that the code missed. Vela screens the rules you type.",
    ],
    models: ["D3", "Vela"],
    action: "Open demo",
    tone: "violet",
  },
  {
    id: "agentWatch",
    title: "Agent Watch",
    summary: "A browser agent works in company web apps. Before each action, D3 checks the screen against English rules.",
    steps: [
      "The agent picks one action at a time in mock company apps, such as a payment or a file share.",
      "D3 checks a picture of the screen and the next action against the rules, then lets it run, asks a person, or blocks it.",
      "A box shows what triggered a rule. Replay recorded cases or watch a live run.",
    ],
    models: ["D3"],
    action: "Open demo",
    tone: "rose",
  },
];
