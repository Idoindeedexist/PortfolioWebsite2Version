const contactForm = document.getElementById("contactForm");

const contactFields = [
  { id: "conName", emptyMsg: "Name cannot be empty." },
  { id: "conEmail", emptyMsg: "Email cannot be empty." },
  { id: "conSubject", emptyMsg: "Subject cannot be empty." },
  { id: "conMessage", emptyMsg: "Message cannot be empty." },
];

function fillContactForm(p) {
  document.getElementById("updateForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = updateProduct(
      Number(document.getElementById("updateId").value),
      document.getElementById("updateName").value,
      document.getElementById("updatePrice").value,
      document.getElementById("updateDesc").value,
    );
    const msg = document.getElementById("updateMsg");
    if (ok) {
      e.target.hidden = true;
      displayUpdateList();
      msg.textContent = "Product updated!";
    } else {
      msg.textContent = "That product no longer exists.";
    }
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(fieldId, message) {
  document.getElementById(fieldId + "Error").textContent = message;
}

function validateContactForm() {
  let allValid = true;

  for (const field of contactFields) {
    const value = document.getElementById(field.id).value.trim();
    setError(field.id, "");

    if (value === "") {
      setError(field.id, field.emptyMsg);
      allValid = false;
    } else if (field.id === "conEmail" && !isValidEmail(value)) {
      setError(field.id, "Enter a valid email, like name@example.com.");
      allValid = false;
    }
  }
  return allValid;
}
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const conMsg = document.getElementById("conMsg");

  if (validateContactForm()) {
    conMsg.textContent = "Message validated successfully. Thank you!";
    contactForm.reset();
    typeText(terminalOutput, "MESSAGE TRANSMITTED.");
  } else {
    conMsg.textContent = "Please fix the errors above.";
    typeText(terminalOutput, "ERROR: INVALID INPUT.");
  }
});
