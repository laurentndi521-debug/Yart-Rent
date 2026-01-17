// VARIABLES
let buttonCreateRequest = document.getElementById('bouton-create-request');
let issue=document.getElementById("issue");
let date=document.getElementById("date");
let statut=document.getElementById('status');
let close=document.getElementById('close');
let dismiss=document.getElementById('annuler');
let form=document.querySelector('form');
let modal=document.getElementById("modal");
let display=document.getElementById("display");
let div=document.createElement('div');
div.classList.add("w-full", "bg-white",  "px-2",  "flex", "flex-col", "lg:items-center", "space-y-2", "py-8", "border-1", "border-gray-300", "lg:flex", "lg:flex-row", "lg:w-full", "lg:justify-between");








let issueUser="";
let dateUser="";
let statusUser="";

// EVENTS
buttonCreateRequest.addEventListener("click", ()=>{
    modal.classList.remove("hidden");
    close.addEventListener("click",()=>{
        modal.classList.add("hidden"); 
    });

    dismiss.addEventListener("click", ()=>{
           modal.classList.add("hidden"); 
        });
   
});


issue.addEventListener("input", (e)=>{
    issueUser=e.target.value;
});

date.addEventListener("input", (e)=>{
    dateUser=e.target.value;
});

statut.addEventListener("input", (e)=>{
    statusUser=e.target.value;
});


form.addEventListener("submit", (e)=>{

    if (issueUser == "" || dateUser == "" || statusUser ==""){
        e.preventDefault();
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Veuillez remplir tous les champs!",
        });
    }else{

        e.preventDefault();
        Swal.fire({
        title: "Félicitations! Une nouvelle donnée a été ajoutée !",
        icon: "success",
        draggable: true,
       
});
        setTimeout(modal.classList.add("hidden"), 8000);
        if (statusUser === "done"){
             div.innerHTML=`
                    <div>
                        <p class="font-bold">${issueUser}</p>
                    </div>
                    <div class="flex items-center justify-between lg:flex items-center lg:space-x-27 lg:mr-2">
                        <p class="">${dateUser}</p>
                        <p class="bg-green-200 text-green-500 px-2 rounded-full">${statusUser}</p>
                        <div class="hidden lg:flex items-center justify-center space-x-2">
                            <p class="border-gray-300 border-2 px-4 py-1 rounded-lg">View</p>
                            <img class="border-gray-300 border-2 rounded-lg" src="assets/images/icons8-plus-26.png" alt="plusS">
                        </div>
                    </div>`;
        display.appendChild(div);

        } else if (statusUser ==="decline"){
             div.innerHTML=`
                    <div>
                        <p class="font-bold">${issueUser}</p>
                    </div>
                    <div class="flex items-center justify-between lg:flex items-center lg:space-x-27 lg:mr-2">
                        <p class="">${dateUser}</p>
                        <p class="bg-red-200 text-red-500 px-2 rounded-full">${statusUser}</p>
                        <div class="hidden lg:flex items-center justify-center space-x-2">
                            <p class="border-gray-300 border-2 px-4 py-1 rounded-lg">View</p>
                            <img class="border-gray-300 border-2 rounded-lg" src="assets/images/icons8-plus-26.png" alt="plusS">
                        </div>
                    </div>`;
        display.appendChild(div);
        }else {
            div.innerHTML=`
                    <div>
                        <p class="font-bold">${issueUser}</p>
                    </div>
                    <div class="flex items-center justify-between lg:flex items-center lg:space-x-27 lg:mr-2">
                        <p class="">${dateUser}</p>
                        <p class="bg-yellow-200 text-yellow-500 px-2 rounded-full">${statusUser}</p>
                        <div class="hidden lg:flex items-center justify-center space-x-2">
                            <p class="border-gray-300 border-2 px-4 py-1 rounded-lg">View</p>
                            <img class="border-gray-300 border-2 rounded-lg" src="assets/images/icons8-plus-26.png" alt="plusS">
                        </div>
                    </div>`;
        display.appendChild(div);
        }
        
    
    }
        

});

