const options = [];

function createDynamicSelect() {
  const container = document.getElementById("dropdown-container");

  container.innerHTML = "";

  const select = document.createElement("select");
  select.className = "custom-dropdown";

  if (options.length === 0) {
    const emptyOption = document.createElement("option");
    emptyOption.textContent = "No options available";
    emptyOption.value = "";
    select.appendChild(emptyOption);
    select.disabled = true;
  }

  options.forEach((option) => {
    const optionElement = document.createElement("option");
    optionElement.value = option.value;
    optionElement.textContent = option.label;
    optionElement.className = "option";
    select.appendChild(optionElement);
  });

  container.appendChild(select);
}

function onAddOption(e) {
  e.preventDefault();

  const valueInput = document.getElementById("add-value-input");
  const labelInput = document.getElementById("add-label-input");

  if (!valueInput.value || !labelInput.value) {
    alert("Please provide both value and label for the new option.");
    return;
  }

  options.push({ value: valueInput.value, label: labelInput.value });

  valueInput.value = "";
  labelInput.value = "";

  createDynamicSelect();
}

document.addEventListener("DOMContentLoaded", createDynamicSelect);
