let fullNameInput = document.getElementById("fullName");
let EmailInput = document.getElementById("Email");
let phoneNumberInput = document.getElementById("phoneNumber");
let AddressInput = document.getElementById("Address");
let isFavorite = document.getElementById("Favorite");
let isEmergency = document.getElementById("Emergency");
let notesInput=document.getElementById("Notes");
let GroupInput = document.getElementById("Group");
let lightContainer = document.querySelector(".lightContainer");
let openCard = document.querySelector(".openCard");
let side_card_fav = document.querySelector(".side-card-empty-fav");
let side_card_emer = document.querySelector(".side-card-empty-emer");
const modalClose = document.querySelector(".modal-close");
const contacttag = document.querySelector(".contact-tag");
let btnSave = document.getElementById("btnSave");
let btnUpdate = document.getElementById("btnUpdate");
let rowData = document.getElementById("row-data");
let items = [];
let contactsCount = document.getElementById("contactsCount");
let Total = document.getElementById("total");
let favoriteCount = document.getElementById("favoriteCount");
let emergencyCount = document.getElementById("emergencyCount");
let dataFav = document.getElementById("userFav");
let dataEmer = document.getElementById("userEmer");
let searchInput = document.querySelector(".search-input");

var currentIndex = 0;

items = JSON.parse(localStorage.getItem("data")) || [];
display();
contactsCount.textContent = items.length;
Total.textContent = items.length;
FavoriteCount();
EmergencyCount();
displayFav();
displayemer();

modalClose.addEventListener("click", function () {
  lightContainer.classList.add("d-none");
});
openCard.addEventListener("click", function () {
  lightContainer.classList.remove("d-none");
});
document.getElementById("cancelModalBtn").addEventListener("click",function(){
   lightContainer.classList.add("d-none");
})


btnSave.addEventListener("click", function () {
if(validiationInput(fullNameInput ,'msgName')&&
validiationInput(EmailInput ,'msgEmail')&&
validiationInput(phoneNumberInput ,'msgPhone')&&
validiationInput(AddressInput ,'msgAddress')&&
validiationInput(GroupInput ,'msgGroup')){

    let content = {
    name: fullNameInput.value,
    email: EmailInput.value,
    phone: phoneNumberInput.value,
    address: AddressInput.value,
    favorite: isFavorite.checked,
    emergency: isEmergency.checked,
    group: GroupInput.value,
    notes:notesInput.value,
  };

  items.push(content);
  localStorage.setItem("data", JSON.stringify(items));
Swal.fire({
  position: "center",
  icon: "success",
  title:"Added!",
  text: "Contact has been added seccessfully",
  showConfirmButton: false,
  timer: 1500
});
  display();
  contactsCount.textContent = items.length;
  FavoriteCount();
  EmergencyCount();
  Total.textContent = items.length;
  displayFav();
  displayemer();
  clear();
  lightContainer.classList.add("d-none");
}
}









);

