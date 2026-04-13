const form = document.getElementById("resetForm");
const responseDiv = document.getElementById("response");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;

  if (!validateEmail(email)) {
    showResponse("Invalid email format ❌", "error");
    return;
  }

  const ticket = createTicket(email);
  const reply = handlePasswordReset(ticket);

  showResponse(reply, "success");
});

function validateEmail(email) {
  return email.includes("@") && email.includes(".");
}

function createTicket(email) {
  return {
    id: Math.floor(Math.random() * 10000),
    email: email,
    status: "open"
  };
}

function handlePasswordReset(ticket) {
  ticket.status = "closed";
  return `✅ Ticket #${ticket.id}: Password reset link sent to ${ticket.email}`;
}

function showResponse(message, type) {
  responseDiv.innerText = message;
  responseDiv.style.color = type === "error" ? "red" : "green";
}
