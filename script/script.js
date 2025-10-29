

// button api

function activeclass(){
  const remoeclass=document.getElementsByClassName('active')
  for(let btn of remoeclass){
    btn.classList.remove('active')
  }
}


function lodecatarory() {
    // fetch

    fetch('https://openapi.programming-hero.com/api/phero-tube/categories')
        .then((res) => res.json())
        .then((data) => displaycata(data.categories))
}
// video card api

function videocard(scarchmy = "") {
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${scarchmy}`)
        .then(res => res.json())
        .then(data => {
          displayvideo(data.videos)
          document.getElementById('btn-all').classList.add('active')
        })
}

const catagoryvideo=(id)=>{
   console.log(id);
   const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`
             
             
   fetch(url)
   .then(res=>res.json())
   .then(data=>{
    
    
    activeclass()
    displayvideo(data.category)
    const cllickbutton=document.getElementById(`btn-${id}`)
    cllickbutton.classList.add("active")
    console.log(cllickbutton)
   })
}



function displaycata(categories) {

    const categoriescon = document.getElementById('categories-con')

    for (let cat of categories) {
        console.log(cat);
        const creatbtn = document.createElement("div")
        creatbtn.innerHTML = `
        <button id="btn-${cat.category_id}" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white " onclick="catagoryvideo(${cat.category_id})">${cat.category}</button>
        `
        categoriescon.appendChild(creatbtn)
    }

}

const lodevideodi = (videoi) =>{
  //  console.log(videoi)   
   const url=`https://openapi.programming-hero.com/api/phero-tube/video/${videoi}`
   fetch(url)
   .then(res=>res.json())
   .then(data=>videodisply(data.video))
}

const videodisply=(video)=>{
  console.log(video);
  document.getElementById('video_modal').showModal()
  const addcard=document.getElementById('con-card')
  addcard.innerHTML=`
  <div class="card bg-base-100 image-full  shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>${video.description}</p>
    
  </div>
</div>
  
  `

  
}

const displayvideo = (videos) => {

    const videoSection = document.getElementById('video-section')
    videoSection.innerHTML="";

    if(videos.length===0){
      videoSection.innerHTML=`
      <div class="col-span-full flex flex-col justify-center items-center py-20">
            <img class="w-[120px]" src="/img/Icon.png" alt="">
            <h2 class="font-bold text-2xl text-center">Oops!! Sorry, There is no <br> content here</h2>
        </div>
      `
    }

    videos.forEach((video) => {
        // console.log(video);

        const videocards = document.createElement("div")
        videocards.innerHTML = `
         <div class="card bg-base-100  ">
            <figure class="relative">
                <img class="w-full h-[150px] object-cover" src="${video.thumbnail}" alt="Shoes" />
                <span class="absolute bottom-2 right-2 bg-black text-white text-sm px-2 rounded">3hrs 56 min ago</span>
            </figure>
            <div class="flex gap-3 px-1 py-5">
                <div class="profil">
                    <div class="avatar">
                        <div class="ring-primary ring-offset-base-100 w-8 rounded-full ring-2 ring-offset-2">
                            <img src="${video.authors[0].profile_picture}" />
                        </div>
                    </div>
                </div>
                <div class="title-body">
                   <h2 class="font-semibold text-xl">${video.title}</h2>
                   <p class="text-sm font-semibold text-gray-400 flex gap-1 ">${video.authors[0].profile_name}
                    ${video.authors[0].verified === true ? 
                      `<img class="w-5 h-5 bg-white"
                    src="https://img.icons8.com/?size=48&id=bE5mRAhk65Br&format=gif&color=f7f7f7" alt="">` : ``}

                   </p>
                   <p class="text-gray-400 text-sm font-semibold ">${video.others.views}</p>
                </div>
            </div>
            <button class="btn btn-block" onclick="lodevideodi('${video.video_id}')">Show Details</button>
        </div>
        `

        videoSection.appendChild(videocards)

    })

}


document.getElementById('search-box').addEventListener('keyup',(e)=>{
       const input=e.target.value;
        videocard(input)
       
})





lodecatarory()
