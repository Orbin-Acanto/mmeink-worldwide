import { initBotId } from "botid/client/core";

// Must match the fetch in the contact, RFP and footer subscribe forms exactly.
initBotId({
  protect: [
    { path: "/api/contact-form", method: "POST" },
    { path: "/api/subscribe", method: "POST" },
  ],
});
