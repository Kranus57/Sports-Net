// Theme Toggle
function toggleTheme(){
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
}
window.onload = () => {
  if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
};

// Like & Comment
function likePost(btn){
  let count = parseInt(btn.dataset.count || "0");
  count++;
  btn.dataset.count = count;
  btn.innerText = `👍 ${count}`;
}
function addComment(postId){
  const input = document.getElementById(`commentInput-${postId}`);
  const text = input.value.trim();
  if(!text) return;
  const list = document.getElementById(`commentList-${postId}`);
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
  input.value="";
}

// Search filter for posts
function searchPosts(){
  const query = document.getElementById("searchInput").value.toLowerCase();
  document.querySelectorAll(".post").forEach(post=>{
    post.style.display = post.innerText.toLowerCase().includes(query) ? "" : "none";
  });
}

// Profile editing
function editSkill(){
  const skill = prompt("Enter a new skill:");
  if(!skill) return;
  const list = document.getElementById("skillsList");
  const li = document.createElement("li");
  li.textContent = skill;
  list.appendChild(li);
}
