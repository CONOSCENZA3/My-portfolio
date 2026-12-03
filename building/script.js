const dialog = document .getElementById("myDialog");


document.getElementById("OpenBtn") .addEventListener("click", () => { 
    dialog.showModal();
});

document.getElementById("CloseBtn") .addEventListener("click", () => { 
    dialog.close();
});