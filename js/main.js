
// crud system

var interYourName = document.getElementById("yourName");
var interYourEmail = document.getElementById("yourEmail");
var interYourNumber = document.getElementById("yourNumber");
var interYourAddress = document.getElementById("yourAddress");
var interYourGroup = document.getElementById("yourGroup");
var interYourText = document.getElementById("yourText");
var interYourFav = document.getElementById("fav");
var interYourEm = document.getElementById("em");
// كدة اول ما اليوزر يدخل الداتا هسحبها
var contactList = [];
var contactFavList = [];
var contactEmList = [];

if (localStorage.getItem("contactList")) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  getFavItems();
  getEmarngList();
  displayContactList();
}

function checkItems() {
  if (contactList.length == 0) {
    document.getElementById("contact").innerHTML = `noooooooooooooooooooo`
    
  }
}
// اول حاجه بنكريت اوبجكت
// نا عندي اكتر من منتج اكتر من حاجه فبعمل اري فاضية  اللي هي var contact list []

function addContact() {
  //   نعمل اوبجيكت  //
  var userContact = {
    userName: interYourName.value,
    userEmail: interYourEmail.value,
    userNumber: interYourNumber.value,
    userAddress: interYourAddress.value,
    userGroup: interYourGroup.value,
    userText: interYourText.value,
    userFav: interYourFav.checked,
    userEm: interYourEm.checked,
  };
  if (userContact.userFav) {
    contactFavList.push(userContact);
  }
  if (userContact.userEm) {
    contactEmList.push(userContact);
  }

  contactList.push(userContact);

  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContactList();
  displayFav();
  displayeEm();
}

function displayContactList() {
  var cartona = ``;

  for (let i = 0; i < contactList.length; i++) {
    cartona += `  <div
                class="col-sm-6 col-md-12 col-lg-6 contact-card-item"
 
              >
                <div
                  class="card h-100 shadow-sm border-light rounded-4 transition-all-03 hover-shadow-lg hover-border-secondary"
                >
                  <div
                    class="card-body p-4 pb-3 d-flex flex-column flex-grow-1"
                  >
                    <div class="d-flex align-items-start gap-3">
                      <div class="position-relative flex-shrink-0">
                        <div
                          class="contact-avatar-lg rounded-3 contact-avatar-default d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                        >
                          A
                        </div>
                        <div
                          class="position-absolute top-0 start-0 badge-icon-sm rounded-circle bg-rose text-white d-flex align-items-center justify-content-center shadow-sm border border-2 border-white"
                        >
                          <i class="fas fa-heart-pulse fa-2xs"></i>
                        </div>
                      </div>
                      <div class="flex-grow-1 min-w-0 pt-1">
                        <h3 class="h6 fw-semibold text-dark text-truncate mb-1">
                          ${contactList[i].userName}
                        </h3>
                        <div class="d-flex align-items-center gap-2 mt-1">
                          <div
                            class="icon-sm-bg rounded-2 bg-blue-light text-blue d-flex align-items-center justify-content-center flex-shrink-0"
                          >
                            <i class="fas fa-phone fa-sm text-blue"></i>
                          </div>
                          <span class="text-secondary text-sm text-truncate"
                            >${contactList[i].userNumber}</span
                          >
                        </div>
                      </div>
                    </div>

                    <div class="mt-3 space-y-2">
                      <div class="d-flex align-items-center gap-2">
                        <div
                          class="icon-sm-bg rounded-2 bg-violet-light text-violet d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i class="fas fa-envelope fa-sm"></i>
                        </div>
                        <span class="text-secondary text-sm text-truncate"
                          >${contactList[i].userEmail}</span
                        >
                      </div>
                      <div class="d-flex align-items-center gap-2">
                        <div
                          class="icon-sm-bg rounded-2 bg-green-light text-green d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i class="fas fa-location-dot fa-sm"></i>
                        </div>
                        <span class="text-secondary text-sm text-truncate"
                          >${contactList[i].userAddress}</span
                        >
                      </div>
                    </div>

                    <div
                      class="d-flex flex-wrap gap-2 mt-3 pt-2 border-top border-light-subtle"
                    >
                      <span
                        class="badge rounded-pill bg-primary text-white fw-medium text-xs text-capitalize"
                        >${contactList[i].userGroup}</span
                      >
                      <span
                        class="badge rounded-pill bg-danger text-white fw-medium text-xs text-capitalize"
                        >${contactList[i].userEm}</span
                      >
                    </div>
                  </div>

                  <div
                    class="card-footer bg-light p-3 d-flex align-items-center justify-content-between border-0"
                  >
                    <div class="d-flex align-items-center gap-2">
                      <a
                        href="tel:01048412120"
                        class="btn btn-icon btn-green-light text-green rounded-3 transition-all-03 p-0"
                        title="Call"
                      >
                        <i class="fas fa-phone fa-sm"></i>
                      </a>
                      <button
                        onclick="emailContact('afnafkm@gmail.com')"
                        class="btn btn-icon btn-violet-light text-violet rounded-3 transition-all-03 p-0"
                        title="Email"
                      >
                        <i class="fas fa-envelope fa-sm"></i>
                      </button>
                      <button
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0"
                        title="Notes"
                      >
                        <i class="fas fa-comment-dots fa-sm"></i>
                      </button>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                    
                      <button
                        onclick="toggleFav(${i})"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-text-amber"
                        title="Favorite"
                      >
                        <i class="far fa-star fa-sm"></i>
                      </button>
                      <button
                        onclick="toggleEm(${i})"
                        class="btn btn-icon btn-rose-light text-rose rounded-3 transition-all-03 p-0"
                        title="Emergency"
                      >
                        <i class="fas fa-heart-pulse fa-sm"></i>
                      </button>
                      <button
                        onclick="editContactHandler('contact_1')"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-bg-indigo-light hover-text-indigo"
                        title="Edit"
                      >
                        <i class="fas fa-pen fa-sm"></i>
                      </button>
                      <button
                        onclick="deleteItem(${i})"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-bg-rose-light hover-text-rose"
                        title="Delete"
                      >
                        <i class="fas fa-trash fa-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
             
             `;
  }

  document.getElementById("contactsContainer").innerHTML = cartona;
  document.getElementById("total").innerHTML = contactList.length;
}

