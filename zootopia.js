const role = localStorage.getItem("role");
if(!role) window.location.replace("login.html");

let cases = [
  {id:"ZPD-001",district:"Tundratown",species:"Wolf",detective:"Judy Hopps",status:"Cold",overview:"Missing near hub.",images:["images/wolf.jpg"]},
  {id:"ZPD-002",district:"Canal District",species:"Fox",detective:"Nick Wilde",status:"Active",overview:"Robbery investigation.",images:["images/fox.jpg"]}
];

const caseList = document.getElementById("caseList");
const viewer = document.getElementById("viewer");
const viewerContent = document.getElementById("viewerContent");
const backBtn = document.getElementById("backBtn");

const addBtn = document.getElementById("addBtn");
const addModal = document.getElementById("addModal");
const saveNewCase = document.getElementById("saveNewCase");
const cancelNewCase = document.getElementById("cancelNewCase");

if(role!=="admin") addBtn.style.display="none";


function renderCases(){
  caseList.innerHTML="";
  cases.forEach((c,i)=>{
    caseList.innerHTML+=`
      <div class="case" onclick="openCase(${i})">
        <strong>${c.id}</strong>
        <span>${c.district}</span>
        <span>${c.species}</span>
        <span>${c.detective}</span>
        <span class="status ${c.status.toLowerCase()}">${c.status}</span>
      </div>`;
  });
}


function openCase(i){
  const c = cases[i];
  let imgHTML="";
  c.images.forEach(img=>imgHTML+=`<img src="${img}" class="case-img">`);
  viewer.style.display="block";
  viewerContent.innerHTML=`
    <h2>${c.id} — Case File</h2>
    <p><b>District:</b> ${c.district}</p>
    <p><b>Species:</b> ${c.species}</p>
    <p><b>Detective:</b> ${c.detective}</p>
    <p><b>Status:</b> <span class="status ${c.status.toLowerCase()}">${c.status}</span></p>
    <h3>Overview</h3>
    <p>${c.overview}</p>
    <h3>Images</h3>
    <div class="image-grid">${imgHTML}</div>
    ${role==="admin"?adminEditor(i):""}`;
}


backBtn.addEventListener("click",()=>viewer.style.display="none");


function adminEditor(i){
  const c = cases[i];
  return `
    <hr>
    <h3>Admin Edit</h3>
    <label>Status</label>
    <select id="editStatus">
      <option ${c.status==="Cold"?"selected":""}>Cold</option>
      <option ${c.status==="Active"?"selected":""}>Active</option>
      <option ${c.status==="Closed"?"selected":""}>Closed</option>
    </select>
    <label>Overview</label>
    <textarea id="editOverview">${c.overview}</textarea>
    <label>Add Image URL</label>
    <input id="newImage" placeholder="images/example.jpg">
    <button onclick="saveCase(${i})">Save Changes</button>
  `;
}


function saveCase(i){
  cases[i].status=document.getElementById("editStatus").value;
  cases[i].overview=document.getElementById("editOverview").value;
  const img=document.getElementById("newImage").value.trim();
  if(img) cases[i].images.push(img);
  renderCases();
  openCase(i);
  alert("Case updated!");
}


addBtn.addEventListener("click",()=>addModal.style.display="flex");
cancelNewCase.addEventListener("click",()=>addModal.style.display="none");
saveNewCase.addEventListener("click",()=>{
  const district=document.getElementById("newDistrict").value.trim();
  const species=document.getElementById("newSpecies").value.trim();
  const detective=document.getElementById("newDetective").value.trim();
  const status=document.getElementById("newStatus").value;
  const overview=document.getElementById("newOverview").value.trim();
  const images=document.getElementById("newImages").value.trim();

  if(!district||!species||!detective||!overview||!images){
    alert("All fields are required!");
    return;
  }

  const imgArr=images.split(",").map(i=>i.trim());
  const newId=`ZPD-${String(cases.length+1).padStart(3,"0")}`;
  cases.push({id:newId,district,species,detective,status,overview,images:imgArr});
  renderCases();
  addModal.style.display="none";
  alert(`New case ${newId} added`);
});

renderCases();
