"use client";

import { useRef, useState } from "react";
import { productionBuild } from "@/lib/deployment";
import { submitIntake } from "@/lib/submit-intake";
import { trackEvent } from "@/lib/analytics";

const contactAction = process.env.RC_LIVE_BUILD === "1" ? "https://formspree.io/f/xykbqraj" : undefined;

const fieldStyle = {
  width: "100%",
  padding: "10px 14px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  fontSize: "15px",
  boxSizing: "border-box" as const,
};

type Status = "idle" | "sending" | "success" | "invalid" | "rejected" | "unknown";

export default function InventoryLeadForm({
  kind,
  stock,
  vehicleName,
}: {
  kind: "inquiry" | "finder";
  stock?: string;
  vehicleName?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const pending = useRef(false);
  const inquiry = kind === "inquiry";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactAction || pending.current) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (!name || !phone) {
      setStatus("invalid");
      return;
    }
    pending.current = true;
    setStatus("sending");
    const payload = inquiry
      ? {
          _subject: `Used car inquiry${stock ? ` — stock ${stock}` : ""}`,
          lead_type: "car_inquiry",
          name,
          phone,
          email: data.get("email"),
          stock: data.get("stock"),
          preferred_time: data.get("preferred_time"),
          message: data.get("message"),
        }
      : {
          _subject: "Used car finder request",
          lead_type: "car_finder",
          name,
          phone,
          email: data.get("email"),
          looking_for: data.get("looking_for"),
          message: data.get("message"),
        };
    const result = await submitIntake(contactAction, JSON.stringify(payload));
    if (result !== "accepted") {
      pending.current = result === "unknown";
      setStatus(result);
      return;
    }
    setStatus("success");
    try {
      trackEvent(inquiry ? "car_inquiry" : "car_finder", {
        page_path: window.location.pathname,
        ...(stock ? { stock } : {}),
      });
    } catch {
      // Optional tracking cannot undo an accepted request.
    }
  };

  if (status === "success") {
    return (
      <div role="status" style={{ background: "#f0fdf4", border: "1px solid #86efac", borderRadius: "8px", padding: "24px" }}>
        <p style={{ fontWeight: 700, margin: "0 0 8px" }}>Request received</p>
        <p style={{ margin: 0, lineHeight: 1.6 }}>
          We will call you back to confirm. If you need us sooner, call{" "}
          <a href="tel:2192622711" style={{ color: "#c92f3b" }}>(219) 262-2711</a>.
        </p>
      </div>
    );
  }

  return (
    <form method="post" action={contactAction} onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {inquiry && (
        <input type="hidden" name="stock" value={stock ?? ""} />
      )}
      <div>
        <label htmlFor={`${kind}-name`} style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Your name *</label>
        <input id={`${kind}-name`} name="name" type="text" required autoComplete="name" style={fieldStyle} />
      </div>
      <div>
        <label htmlFor={`${kind}-phone`} style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Phone *</label>
        <input id={`${kind}-phone`} name="phone" type="tel" required autoComplete="tel" style={fieldStyle} />
      </div>
      <div>
        <label htmlFor={`${kind}-email`} style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Email</label>
        <input id={`${kind}-email`} name="email" type="email" autoComplete="email" style={fieldStyle} />
      </div>
      {inquiry ? (
        <>
          <div>
            <label htmlFor="inquiry-stock" style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Stock number</label>
            <input id="inquiry-stock" name="stock_display" type="text" readOnly defaultValue={stock ?? ""} style={{ ...fieldStyle, background: "#f5f5f5" }} />
          </div>
          <div>
            <label htmlFor="inquiry-time" style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Preferred time</label>
            <input id="inquiry-time" name="preferred_time" type="text" placeholder="Weekday afternoon, Saturday morning…" style={fieldStyle} />
          </div>
        </>
      ) : (
        <div>
          <label htmlFor="finder-looking" style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>What are you looking for?</label>
          <input id="finder-looking" name="looking_for" type="text" placeholder="Year, make, model, budget…" style={fieldStyle} />
        </div>
      )}
      <div>
        <label htmlFor={`${kind}-message`} style={{ display: "block", fontWeight: 500, marginBottom: 6, fontSize: 14 }}>Message</label>
        <textarea
          id={`${kind}-message`}
          name="message"
          rows={4}
          placeholder={inquiry ? `Questions about the ${vehicleName ?? "vehicle"} or a test-drive time.` : "Tell us the vehicle you want us to watch for."}
          style={{ ...fieldStyle, resize: "vertical" }}
        />
      </div>
      {(status === "invalid" || status === "rejected" || status === "unknown") && (
        <div role="alert" style={{ background: "#fef2f2", border: "1px solid #e63946", borderRadius: "8px", padding: "16px", fontSize: 14, lineHeight: 1.6 }}>
          {status === "unknown"
            ? "We could not confirm delivery. Please check with the shop before sending again."
            : status === "invalid"
              ? "Please enter your name and phone number, then try again."
              : "Your request was not accepted. Check the details or try later."}{" "}
          Call <a href="tel:2192622711" style={{ color: "#c92f3b", fontWeight: "bold" }}>(219) 262-2711</a>.
        </div>
      )}
      <button
        type="submit"
        disabled={!productionBuild || status === "sending" || status === "unknown"}
        aria-busy={status === "sending"}
        style={{ background: "#c92f3b", color: "#fff", padding: "14px", borderRadius: "6px", fontWeight: "bold", fontSize: "16px", border: "none", cursor: status === "sending" ? "not-allowed" : "pointer" }}
      >
        {!productionBuild ? "Preview only — submission disabled" : status === "sending" ? "Sending…" : inquiry ? "Send inquiry" : "Send request"}
      </button>
    </form>
  );
}