function getFavItems() {
  contactFavList = [];
  //  علشان ميكررش
  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].userFav) {
      contactFavList.push(contactList[i]);
    }
  }
  var cartona = "";
  for (let i = 0; i < contactFavList.length; i++) {
    cartona += `            <div
              class="d-flex align-items-center justify-content-between bg-light rounded-4 p-3 mt-2"
            >
              <div class="d-flex align-items-center gap-3">
                <div
                  class="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
                  style="width: 45px; height: 45px; font-size: 20px"
                >
                  A
                </div>
                <div>
                  <p class="fw-bold mb-0">${contactFavList[i].userName}</p>
                  <p class="text-secondary small mb-0">${contactFavList[i].userNumber}</p>
                </div>
              </div>
              <button class="btn btn-success rounded-circle p-2">
                <i class="fas fa-phone"></i>
              </button>
            </div>`;
  }

  document.getElementById("favorite2").innerHTML = contactFavList.length;
  document.getElementById("favorite").innerHTML = cartona;
}

function getEmarngList() {
  contactEmList = [];
  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].userEm) {
      contactEmList.push(contactList[i]);
    }
  }

  var cartona = "";
  for (let i = 0; i < contactEmList.length; i++) {
    cartona += `            <div
              class="d-flex align-items-center justify-content-between bg-light rounded-4 p-3 mt-2"
            >
              <div class="d-flex align-items-center gap-3">
                <div
                  class="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
                  style="width: 45px; height: 45px; font-size: 20px"
                >
                  A
                </div>
                <div>
                  <p class="fw-bold mb-0">${contactEmList[i].userName}</p>
                  <p class="text-secondary small mb-0">${contactEmList[i].userNumber}</p>
                </div>
              </div>
              <button class="btn btn-success rounded-circle p-2">
                <i class="fas fa-phone"></i>
              </button>
            </div>`;
  }
  document.getElementById("Emergency").innerHTML = contactEmList.length;
  document.getElementById("emergency").innerHTML = cartona;
}
function toggleFav(index) {
  contactList[index].userFav = !contactList[index].userFav;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContactList();
  getFavItems();
  
}
function toggleEm(index) {
  contactList[index].userEm = !contactList[index].userEm;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContactList();
  getEmarngList();
  
}