function display() {
  let cartona = ``;
  for (var i = 0; i < items.length; i++) {
    cartona += ` 
 <div class="col-sm-12 col-md-6">
  <div class="contact-card h-100">
    <div class="d-flex align-items-center gap-2 mb-3">
      <div class="contact-avatar-wrap">
        <div class="contact-avatar">${items[i].name.split(" ")[0].charAt(0)}${items[i].name.split(" ")[0].charAt(1)}</div>
      
${
  items[i].favorite
    ? `       <span class="badge-icon badge-fav">
          <i class="fa-solid fa-star"></i>
        </span>`
    : ""
}
        ${
          items[i].emergency
            ? `
        <span class="badge-icon badge-emg">
          <i class="fa-solid fa-heart"></i>
        </span>`
            : ""
        }
      </div>
      <div>
        <h5 class="contact-name">${items[i].name}</h5>
        <div class="contact-line">
          <span class="contact-icon-wrap contact-icon-phone">
            <i class="fa-solid fa-phone"></i>
          </span>
          <span>${items[i].phone}</span>
        </div>
      </div>
    </div>

    <div class="contact-line mb-2">
      <span class="contact-icon-wrap contact-icon-mail">
        <i class="fa-solid fa-envelope"></i>
      </span>
      <span>${items[i].email}</span>
    </div>

    <div class="contact-line mb-3">
      <span class="contact-icon-wrap contact-icon-location">
        <i class="fa-solid fa-location-dot"></i>
      </span>
      <span>${items[i].address}</span>
    </div>

    <div class="d-flex gap-2 flex-wrap mb-1">
      <span class="contact-tag">${items[i].group}</span>
      ${
        items[i].emergency
          ? `
      <span class="contact-tag tag-emergency">
        <i class="fa-solid fa-heart-pulse"></i> Emergency
      </span>`
          : ""
      }
    </div>

    <div class="contact-actions d-flex justify-content-between align-items-center mt-3">
      <div class="d-flex gap-2">
        <button class="action-btn action-call"><i class="fa-solid fa-phone"></i></button>
        <button class="action-btn action-mail"><i class="fa-solid fa-envelope"></i></button>
      </div>
      <div class="d-flex gap-2">
     <button onclick="updateFav(${i})" class="action-btn ${items[i].favorite ? "action-fav-active" : "action-fav"}">
  <i class="fa-${items[i].favorite ? "solid" : "regular"} fa-star"></i>
</button>
        <button onclick="updateEmer(${i})" class="action-btn ${items[i].emergency ? `action-emg-active` : `action-emg`}">
          <i class="fa-${items[i].emergency ? "solid" : "regular"} fa-heart"></i>
        </button>
        <button class="action-btn action-edit" onclick="setUpdate(${i})" ><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn action-delete " onclick="deleteItem(${i})" ><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  </div>
</div>
`;
  }
  document.getElementById("row-data").innerHTML = cartona;
}
function deleteItem(index) {

    const swalWithBootstrapButtons = Swal.mixin({
         customClass: {
        confirmButton: "btn btn-success mx-2 ",
        cancelButton: "btn btn-danger mx-2"
    },
    buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete this contact? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {

        if (result.isConfirmed) {

           
            items.splice(index, 1);

            localStorage.setItem("data", JSON.stringify(items));

            display();

            contactsCount.textContent = items.length;
            Total.textContent = items.length;

            FavoriteCount();
            EmergencyCount();

            displayFav();
            displayemer();

           
            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Contact has been deleted.",
                icon: "success",
                 showConfirmButton: false,
                timer: 1500
            });

        }

        
    });
}

