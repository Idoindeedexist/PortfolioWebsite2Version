function fillContactForm(p) {
    document.getElementById("updateForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = updateProduct(
        Number(document.getElementById("updateId").value),
        document.getElementById("updateName").value,
        document.getElementById("updatePrice").value,
        document.getElementById("updateDesc").value
      );
      const msg = document.getElementById("updateMsg");
      if (ok) {
        e.target.hidden = true;
        displayUpdateList();
        msg.textContent = "Product updated!";
      } else {
        msg.textContent = "That product no longer exists.";
      }
    }
)
};