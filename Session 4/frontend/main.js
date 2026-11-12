const form = document.getElementById('form');
const showbtn = document.getElementById('btn-show-form');
const sectionForm = document.getElementById('section-form');
const nameINP = document.getElementById('game-name');
const platINP = document.getElementById('game-platform');
const cancel = document.getElementById('btn-cancel-form');
const tbody = document.getElementById('table-games-body');
const submitbtn = document.getElementById('submitbtn');
const toast = document.querySelector('.successT');
const formTitle = document.getElementById('form-title');
const APIpath = "../backend/Controllers/gameController.php";
let toastTimer;
let editingId = null;

function showToast(message, isError = false){
    if (!toast) return;

    toast.textContent = message;
    toast.classList.toggle('bg-red-500', isError);
    toast.classList.toggle('bg-green-500', !isError);
    toast.classList.remove('hidden');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}


function isLoading(loading){
    submitbtn.disabled = loading;
    submitbtn.textContent = loading ? "Saving..." : (editingId === null ? "Save" : "Update game");
}

function resetForm(){
    form.reset();
    editingId = null;
    document.getElementById('game-id').value = '';
    formTitle.textContent = 'Add a Game';
    submitbtn.textContent = 'Save';
    sectionForm.hidden = true;
}


class API{
    get(){
        fetch(APIpath)
        .then(res => {
            if (!res.ok) throw new Error('Unable to load games.');
            return res.json();
        })
        .then(games =>{
            tbody.innerHTML = '';
            games.forEach(game => {
                const row = document.createElement('tr');
                row.className = 'hover:bg-gray-50 transition-colors';
                [game.id, game.name, game.platform].forEach(value => {
                    const cell = document.createElement('td');
                    cell.className = 'p-4 text-sm text-gray-700';
                    cell.textContent = value;
                    row.appendChild(cell);
                });

                const actions = document.createElement('td');
                actions.className = 'p-4';
                const actionGroup = document.createElement('div');
                actionGroup.className = 'flex justify-end gap-2';
                const edit = document.createElement('button');
                edit.type = 'button';
                edit.textContent = 'Edit';
                edit.className = 'rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-medium text-blue-700 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500';
                edit.setAttribute('aria-label', `Edit ${game.name}`);
                edit.addEventListener('click', () => this.startEdit(game));
                const remove = document.createElement('button');
                remove.type = 'button';
                remove.textContent = 'Delete';
                remove.className = 'rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500';
                remove.setAttribute('aria-label', `Delete ${game.name}`);
                remove.addEventListener('click', () => this.delete(game));
                actionGroup.append(edit, remove);
                actions.appendChild(actionGroup);
                row.appendChild(actions);
                tbody.appendChild(row);
            });
        })
        .catch(error => {
            console.error(error);
            showToast(error.message || 'Unable to load games.', true);
        });
    }

    post(){
        const isUpdate = editingId !== null;
        fetch(APIpath, {
            method: isUpdate ? "PUT" : "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                ...(isUpdate ? {id: editingId} : {}),
                name: nameINP.value,
                platform: platINP.value
            })
        })
        .then(async res => {
            const result = await res.json();
            if (!res.ok) throw new Error(result.message || 'Unable to save the game.');
            return result;
        })
        .then(() => {
            const message = isUpdate ? 'Game updated successfully.' : 'Game added successfully.';
            resetForm();
            this.get();
            showToast(message);
        })
        .catch(error => {
            console.error(error);
            showToast(error.message || 'Unable to save the game.', true);
        })
        .finally(()=>{
            isLoading(false);
        });
    }

    startEdit(game){
        editingId = game.id;
        document.getElementById('game-id').value = game.id;
        nameINP.value = game.name;
        platINP.value = game.platform;
        formTitle.textContent = 'Update Game';
        submitbtn.textContent = 'Update game';
        sectionForm.hidden = false;
        sectionForm.scrollIntoView({behavior: 'smooth', block: 'start'});
        nameINP.focus();
    }

    delete(game){
        if (!window.confirm(`Delete “${game.name}”? This cannot be undone.`)) return;
        fetch(`${APIpath}?id=${encodeURIComponent(game.id)}`, {method: 'DELETE'})
            .then(async res => {
                const result = await res.json();
                if (!res.ok) throw new Error(result.message || 'Unable to delete the game.');
                return result;
            })
            .then(result => {
                if (editingId === game.id) resetForm();
                this.get();
                showToast(result.message || 'Game deleted successfully.');
            })
            .catch(error => {
                console.error(error);
                showToast(error.message || 'Unable to delete the game.', true);
            });
    }
}
const APIobj = new API();
document.addEventListener("DOMContentLoaded",()=>{
    APIobj.get();
})
showbtn.addEventListener("click", ()=>{
    resetForm();
    sectionForm.hidden = false;
})
cancel.addEventListener("click", ()=>{
    resetForm();
})
form.addEventListener("submit", (e)=>{
    e.preventDefault();
    isLoading(true);
    APIobj.post();
})
