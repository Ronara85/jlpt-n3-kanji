
function searchKanji(){
let input = document.getElementById("search").value.toLowerCase();
let rows = document.querySelectorAll("#kanjiTable tbody tr");

rows.forEach(row=>{
let text = row.innerText.toLowerCase();
row.style.display = text.includes(input) ? "" : "none";
});
}