function FavoriteCount() {
  favoriteCount.textContent = items.filter(
    (item) => item.favorite === true,
  ).length;
}
function EmergencyCount() {
  emergencyCount.textContent = items.filter(
    (items) => items.emergency === true,
  ).length;
}
function updateFav(index) {
  items[index].favorite = !items[index].favorite;
  localStorage.setItem("data", JSON.stringify(items));
  FavoriteCount();
  display();
  displayFav();
}
function updateEmer(index) {
  items[index].emergency = !items[index].emergency;
  localStorage.setItem("data", JSON.stringify(items));
  display();
  displayemer();
  EmergencyCount();
}
function displayemer() {
  let hasEmergency = false;
  let cartona = "";

  for (let i = 0; i < items.length; i++) {
    if (items[i].emergency) {
      hasEmergency = true;

      cartona += `
                <div class="mini-contact-card my-2 mx-3">
                    <div class="mini-avatar">
                        ${items[i].name.split(" ")[0].charAt(0)}
                    </div>

                    <div class="mini-info">
                        <h6 class="mini-name">${items[i].name}</h6>
                        <span class="mini-phone">${items[i].phone}</span>
                    </div>

                    <button class="mini-call-btn mini-call-red">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                </div>
            `;
    }
  }

  if (!hasEmergency) {
    document.getElementById("userEmer").innerHTML =
      `<p class="side-card-empty-emer text-secondary">
                No emergency contacts yet
            </p>`;
  } else {
    document.getElementById("userEmer").innerHTML = cartona;
  }
}
function displayFav() {
  let cartona = ``;
  let hasFavorite = false;
  for (var i = 0; i < items.length; i++) {
    if (items[i].favorite) {
      hasFavorite = true;
      cartona += `
    <div class="mini-contact-card my-2 mx-3">
                    <div class="mini-avatar">
                        ${items[i].name.split(" ")[0].charAt(0)}
                    </div>

                    <div class="mini-info">
                        <h6 class="mini-name">${items[i].name}</h6>
                        <span class="mini-phone">${items[i].phone}</span>
                    </div>

                    <button class="mini-call-btn mini-call-red">
                        <i class="fa-solid fa-phone"></i>
                    </button>
                </div>
    
    `;
    }
  }
  if (!hasFavorite) {
    document.getElementById("userFav").innerHTML =
      `<p class="side-card-empty-emer text-secondary">
               No favorites yet
            </p>`;
  } else {
    document.getElementById("userFav").innerHTML = cartona;
  }
}
function search() {
  let term = searchInput.value;
  let cartona = "";
  for (var i = 0; i < items.length; i++) {
    if (
      items[i].name.toLowerCase().includes(term.toLowerCase()) ||
      items[i].phone.includes(term) ||
      items[i].email.includes(term)
    ) {
      cartona += ` 
 <div class="col-sm-12 col-md-6">
  <div class="contact-card h-100">
    <div class="d-flex align-items-center gap-2 mb-3">
      <div class="contact-avatar-wrap">
        <div class="contact-avatar">${items[i].name.split(" ")[0].charAt(0)}${items[i].name.split(" ")[0].charAt(1)}</div>
      
${
  items[i].favorite
    ? `       <span class="badge-icon badge-fav">
          <i class="fa-solid fa-star"></i>
        </span>`
    : ""
}
        ${
          items[i].emergency
            ? `
        <span class="badge-icon badge-emg">
          <i class="fa-solid fa-heart"></i>
        </span>`
            : ""
        }
      </div>
      <div>
        <h5 class="contact-name">${items[i].name}</h5>
        <div class="contact-line">
          <span class="contact-icon-wrap contact-icon-phone">
            <i class="fa-solid fa-phone"></i>
          </span>
          <span>${items[i].phone}</span>
        </div>
      </div>
    </div>

    <div class="contact-line mb-2">
      <span class="contact-icon-wrap contact-icon-mail">
        <i class="fa-solid fa-envelope"></i>
      </span>
      <span>${items[i].email}</span>
    </div>

    <div class="contact-line mb-3">
      <span class="contact-icon-wrap contact-icon-location">
        <i class="fa-solid fa-location-dot"></i>
      </span>
      <span>${items[i].address}</span>
    </div>

    <div class="d-flex gap-2 flex-wrap mb-1">
      <span class="contact-tag">${items[i].group}</span>
      ${
        items[i].emergency
          ? `
      <span class="contact-tag tag-emergency">
        <i class="fa-solid fa-heart-pulse"></i> Emergency
      </span>`
          : ""
      }
    </div>

    <div class="contact-actions d-flex justify-content-between align-items-center mt-3">
      <div class="d-flex gap-2">
        <button class="action-btn action-call"><i class="fa-solid fa-phone"></i></button>
        <button class="action-btn action-mail"><i class="fa-solid fa-envelope"></i></button>
      </div>
      <div class="d-flex gap-2">
     <button onclick="updateFav(${i})" class="action-btn ${items[i].favorite ? "action-fav-active" : "action-fav"}">
  <i class="fa-${items[i].favorite ? "solid" : "regular"} fa-star"></i>
</button>
        <button onclick="updateEmer(${i})" class="action-btn ${items[i].emergency ? `action-emg-active` : `action-emg`}">
          <i class="fa-${items[i].emergency ? "solid" : "regular"} fa-heart"></i>
        </button>
        <button class="action-btn action-edit" onclick="setUpdate(${i})" ><i class="fa-solid fa-pen"></i></button>
        <button class="action-btn action-delete " onclick="deleteItem(${i})" ><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  </div>
</div>
`;
    }
  }
  document.getElementById("row-data").innerHTML = cartona;
}
function setUpdate(index) {
  currentIndex=index;
  fullNameInput.value=items[index].name;
  phoneNumberInput.value=items[index].phone;
EmailInput.value=items[index].email;
AddressInput.value=items[index].address;
GroupInput.value=items[index].group;
notesInput.value=items[index].notes;
isFavorite.checked=items[index].favorite;
isEmergency.checked=items[index].emergency;
  
  
  btnSave.classList.add("d-none");
  btnUpdate.classList.remove("d-none");
  lightContainer.classList.remove("d-none");
}




