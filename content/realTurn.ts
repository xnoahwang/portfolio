/** One real cursor-prime turn (25 October 2026): prompt, plan, approval, result, and delta report. */

import type { Segment } from "./profile";
import { s } from "./segments";

export type RealTurn = {
  kicker: string;
  title: string;
  context: Segment[];
  prompt: Segment[];
  plan: {
    intro: Segment[][];
    fields: { label: string; text: Segment[] }[];
    after: Segment[];
  };
  approval: string;
  done: Segment[][];
  delta: Segment[][];
};

export const realTurn: RealTurn = {
  kicker: "Real turn \u00b7 25 Oct 2026",
  title: "Plan, approval, and delta report",
  context: s(
    "One turn from the project chat on 25 October 2026, translated from Chinese. The request was a feature of the ranking page: show the score as three columns and sort by clicking a header. A plan came next, then the approval, then the finished work and a delta report.",
  ),
  prompt: s(
    "Should the score be written out directly? Split it into three columns. One is the combined figure, or the average. Check how it is actually calculated. It looks like an average. Another column is acceptable, and another is excellent. Sorting should work by clicking the different headers.",
  ),
  plan: {
    intro: [
      s(
        "The score on the page is the average of those two rates. In the screenshot, Acceptable is 100% and Excellence is 88.4, so the score is (100 + 88.4) / 2 = **94.2**. It is not the average of the students\u2019 raw marks.",
      ),
      s(
        "The acceptable rate is the share of students enrolled that year who reached the province\u2019s acceptable line; the excellence rate is the share who reached the higher excellence line. If either rate is missing, the school is not scored, and the missing rate is not treated as 0.",
      ),
      s(
        "The score can be split into three columns, and clicking a header can sort. This stays local and is not published yet.",
      ),
    ],
    fields: [
      {
        label: "Goal",
        text: s(
          "Split the score into three columns: the score (the average already used), the acceptable rate, and the excellence rate. Clicking one of those headers sorts that column from high to low. Clicking the same header again sorts from low to high. Schools with no result stay at the bottom and are not numbered. The rank number follows the current sort.",
        ),
      },
      {
        label: "Out of scope",
        text: s("Changing the formula, the map, commits, and publishing."),
      },
      {
        label: "Done when",
        text: s(
          "The default is still score from high to low, and the list matches the current one. After clicking acceptable or excellence, the first school is the one highest in that column. Switching to another level returns the sort to score from high to low.",
        ),
      },
      { label: "Scale", text: s("Small. One pass.") },
      {
        label: "Files",
        text: s(
          "`web/rank.js`, `web/rank.test.mjs`, `web/app.js`, `web/index.html`, `web/i18n.js`",
        ),
      },
      {
        label: "Verify",
        text: s(
          "`node --test web/rank.test.mjs`. Open the list in the browser and click the three headers to check the order and the rank numbers.",
        ),
      },
    ],
    after: s(
      "The column order is score, acceptable, excellence, year. The Acceptable \u00b7 Excellence line that appeared on hover is removed, because those two columns are now in the table. The headers use the existing translations for acceptable and excellence. `ASSET_VERSION` becomes `20261025i`.",
    ),
  },
  approval: "go. The table will probably get crowded. Build it first so the result can be seen.",
  done: [
    s("The three columns are on the table. The default is still score from high to low."),
    s(
      "The score is the average of the acceptable rate and the excellence rate. Clicking the **Score**, **Acceptable**, or **Excellence** header sorts that column from high to low. Clicking it again sorts from low to high. Schools with no result stay at the bottom and are not numbered. The rank follows the column that is sorted. Sorted by acceptable, the first school is Delta West Academy: acceptable 100.0, excellence 55.6, score only 77.8. Switching to another level returns the sort to score.",
    ),
    s(
      "The table is crowded. The list on the left is about 100 pixels narrower than the table, so Excellence and the year have to be scrolled sideways to be seen, and the school name is squeezed into a narrow column.",
    ),
  ],
  delta: [
    s(
      "Files changed: `web/rank.js`, `web/rank.test.mjs`, `web/app.js`, `web/index.html`, `web/style.css`",
    ),
    s(
      "Signatures changed: `sortListed(entries, mixed)` \u2192 `sortListed(entries, mixed, order)`. When `order` is omitted, the sort is still score from high to low.",
    ),
    s(
      "Verify: `node --test web/rank.test.mjs` \u2192 10 passed. The browser confirmed the three columns, a sort by acceptable, and that the list needs a horizontal scroll.",
    ),
  ],
};
