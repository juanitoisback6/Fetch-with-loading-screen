



const loader = document.getElementById("loader");

loader.classList.add("hidden");

const conte = document.getElementById("contenedor");
const body = document.getElementById("body");
const title = document.getElementById("title");
const id = document.getElementById("id");
const button = document.getElementById("button");

const url = 'https://jsonplaceholder.typicode.com/posts';



async function getPosts () {

 try {

   loader.classList.remove("hidden");
    conte.classList.add("hidden");


  const response = await fetch(url);
          if (!response.ok){
           throw new Error(`HTTP ERROR ${response.status}`)
                    }

          const data = await response.json();

  loader.classList.add("hidden");
    conte.classList.remove("hidden");


          return data;
          }

     catch (error) {

          console.error(error.message)
          loader.textContent = "Error charging the data.";
           
     }
}





async function sisa () {

const data =  await getPosts();
if (!data) return;
//esta parte se debe mejorar 
conte.innerHTML = `${data.slice(0, 5)
.map((cosas)=>`<h1 id="titulo"> ${cosas.title} </h1> <br> <p id="cuerpo">${cosas.body}</p>  `).join("")}` 

};




button.addEventListener("click", sisa);


// getPosts().then(data => {
//   if (!data) return;

//   const randomIndex = Math.floor(Math.random() * data.length);

//   id.innerText = data[randomIndex].id;
//   title.innerText = data[randomIndex].title;
//   body.innerText = data[randomIndex].body;
// const firstFive = data.slice(0, 5);
// conte.innerHTML =`${firstFive.map((names)=>`<h1> ${names.title} </h1> <br> <p>${names.body}</p>  `).join("")}`


// });


