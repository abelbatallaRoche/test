import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import App from "./App"

describe("App Component", () => {
  it("renders the app without crashing", () => {
    const { container } = render(<App />)
    expect(container).toBeTruthy()
  })

  it("displays the OneDS Starter Template heading", () => {
    render(<App />)
    const heading = screen.getByRole("heading", { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading.textContent).toContain("OneDS Starter Template")
  })

  it("has clickable buttons", () => {
    render(<App />)
    const buttons = screen.getAllByRole("button")
    expect(buttons).toHaveLength(2)
    expect(buttons[0]).toHaveTextContent("Documentation")
    expect(buttons[1]).toHaveTextContent("Get Started")
  })
})
