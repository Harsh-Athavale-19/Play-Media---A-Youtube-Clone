import { createRoot } from "react-dom/client";
import { act } from "react-dom/test-utils";
import App from "./App";
import { fetchFromAPI } from "./utils/fetchFromAPI";

jest.mock("./utils/fetchFromAPI", () => ({
  ...jest.requireActual("./utils/fetchFromAPI"),
  fetchFromAPI: jest.fn(),
}));

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const render = async () => {
  const el = document.createElement("div");
  document.body.appendChild(el);
  await act(async () => {
    createRoot(el).render(<App />);
  });
  return el;
};

test("shows videos with decoded titles", async () => {
  fetchFromAPI.mockResolvedValue({
    items: [
      {
        id: { videoId: "abc" },
        snippet: { title: "Tom &amp; Jerry", channelId: "c1", channelTitle: "Ch" },
      },
    ],
  });
  const el = await render();
  expect(el.textContent).toContain("Tom & Jerry");
});

test("shows a friendly message instead of crashing on API error", async () => {
  fetchFromAPI.mockRejectedValue({ response: { status: 429 } });
  const el = await render();
  expect(el.textContent).toContain("API limit reached");
});
