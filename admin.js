const DB='shetimitra_v1';
const $=id=>document.getElementById(id);
const emptyData={users:[],jobs:[],bookings:[]};
let data=readData();

function readData(){return JSON.parse(localStorage.getItem(DB)||JSON.stringify(emptyData))}
function esc(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]))}
function save(){localStorage.setItem(DB,JSON.stringify(data));render()}
function toast(message){$('adminToast').textContent=message;$('adminToast').classList.remove('hidden');setTimeout(()=>$('adminToast').classList.add('hidden'),2600)}
function person(username){return data.users.find(user=>user.username===username)}
function renderMetrics(){
 $('farmerCount').textContent=data.users.filter(user=>user.role==='farmer').length;
 $('workerCount').textContent=data.users.filter(user=>user.role==='worker').length;
 $('availableCount').textContent=data.users.filter(user=>user.role==='worker'&&user.available).length;
 $('openJobCount').textContent=data.jobs.filter(job=>job.status==='Open').length;
 $('pendingCount').textContent=data.bookings.filter(booking=>booking.status==='Requested').length;
}
function renderPeople(){
 const query=$('peopleSearch').value.trim().toLowerCase(),role=$('roleFilter').value;
 const users=data.users.filter(user=>(role==='all'||user.role===role)&&(`${user.name} ${user.username} ${user.village} ${user.skills||''}`).toLowerCase().includes(query));
 $('peopleSummary').textContent=`${users.length} of ${data.users.length} people`;
 $('peopleList').innerHTML=users.length?users.map(user=>{
  const isWorker=user.role==='worker';
  return `<article class="item admin-record"><div class="admin-record-head"><div><span class="pill">${isWorker?'Worker':'Farmer'}</span><h3>${esc(user.name)}</h3></div>${isWorker?`<span class="pill ${user.available?'pill-positive':'pill-muted'}">${user.available?'Available':'Unavailable'}</span>`:''}</div><p><b>Username:</b> ${esc(user.username)}</p><p><b>Village:</b> ${esc(user.village)}</p><p><b>Phone:</b> ${esc(user.phone||'Not provided')}</p>${isWorker?`<p><b>Skills:</b> ${esc(user.skills||'Not listed')} • <b>Expected wage:</b> ₹${user.wage||'Negotiable'} / day</p><div class="actions"><button class="secondary" data-action="toggle-availability" data-username="${esc(user.username)}">Mark ${user.available?'unavailable':'available'}</button></div>`:''}</article>`;
 }).join(''):'<div class="empty">No matching people found.</div>';
}
function renderJobs(){
 const query=$('jobSearch').value.trim().toLowerCase();
 const jobs=data.jobs.filter(job=>`${job.type} ${job.village} ${person(job.farmer)?.name||job.farmer}`.toLowerCase().includes(query));
 $('jobList').innerHTML=jobs.length?jobs.map(job=>`<article class="item admin-record"><div class="admin-record-head"><div><span class="pill ${job.status==='Open'?'pill-positive':'pill-muted'}">${esc(job.status)}</span><h3>${esc(job.type)}</h3></div><span class="pill">${job.count} workers</span></div><p><b>Farmer:</b> ${esc(person(job.farmer)?.name||job.farmer)}</p><p><b>Village/date:</b> ${esc(job.village)} • ${esc(job.date)}</p><p><b>Wage:</b> ₹${job.wage}/day${job.details?` • ${esc(job.details)}`:''}</p><div class="actions"><button class="secondary" data-action="toggle-job" data-id="${esc(job.id)}">${job.status==='Open'?'Close job':'Reopen job'}</button></div></article>`).join(''):'<div class="empty">No matching jobs found.</div>';
}
function renderRequests(){
 const filter=$('requestFilter').value;
 const requests=data.bookings.filter(booking=>filter==='all'||booking.status===filter);
 $('requestList').innerHTML=requests.length?requests.map(booking=>{
  const worker=person(booking.worker),farmer=person(booking.farmer),job=data.jobs.find(item=>item.id===booking.job);
  return `<article class="item admin-record"><div class="admin-record-head"><div><span class="pill ${booking.status==='Requested'?'pill-pending':booking.status==='Accepted'?'pill-positive':'pill-muted'}">${esc(booking.status)}</span><h3>${esc(job?.type||'Direct worker request')}</h3></div></div><p><b>Worker:</b> ${esc(worker?.name||booking.worker)} • ${esc(worker?.username||booking.worker)}</p><p><b>Farmer:</b> ${esc(farmer?.name||booking.farmer)} • ${esc(farmer?.village||'')}</p>${job?`<p><b>Job:</b> ${esc(job.village)} • ${esc(job.date)} • ₹${job.wage}/day</p>`:'<p>Direct contact request (not linked to a job post).</p>'}${booking.status==='Requested'?`<div class="actions"><button data-action="set-request" data-id="${esc(booking.id)}" data-status="Accepted">Accept</button><button class="secondary" data-action="set-request" data-id="${esc(booking.id)}" data-status="Declined">Decline</button></div>`:''}</article>`;
 }).join(''):'<div class="empty">No requests to show.</div>';
}
function render(){renderMetrics();renderPeople();renderJobs();renderRequests()}

$('peopleSearch').addEventListener('input',renderPeople);
$('roleFilter').addEventListener('change',renderPeople);
$('jobSearch').addEventListener('input',renderJobs);
$('requestFilter').addEventListener('change',renderRequests);
document.addEventListener('click',event=>{
 if(!(event.target instanceof Element))return;
 const button=event.target.closest('button[data-action]');
 if(!button)return;
 if(button.dataset.action==='toggle-availability'){
  const worker=person(button.dataset.username);
  if(!worker||worker.role!=='worker')throw new Error('Worker record not found.');
  worker.available=!worker.available;
  save();
  toast(`Worker marked ${worker.available?'available':'unavailable'}.`);
 }else if(button.dataset.action==='toggle-job'){
  const job=data.jobs.find(item=>item.id===button.dataset.id);
  if(!job)throw new Error('Job record not found.');
  job.status=job.status==='Open'?'Closed':'Open';
  save();
  toast(`Job ${job.status.toLowerCase()}.`);
 }else if(button.dataset.action==='set-request'){
  const request=data.bookings.find(item=>item.id===button.dataset.id);
  if(!request)throw new Error('Request record not found.');
  request.status=button.dataset.status;
  save();
  toast(`Request ${request.status.toLowerCase()}.`);
 }
});
window.addEventListener('storage',event=>{if(event.key===DB){data=readData();render()}});
render();
