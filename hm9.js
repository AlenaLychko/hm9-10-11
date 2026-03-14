let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

let list = document.getElementById("list");
let addBtn = document.getElementById("addBtn");

addBtn.addEventListener("click", addContact);

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function showContacts() {
  list.innerHTML = "";

  for (let i = 0; i < contacts.length; i++) {
    let li = document.createElement("li");

    li.textContent =
      contacts[i].name +
      " " +
      contacts[i].surname +
      " " +
      contacts[i].phone +
      " " +
      contacts[i].email;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      contacts.splice(i, 1);
      saveContacts();
      showContacts();
    });

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {
      contacts[i].name = prompt("Ім'я", contacts[i].name);
      contacts[i].surname = prompt("Прізвище", contacts[i].surname);
      contacts[i].phone = prompt("Телефон", contacts[i].phone);
      contacts[i].email = prompt("Email", contacts[i].email);

      saveContacts();
      showContacts();
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    list.appendChild(li);
  }
}

function addContact() {
  let name = prompt("Ім'я");
  let surname = prompt("Прізвище");
  let phone = prompt("Телефон");
  let email = prompt("Email");

  contacts.push({
    name: name,
    surname: surname,
    phone: phone,
    email: email,
  });

  saveContacts();
  showContacts();
}

showContacts();
