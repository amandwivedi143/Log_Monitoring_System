import { render, screen } from "@testing-library/react";
import App from "./App";
import * as securityApi from "./services/securityApi";

jest.mock("./services/securityApi", () => ({
  getHealth: jest.fn(),
  getLatestAnalysis: jest.fn(),
  getSuspiciousLogs: jest.fn(),
  runAnalysis: jest.fn(),
}));

beforeEach(() => {
  securityApi.getHealth.mockResolvedValue({ data: { status: "UP" } });
  securityApi.getLatestAnalysis.mockResolvedValue({
    data: { analysis: "No analysis yet", timestamp: "" },
  });
  securityApi.getSuspiciousLogs.mockResolvedValue({
    data: {
      logs: JSON.stringify({ data: { result: [] } }),
    },
  });
});

test("renders security operations dashboard", async () => {
  render(<App />);
  expect(screen.getByText(/security operations center/i)).toBeInTheDocument();
  expect(
    screen.getByText(/ai-powered log monitoring system/i)
  ).toBeInTheDocument();
  expect(await screen.findByText(/system online/i)).toBeInTheDocument();
});
