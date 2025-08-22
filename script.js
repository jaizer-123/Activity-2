const nameInput = document.getElementById('name');
const jobTitleInput = document.getElementById('jobTitle');
const favColorInput = document.getElementById('favColor');
const submitBtn = document.getElementById('submitBtn');

const profileCard = document.getElementById('profileCard');
const cardName = document.getElementById('cardName');
const cardJobTitle = document.getElementById('cardJobTitle');
const likeBtn = document.getElementById('likeBtn');
const likesCount = document.getElementById('likesCount');

let likes = 0;

nameInput.addEventListener('input', () => {
    cardName.textContent = nameInput.value || 'Name';
});

jobTitleInput.addEventListener('input', () => {
    cardJobTitle.textContent = jobTitleInput.value || 'Student Number';
});

favColorInput.addEventListener('input', () => {
    profileCard.style.borderColor = favColorInput.value;
});

submitBtn.addEventListener('click', (e) => {

    e.preventDefault(); 
    
   
    cardName.textContent = nameInput.value;
    cardJobTitle.textContent = jobTitleInput.value;
    profileCard.style.borderColor = favColorInput.value;

    // Reset profile card fields
    cardName.textContent = 'Name';
    cardJobTitle.textContent = 'Student Number';
    likesCount.textContent = '0';
    profileCard.style.backgroundColor = '';

    // Reset input fields
    nameInput.value = '';
    jobTitleInput.value = '';
    favColorInput.value = '#000000'; // or set to default color
});

likeBtn.addEventListener('click', () => {
    likes++;
    likesCount.textContent = likes;
});

profileCard.addEventListener('mouseover', () => {
    profileCard.style.boxShadow = `0 0 10px 5px ${favColorInput.value}`;
});

profileCard.addEventListener('mouseout', () => {
    profileCard.style.boxShadow = 'none';
});