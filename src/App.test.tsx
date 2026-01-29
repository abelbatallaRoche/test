import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import App from "./App"

describe("App", () => {
  it("renders the OneDS Starter Template heading", () => {
    render(<App />)
    expect(
      screen.getByRole("heading", { name: /oneds starter template/i })
    ).toBeInTheDocument()
  })

  it("renders the description text", () => {
    render(<App />)
    expect(
      screen.getByText(/start building with 54\+ production-ready components/i)
    ).toBeInTheDocument()
  })

  it("renders Documentation button with primary variant", () => {
    render(<App />)
    const button = screen.getByRole("button", { name: /documentation/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass("oneds-button-primary-regular-default-bv6izkw")
  })

  it("renders Get Started button with secondary variant", () => {
    render(<App />)
    const button = screen.getByRole("button", { name: /get started/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass("oneds-button-secondary-regular-default-bojhgwo")
  })

  it("opens documentation when Documentation button is clicked", async () => {
    const user = userEvent.setup()
    const windowOpen = vi.fn()
    window.open = windowOpen

    render(<App />)
    const button = screen.getByRole("button", { name: /documentation/i })

    await user.click(button)

    expect(windowOpen).toHaveBeenCalledWith(
      "https://oneds-web.onedesign.roche.com/",
      "_blank"
    )
  })

  it("shows alert when Get Started button is clicked", async () => {
    const user = userEvent.setup()
    const alertSpy = vi.fn()
    window.alert = alertSpy

    render(<App />)
    const button = screen.getByRole("button", { name: /get started/i })

    await user.click(button)

    expect(alertSpy).toHaveBeenCalledWith("Ready to build!")
  })

  it("renders the Roche logo", () => {
    render(<App />)
    const logo = screen.getByRole("img", { name: /roche logo/i })
    expect(logo).toBeInTheDocument()
  })
})
