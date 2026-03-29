
let api="http://localhost:3000/users"

window.addEventListener("load", () => {
  axios.get(api)
    .then(res => {
      res.data.forEach(user => {
        displayUserOnScreen(user); // each user has an id
      });
    })
    .catch(err => console.error(err));
});
const userList = document.querySelector("#userList");

const form = document.querySelector("#userForm");
form.addEventListener("submit", handleFormSubmit);


function handleFormSubmit(event) {
  event.preventDefault()
  const userDetails = {
    username: event.target.username.value,
    email: event.target.email.value,
    phone: event.target.phone.value,
  };
  
  axios
    .post(
     api,
      userDetails
    )
    .then((response) => displayUserOnScreen(response.data))
    .catch((error) => console.log(error));


  // Clearing the input fields
  event.target.reset();
}

function displayUserOnScreen(userDetails) {
  const li = document.createElement("li");
  li.innerText=`${userDetails.username} - ${userDetails.email} - ${userDetails.phone}`
    

  //edit button
const editBtn = document.createElement("button");
  editBtn.appendChild(document.createTextNode("Edit"));
  li.appendChild(editBtn);
  //deletebutton
  const deleteBtn = document.createElement("button");
  deleteBtn.appendChild(document.createTextNode("Delete"));
  li.appendChild(deleteBtn);

  

  
  userList.appendChild(li);
//delete btn
  deleteBtn.addEventListener("click", function (event) {
    event.preventDefault()
    userList.removeChild(event.target.parentElement);
    axios.delete(`${api}/${userDetails.id}`)
    .then(() => {  
        console.log("Deleted from db"); }) 
        .catch(err => console.error(err));
   });

  editBtn.addEventListener("click", function () {
     editBtn.style.display = "none";
    deleteBtn.style.display = "none";
    li.textContent=""
    

    let newUsernameInput=document.createElement("input")
    newUsernameInput.value=userDetails.username;
    li.appendChild(newUsernameInput)
    let newEmailInput=document.createElement("input")
    newEmailInput.value=userDetails.email;
    li.appendChild(newEmailInput);
    let newPhoneInput=document.createElement("input")
    newPhoneInput.value=userDetails.phone;
    li.appendChild(newPhoneInput)
    
    const updatebtn=document.createElement("button")
    updatebtn.innerText="Update"
    li.appendChild(updatebtn)

    updatebtn.addEventListener("click",(event)=>{
      event.preventDefault()
      li.textContent=""
      li.innerText=`${newUsernameInput.value} - ${newEmailInput.value} - ${newPhoneInput.value}`
      
      li.appendChild(editBtn)
      li.appendChild(deleteBtn)
      editBtn.style.display = "inline-block";
    deleteBtn.style.display = "inline-block";
    
    userDetails.username=newUsernameInput.value
    userDetails.email=newEmailInput.value
    userDetails.phone=newPhoneInput.value

    axios.put(`${api}/${userDetails.id}`,
        { 
            username: userDetails.username, 
            email: userDetails.email,
             phone: userDetails.phone }) 
             .then(() => console.log("Updated in CrudCrud")) 
             .catch(err => console.error(err))

    })
    
    

  });
}


