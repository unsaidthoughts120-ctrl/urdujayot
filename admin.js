const ADMIN_PASS='1234';
const loginPage=document.getElementById('login-page');
const dashboard=document.getElementById('admin-dashboard');

document.getElementById('login-btn').onclick=()=>{
  const pass=document.getElementById('admin-pass').value;
  if(pass===ADMIN_PASS){
    loginPage.style.display='none';
    dashboard.style.display='flex';
    renderDashboard();
  } else alert('Wrong password');
}

document.getElementById('logout-btn').onclick=()=>{
  dashboard.style.display='none';
  loginPage.style.display='flex';
}

document.querySelectorAll('.aside-item[data-sec]').forEach(item=>{
  item.onclick=()=>{
    document.querySelectorAll('.aside-item').forEach(i=>i.classList.remove('active'));
    item.classList.add('active');
    const sec=item.dataset.sec;
    document.querySelectorAll('.panel-sec').forEach(p=>p.classList.remove('active'));
    document.getElementById(`${sec}-panel`).classList.add('active');
    if(sec==='manage') renderVideoList();
  }
})

document.getElementById('upload-video-btn').onclick=()=>{
  const title=document.getElementById('video-title').value.trim();
  const file=document.getElementById('video-file').files[0];
  const featured=document.getElementById('video-featured').checked;
  if(!title || !file) return alert('Fill title and select file!');

  const reader=new FileReader();
  reader.onload=(e)=>{
    const url=`${Math.random().toString(36).substring(2)}.mp4`;
    let vids=JSON.parse(localStorage.getItem('videos')||'[]');
    vids.push({title,url,data:e.target.result,views:0,featured});
    localStorage.setItem('videos',JSON.stringify(vids));
    document.getElementById('video-title').value='';
    document.getElementById('video-file').value='';
    document.getElementById('video-featured').checked=false;
    renderDashboard();
    alert('Video uploaded!');
  }
  reader.readAsDataURL(file);
}

function renderDashboard(){
  const vids=JSON.parse(localStorage.getItem('videos')||'[]');
  document.getElementById('total-videos').textContent=vids.length;
  document.getElementById('total-views').textContent=vids.reduce((a,b)=>a+b.views,0);
}

function renderVideoList(){
  const container=document.getElementById('video-list');
  const vids=JSON.parse(localStorage.getItem('videos')||'[]');
  container.innerHTML='';
  vids.forEach((v,i)=>{
    const div=document.createElement('div');
    div.className='aform';
    div.innerHTML=`
      <h3>${v.title}</h3>
      <video src="${v.data}" controls style="width:100%"></video>
      <button onclick="editVideo(${i})">Edit Title</button>
      <button onclick="featureVideo(${i})">${v.featured?'Unfeature':'Feature'}</button>
      <button onclick="removeVideo(${i})">Remove</button>
      <p>Link: <input type="text" readonly value="${v.url}" onclick="this.select()"></p>
    `;
    container.appendChild(div);
  });
}

window.featureVideo=i=>{
  let vids=JSON.parse(localStorage.getItem('videos')||'[]');
  vids[i].featured=!vids[i].featured;
  localStorage.setItem('videos',JSON.stringify(vids));
  renderVideoList(); renderDashboard();
}

window.removeVideo=i=>{
  let vids=JSON.parse(localStorage.getItem('videos')||'[]');
  vids.splice(i,1);
  localStorage.setItem('videos',JSON.stringify(vids));
  renderVideoList(); renderDashboard();
}

window.editVideo=i=>{
  let vids=JSON.parse(localStorage.getItem('videos')||'[]');
  const newTitle=prompt('New title:',vids[i].title);
  if(newTitle) vids[i].title=newTitle;
  localStorage.setItem('videos',JSON.stringify(vids));
  renderVideoList(); renderDashboard();
}