btnUpdate.addEventListener("click", updateContent);

function setUpdate(index) {
    currentIndex = index;

    fullNameInput.value = items[index].name;
    phoneNumberInput.value = items[index].phone;
    EmailInput.value = items[index].email;
    AddressInput.value = items[index].address;
    GroupInput.value = items[index].group;
    notesInput.value = items[index].notes || "";

    isFavorite.checked = items[index].favorite;
    isEmergency.checked = items[index].emergency;

    btnSave.classList.add("d-none");
    btnUpdate.classList.remove("d-none");

    lightContainer.classList.remove("d-none");
}

function updateContent() {
if(validiationInput(fullNameInput ,'msgName')&&
validiationInput(EmailInput ,'msgEmail')&&
validiationInput(phoneNumberInput ,'msgPhone')&&
validiationInput(AddressInput ,'msgAddress')&&
validiationInput(GroupInput ,'msgGroup')){
  let content = {
        name: fullNameInput.value,
        email: EmailInput.value,
        phone: phoneNumberInput.value,
        address: AddressInput.value,
        favorite: isFavorite.checked,
        emergency: isEmergency.checked,
        group: GroupInput.value,
        notes: notesInput.value,
    };

    items.splice(currentIndex, 1, content);

    localStorage.setItem("data", JSON.stringify(items));
Swal.fire({
  position: "center",
  icon: "success",
  title:"Updated!",
  text: "Contact has been update seccessfully",
  showConfirmButton: false,
  timer: 1500
});
    display();
    contactsCount.textContent = items.length;
    Total.textContent = items.length;

    FavoriteCount();
    EmergencyCount();
    displayFav();
    displayemer();

    clear();

    lightContainer.classList.add("d-none");

    btnSave.classList.remove("d-none");
    btnUpdate.classList.add("d-none");
}
}

function validiationInput(elemnt ,msgId){
  var text=elemnt.value;
  var regex={
    fullName:/^[a-zA-Z\u0600-\u06FF]{2,}(?:\s+[a-zA-Z\u0600-\u06FF]{2,})+$/,
phoneNumber:/^01[0125][0-9]{8}$/,
Email:/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
Address:/^[\s\S]{5,}$/,
Group:/^(Family|Work|Friends|Other)$/,
Notes:/^[a-zA-Z0-9\s\u0600-\u06FF.,!?()-]{0,200}$/,
  }
  var msg=document.getElementById(msgId);
if(regex[elemnt.id].test(text)==true){
  elemnt.classList.add("is-valid");
  elemnt.classList.remove("is-invalid");
  msg.classList.add("d-none");
  return true;
}
else{
    elemnt.classList.remove("is-valid");
  elemnt.classList.add("is-invalid");
  msg.classList.remove("d-none");
  return false
}
}


function clear() {
  fullNameInput.value = null;
  EmailInput.value = null;
  phoneNumberInput.value = null;
  AddressInput.value = null;
  isFavorite.checked = false;
  isEmergency.checked = false;
  GroupInput.value = null;
}
