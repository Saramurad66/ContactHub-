const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("modal");
const blur = document.getElementById("blur");
const closeBtn = document.getElementById("closeBtn");
const contactName = document.getElementById("contactName");
const contactPhone = document.getElementById("contactPhone");
const contactEmail = document.getElementById("contactEmail");
const contactAddress = document.getElementById("contactAddress");
const contactGroup = document.getElementById("contactGroup");
const contactNotes = document.getElementById("contactNotes");
const favoritesContainer = document.getElementById("favoritesContainer");
const emergencyContainer = document.getElementById("emergencyContainer");
const saveBtn = document.getElementById("saveBtn");
const card = document.getElementById("card");
const cancelBtn = document.getElementById("cancelBtn");
const updateBtn = document.getElementById("updateBtn");
const searchInput = document.getElementById("searchInput");
const validationName = document.getElementById("validationName");
const totalCount = document.getElementById("totalCount");
const favoriteCount = document.getElementById("favoriteCount");
const emergencyCount = document.getElementById("emergencyCount");

searchInput.addEventListener("input", searchAllContact);
updateBtn.addEventListener("click", updateContact);
addBtn.addEventListener("click", function () {
  blur.classList.remove("d-none");
  modal.classList.remove("d-none");
});
closeBtn.addEventListener("click", function () {
  blur.classList.add("d-none");
  modal.classList.add("d-none");
});
cancelBtn.addEventListener("click", function () {
  blur.classList.add("d-none");
  modal.classList.add("d-none");
});
// array for data list
let dataList;
if (localStorage.getItem("dataList")) {
  dataList = JSON.parse(localStorage.getItem("dataList"));
  displayData(dataList);
  updateCounts();
  displayFavorites();
  displayEmergency();
} else {
  dataList = [];
  updateCounts();
  displayFavorites();
  displayEmergency();
}

// function to add product
saveBtn.addEventListener("click", function () {
  if (contactNameValidation() && contactPhoneValidation()) {
    let data = {
      contactName: contactName.value,
      contactPhone: contactPhone.value,
      contactEmail: contactEmail.value,
      contactAddress: contactAddress.value,
      contactGroup: contactGroup.value,
      contactNotes: contactNotes.value,
      favorite: favorite.checked,
      emergency: emergency.checked,
    };
    dataList.push(data);
    displayData(dataList);
    saveLocalStorage(dataList);
    updateCounts();
    displayFavorites();
    displayEmergency();
    clearInputFileds();
    // hide popup page
    blur.classList.add("d-none");
    modal.classList.add("d-none");
  }
});
// function to display data
function displayData(list) {
  if (list.length > 0) {
    let box = "";
    for (let i = 0; i < list.length; i++) {
      box += `
  <div class="col-md-6">
              <div class="card p-3 shadow-sm rounded-4">
                <div class="d-flex align-items-start">
                  <div id="avatar" class="avatar position-relative rounded-3">
                    SE

                    <i class="star fa-solid fa-star"></i>
                    <i class="heart fa-solid fa-heart-pulse"></i>
                  </div>

                  <div class="ms-3 flex-grow-1">
               
                    <h6 class="fw-bold mb-2">${list[i].contactName}</h6>

                    <p class="mb-2">
                      <i class="fa-solid fa-phone text-primary me-2"></i>
                      ${list[i].contactPhone}
                    </p>

                    <p class="mb-2">
                      <i class="fa-solid fa-envelope text-primary me-2"></i>
                      ${list[i].contactEmail}
                    </p>

                    <p class="mb-2">
                      <i class="fa-solid fa-location-dot text-info me-2"></i>
                     ${list[i].contactAddress}
                    </p>

                    <span class="badge bg-danger-subtle text-danger">
                      <i class="fa-solid fa-heart-pulse"></i>
                      Emergency
                    </span>
                  </div>
                </div>

                <hr />

                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <i class="data fa-solid fa-phone me-3"></i>
                    <i class="data fa-solid fa-envelope"></i>
                  </div>

                  <div class="actions">
                    <i class="data fa-solid fa-star me-3"></i>
                    <i class="data fa-solid fa-heart-pulse me-3"></i>
                    <i onclick="setFormToUpdate(${i})" class="data fa-solid fa-pen me-3"></i>
                    <i onclick="deleteContact(${i})" class="data fa-solid fa-trash"></i>
                  </div>
                </div>
              </div>
            </div>
`;
    }
    card.innerHTML = box;
  } else {
    card.innerHTML = `
    <p class="text-center fs-3">No contacts found</p>
    `;
  }
}
// function clear fileds
function clearInputFileds() {
  ((contactName.value = ""),
    (contactPhone.value = ""),
    (contactEmail.value = ""),
    (contactAddress.value = ""),
    (contactGroup.value = ""),
    (contactNotes.value = ""),
    (favorite.checked = ""),
    (emergency.checked = ""));
}
// function delete contact
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${dataList[index].contactName}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      dataList.splice(index, 1);
      displayData(dataList);
      saveLocalStorage(dataList);
      updateCounts();
      displayFavorites();
      displayEmergency();
      Swal.fire({
        title: "Deleted!",
        text: "The contact has been deleted.",
        icon: "success",
      });
    }
  });
}
// function to save local storage
function saveLocalStorage(dList) {
  localStorage.setItem("dataList", JSON.stringify(dList));
}
// function to set the form to update
function setFormToUpdate(index) {
  contactName.value = dataList[index].contactName;
  contactPhone.value = dataList[index].contactPhone;
  contactEmail.value = dataList[index].contactEmail;
  contactAddress.value = dataList[index].contactAddress;
  contactGroup.value = dataList[index].contactGroup;
  contactNotes.value = dataList[index].contactNotes;
  emergency.checked = dataList[index].emergency;
  favorite.checked = dataList[index].favorite;
  console.log("test");
  blur.classList.remove("d-none");
  modal.classList.remove("d-none");
  saveBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-index", index);
}
// function update
function updateContact() {
  let updateIndex = Number(updateBtn.getAttribute("data-index"));
  dataList[updateIndex].contactName = contactName.value;
  dataList[updateIndex].contactPhone = contactPhone.value;
  dataList[updateIndex].contactEmail = contactEmail.value;
  dataList[updateIndex].contactAddress = contactAddress.value;
  dataList[updateIndex].contactGroup = contactGroup.value;
  dataList[updateIndex].contactNotes = contactNotes.value;
  dataList[updateIndex].favorite = favorite.checked;
  dataList[updateIndex].emergency = emergency.checked;
  saveLocalStorage(dataList);
  displayData(dataList);
  updateCounts();
  displayFavorites()
displayEmergency()
  clearInputFileds();
  blur.classList.add("d-none");
  modal.classList.add("d-none");
  saveBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
  updateBtn.removeAttribute("data-index");
}

