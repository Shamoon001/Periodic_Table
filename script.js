
const elements = [
 
    { n: 1, s: "H", name: "Hydrogen", cat: "category1", col: 1, row: 1 },
    { n: 2, s: "He", name: "Helium", cat: "category4", col: 18, row: 1 },
 
    { n: 3, s: "Li", name: "Lithium", cat: "category2", col: 1, row: 2 },
    { n: 4, s: "Be", name: "Beryllium", cat: "category3", col: 2, row: 2 },
    { n: 5, s: "B", name: "Boron", cat: "category5", col: 13, row: 2 },
    { n: 6, s: "C", name: "Carbon", cat: "category1", col: 14, row: 2 },
    { n: 7, s: "N", name: "Nitrogen", cat: "category1", col: 15, row: 2 },
    { n: 8, s: "O", name: "Oxygen", cat: "category1", col: 16, row: 2 },
    { n: 9, s: "F", name: "Fluorine", cat: "category1", col: 17, row: 2 },
    { n: 10, s: "Ne", name: "Neon", cat: "category4", col: 18, row: 2 },
 
    { n: 11, s: "Na", name: "Sodium", cat: "category2", col: 1, row: 3 },
    { n: 12, s: "Mg", name: "Magnesium", cat: "category3", col: 2, row: 3 },
    { n: 13, s: "Al", name: "Aluminum", cat: "category6", col: 13, row: 3 },
    { n: 14, s: "Si", name: "Silicon", cat: "category5", col: 14, row: 3 },
    { n: 15, s: "P", name: "Phosphorus", cat: "category1", col: 15, row: 3 },
    { n: 16, s: "S", name: "Sulfur", cat: "category1", col: 16, row: 3 },
    { n: 17, s: "Cl", name: "Chlorine", cat: "category1", col: 17, row: 3 },
    { n: 18, s: "Ar", name: "Argon", cat: "category4", col: 18, row: 3 }
    
];

const container = document.getElementById('periodic-table-container');


function initTable() {
    elements.forEach(el => {
        const div = document.createElement('div');
        div.className = `element-card ${el.cat}`;
        

        div.style.gridColumn = el.col;
        div.style.gridRow = el.row;

        div.innerHTML = `
            <div class="number">${el.n}</div>
            <div class="symbol">${el.s}</div>
            <div class="name">${el.name}</div>
        `;
        
        container.appendChild(div);
    });
}


initTable();