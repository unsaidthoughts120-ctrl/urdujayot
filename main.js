const videoGrid = document.getElementById('video-grid');
let videos = JSON.parse(localStorage.getItem('videos') || '[]');

function renderVideos() {
  videoGrid.innerHTML = '';
  const sortedVideos = [...videos].sort((a,b)=>b.featured-a.featured);
  sortedVideos.forEach((vid,index)=>{
    const div = document.createElement('div');
    div.className = 'vcard';
    div.innerHTML = `
      <video class="vthumb" src="${vid.data}" controls onclick="incrementView(${index})"></video>
      <div class="vcard-body">
        <div class="vtitle">${vid.title}</div>
        <div class="vmeta">
          <div class="vmeta-item">Views: <span>${vid.views||0}</span></div>
          ${vid.featured?'<div class="vfeatured-badge">Featured</div>':''}
          <div class="vmeta-item">Link: <input type="text" readonly value="${vid.url}" onclick="this.select()"></div>
        </div>
      </div>
    `;
    videoGrid.appendChild(div);
  });
}

function incrementView(index){
  videos[index].views = (videos[index].views||0)+1;
  localStorage.setItem('videos',JSON.stringify(videos));
  renderVideos();
}

renderVideos();