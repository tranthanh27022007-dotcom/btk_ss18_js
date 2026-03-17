const form = document.getElementById("contact-form");
const tbody = document.getElementById("contact-tbody");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editIndex = -1;

function render() {
  tbody.innerHTML = "";

  if (contacts.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">Chưa có liên hệ</td>
      </tr>
    `;
    return;
  }

  contacts.forEach((c, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td>
          <button onclick="edit(${i})">Sửa</button>
          <button onclick="remove(${i})">Xóa</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = function (e) {
  e.preventDefault();

  const name = document.getElementById("contact-name").value.trim();
  const phone = document.getElementById("contact-phone").value.trim();
  const email = document.getElementById("contact-email").value.trim();

  if (!name || !phone || !email) {
    alert("Nhập đủ thông tin");
    return;
  }

  if (editIndex === -1) {
    contacts.push({ name, phone, email });
    alert("Đã thêm");
  } else {
    contacts[editIndex] = { name, phone, email };
    editIndex = -1;
    alert("Đã sửa");
  }

  localStorage.setItem("contacts", JSON.stringify(contacts));
  form.reset();
  render();
};

function remove(i) {
  if (confirm("Xóa?")) {
    contacts.splice(i, 1);
    localStorage.setItem("contacts", JSON.stringify(contacts));
    render();
  }
}

function edit(i) {
  const c = contacts[i];
  document.getElementById("contact-name").value = c.name;
  document.getElementById("contact-phone").value = c.phone;
  document.getElementById("contact-email").value = c.email;
  editIndex = i;
}

render();