var searchInput = document.getElementById("searchInput");
function searchItem() {
  var cartona = "";

  for (let i = 0; i < contactList.length; i++) {
    if (
      contactList[i].userName
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactList[i].userNumber
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactList[i].userEmail
        .toLowerCase()
        .includes(searchInput.value.toLowerCase())
    ) {
      cartona += `  <div
                class="col-sm-6 col-md-12 col-lg-6 contact-card-item"
 
              >
                <div
                  class="card h-100 shadow-sm border-light rounded-4 transition-all-03 hover-shadow-lg hover-border-secondary"
                >
                  <div
                    class="card-body p-4 pb-3 d-flex flex-column flex-grow-1"
                  >
                    <div class="d-flex align-items-start gap-3">
                      <div class="position-relative flex-shrink-0">
                        <div
                          class="contact-avatar-lg rounded-3 contact-avatar-default d-flex align-items-center justify-content-center text-white fw-bold shadow-sm"
                        >
                          A
                        </div>
                        <div
                          class="position-absolute top-0 start-0 badge-icon-sm rounded-circle bg-rose text-white d-flex align-items-center justify-content-center shadow-sm border border-2 border-white"
                        >
                          <i class="fas fa-heart-pulse fa-2xs"></i>
                        </div>
                      </div>
                      <div class="flex-grow-1 min-w-0 pt-1">
                        <h3 class="h6 fw-semibold text-dark text-truncate mb-1">
                          ${contactList[i].userName}
                        </h3>
                        <div class="d-flex align-items-center gap-2 mt-1">
                          <div
                            class="icon-sm-bg rounded-2 bg-blue-light text-blue d-flex align-items-center justify-content-center flex-shrink-0"
                          >
                            <i class="fas fa-phone fa-sm text-blue"></i>
                          </div>
                          <span class="text-secondary text-sm text-truncate"
                            >${contactList[i].userNumber}</span
                          >
                        </div>
                      </div>
                    </div>

                    <div class="mt-3 space-y-2">
                      <div class="d-flex align-items-center gap-2">
                        <div
                          class="icon-sm-bg rounded-2 bg-violet-light text-violet d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i class="fas fa-envelope fa-sm"></i>
                        </div>
                        <span class="text-secondary text-sm text-truncate"
                          >${contactList[i].userEmail}</span
                        >
                      </div>
                      <div class="d-flex align-items-center gap-2">
                        <div
                          class="icon-sm-bg rounded-2 bg-green-light text-green d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i class="fas fa-location-dot fa-sm"></i>
                        </div>
                        <span class="text-secondary text-sm text-truncate"
                          >${contactList[i].userAddress}</span
                        >
                      </div>
                    </div>

                    <div
                      class="d-flex flex-wrap gap-2 mt-3 pt-2 border-top border-light-subtle"
                    >
                      <span
                        class="badge rounded-pill bg-primary text-white fw-medium text-xs text-capitalize"
                        >${contactList[i].userGroup}</span
                      >
                      <span
                        class="badge rounded-pill bg-danger text-white fw-medium text-xs text-capitalize"
                        >${contactList[i].userEm}</span
                      >
                    </div>
                  </div>

                  <div
                    class="card-footer bg-light p-3 d-flex align-items-center justify-content-between border-0"
                  >
                    <div class="d-flex align-items-center gap-2">
                      <a
                        href="tel:01048412120"
                        class="btn btn-icon btn-green-light text-green rounded-3 transition-all-03 p-0"
                        title="Call"
                      >
                        <i class="fas fa-phone fa-sm"></i>
                      </a>
                      <button
                        onclick="emailContact('afnafkm@gmail.com')"
                        class="btn btn-icon btn-violet-light text-violet rounded-3 transition-all-03 p-0"
                        title="Email"
                      >
                        <i class="fas fa-envelope fa-sm"></i>
                      </button>
                      <button
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0"
                        title="Notes"
                      >
                        <i class="fas fa-comment-dots fa-sm"></i>
                      </button>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                    
                      <button
                        onclick="toggleFav(${i})"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-text-amber"
                        title="Favorite"
                      >
                        <i class="far fa-star fa-sm"></i>
                      </button>
                      <button
                        onclick="toggleEm(${i})"
                        class="btn btn-icon btn-rose-light text-rose rounded-3 transition-all-03 p-0"
                        title="Emergency"
                      >
                        <i class="fas fa-heart-pulse fa-sm"></i>
                      </button>
                      <button
                        onclick="editContactHandler('contact_1')"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-bg-indigo-light hover-text-indigo"
                        title="Edit"
                      >
                        <i class="fas fa-pen fa-sm"></i>
                      </button>
                      <button
                        onclick="deleteContactHandler('contact_1')"
                        class="btn btn-icon btn-light text-secondary rounded-3 transition-all-03 p-0 hover-bg-rose-light hover-text-rose"
                        title="Delete"
                      >
                        <i class="fas fa-trash fa-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
             
             `;
    }
  }
  document.getElementById("contactsContainer").innerHTML = cartona;
}
function deleteItem(index) {
  contactList.splice(index, 1);
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayContactList();
  getFavItems();
  getEmarngList();
  displayeEm();
  displayFav();
  checkItems()
}