// search all contact
function searchAllContact() {
  let searchTerm = searchInput.value.toLowerCase();
  let searchList = [];
  for (let i = 0; i < dataList.length; i++) {
    if (
      dataList[i].contactName.toLowerCase().includes(searchTerm) ||
      dataList[i].contactPhone.toLowerCase().includes(searchTerm) ||
      dataList[i].contactEmail.toLowerCase().includes(searchTerm) ||
      dataList[i].contactAddress.toLowerCase().includes(searchTerm) ||
      dataList[i].contactGroup.toLowerCase().includes(searchTerm) ||
      dataList[i].contactNotes.toLowerCase().includes(searchTerm)
    ) {
      searchList.push(dataList[i]);
    }
    console.log(searchList);
  }

  displayData(searchList);
}
// contact validation
function contactNameValidation() {
  let regex = /^[A-Z][a-z]+(\s[A-Z][a-z]+)*$/;
  if (regex.test(contactName.value)) {
    validationName.classList.replace("d-block", "d-none");
    return true;
  } else {
    validationName.classList.replace("d-none", "d-block");
    return false;
  }
}

function contactPhoneValidation() {
  let regex = /^01[0125][0-9]{8}$/;
  if (regex.test(contactPhone.value)) {
    validationNumber.classList.replace("d-block", "d-none");
    return true;
  } else {
    validationNumber.classList.replace("d-none", "d-block");
    return false;
  }
}
// function count update
function updateCounts() {
  totalCount.innerHTML = dataList.length;

  favoriteCount.innerHTML = dataList.filter(function (contact) {
    return contact.favorite;
  }).length;

  emergencyCount.innerHTML = dataList.filter(function (contact) {
    return contact.emergency;
  }).length;
}
// function card number favorit
function displayFavorites() {
  let box = "";

  for (let i = 0; i < dataList.length; i++) {
    if (dataList[i].favorite) {
      box += `
      <div class="d-flex align-items-center favorite-item mb-3">

        <div class="avatar2 rounded-3">
          SE
        </div>

        <div class="flex-grow-1 ms-3">
          <h6 class="mb-0 fw-bold">${dataList[i].contactName}</h6>
          <p class="mb-0">${dataList[i].contactPhone}</p>
        </div>

        <a href="tel:${dataList[i].contactPhone}" class="call-btn rounded-3 border-0">
          <i class="fa-solid fa-phone"></i>
        </a>

      </div>
      `;
    }
  }

  if (box == "") {
    favoritesContainer.innerHTML =
      "<p class='text-center text-secondary'>No favorites yet</p>";
  } else {
    favoritesContainer.innerHTML = box;
  }
}

// function card number emargency
function displayEmergency() {
  let box = "";

  for (let i = 0; i < dataList.length; i++) {
    if (dataList[i].emergency) {
      box += `
      <div class="d-flex align-items-center favorite-item mb-3">

        <div class="avatar2 rounded-3">
          SE
        </div>

        <div class="flex-grow-1 ms-3">
          <h6 class="mb-0 fw-bold">${dataList[i].contactName}</h6>
          <p class="mb-0">${dataList[i].contactPhone}</p>
        </div>

        <a href="tel:${dataList[i].contactPhone}" class="call-btn rounded-3 border-0">
          <i class="fa-solid fa-phone"></i>
        </a>

      </div>
      `;
    }
  }

  if (box == "") {
    emergencyContainer.innerHTML =
      "<p class='text-center text-secondary'>No emergency contacts</p>";
  } else {
    emergencyContainer.innerHTML = box;
  }
}
