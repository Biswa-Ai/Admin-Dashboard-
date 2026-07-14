import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getDatabase, ref, onValue, get, set, update } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-database.js";

const firebaseConfig = { databaseURL: "https://biswajit-public-app-default-rtdb.firebaseio.com/" };
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Auth check
const checkAuth = () => localStorage.getItem('admin_session') ? showDashboard() : showLogin();
const showLogin = () => { document.getElementById('login-screen').classList.remove('hidden'); document.getElementById('dashboard-screen').classList.add('hidden'); };
const showDashboard = () => { document.getElementById('login-screen').classList.add('hidden'); document.getElementById('dashboard-screen').classList.remove('hidden'); loadData(); };

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const u = document.getElementById('adminUser').value;
    const p = document.getElementById('adminPass').value;
    const snap = await get(ref(db, 'users/' + u));
    if(snap.exists() && snap.val().password === p && snap.val().status === 'admin') {
        localStorage.setItem('admin_session', u);
        showDashboard();
    } else { alert("Access Denied"); }
});

function loadData() {
    onValue(ref(db, 'users'), (snap) => {
        const users = snap.val();
        const container = document.getElementById('stats');
        container.innerHTML = `<div class="card">Total Users: ${Object.keys(users).length}</div>`;
    });
}

window.showSection = (id) => {
    document.querySelectorAll('#content-area > div').forEach(d => d.classList.add('hidden'));
    document.getElementById('view-' + id).classList.remove('hidden');
};

window.logout = () => { localStorage.removeItem('admin_session'); location.reload(); };

checkAuth();
          
