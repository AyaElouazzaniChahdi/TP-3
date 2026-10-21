var produits = [
  { id: 1, nom: "T-shirt", categorie: "Vêtements", prix: 120, image: "assets/img/image1.jpg" },
  { id: 2, nom: "Jean", categorie: "Vêtements", prix: 250, image: "assets/img/image2.jpg" },
  { id: 3, nom: "Robe", categorie: "Vêtements", prix: 300, image: "assets/img/image3.jpg" },
  { id: 4, nom: "Baskets", categorie: "Chaussures", prix: 450, image: "assets/img/image4.jpg" },
  { id: 5, nom: "Talons", categorie: "Chaussures", prix: 380, image: "assets/img/image5.jpg" },
  { id: 6, nom: "Bottes", categorie: "Chaussures", prix: 500, image: "assets/img/image6.jpg" },
  { id: 7, nom: "Casquette", categorie: "Accessoires", prix: 80, image: "assets/img/image7.jpg" },
  { id: 8, nom: "Lunettes", categorie: "Accessoires", prix: 150, image: "assets/img/image8.jpg" },
  { id: 9, nom: "Sac à main", categorie: "Accessoires", prix: 350, image: "assets/img/image9.jpg" }
];


var panier = JSON.parse(localStorage.getItem("panier")) || [];

function sauver() {
  localStorage.setItem("panier", JSON.stringify(panier));
  majCompteur();
}

function majCompteur() {
  var nb = 0;
  for (var i = 0; i < panier.length; i++) {
    nb += panier[i].qte;
  }
  var c = document.getElementById("compteur");
  if (c) { c.innerHTML = nb; }
}

function ajouter(id) {
  var trouve = false;
  for (var i = 0; i < panier.length; i++) {
    if (panier[i].id == id) { panier[i].qte++; trouve = true; }
  }
  if (!trouve) {
    for (var j = 0; j < produits.length; j++) {
      if (produits[j].id == id) {
        panier.push({ id: id, nom: produits[j].nom, prix: produits[j].prix, image: produits[j].image, qte: 1 });
      }
    }
  }
  sauver();
  alert("Produit ajouté au panier !");
}

function changerQte(index, valeur) {
  panier[index].qte += valeur;
  if (panier[index].qte <= 0) { panier.splice(index, 1); }
  sauver();
  afficherPanier();
}

function supprimer(index) {
  panier.splice(index, 1);
  sauver();
  afficherPanier();
}

function viderPanier() {
  panier = [];
  sauver();
  afficherPanier();
}

function commander() {
  if (panier.length == 0) {
    alert("Votre panier est vide !");
  } else {
    alert("Merci pour votre commande !");
    viderPanier();
  }
}


function afficherProduits(liste) {
  var html = "";
  for (var i = 0; i < liste.length; i++) {
    var p = liste[i];
    html += '<div class="col-sm-6 col-md-4 mb-4">' +
              '<div class="card">' +
                '<img src="' + p.image + '" class="card-img-top" alt="' + p.nom + '">' +
                '<div class="card-body text-center">' +
                  '<h5 class="card-title">' + p.nom + '</h5>' +
                  '<p class="text-muted">' + p.categorie + '</p>' +
                  '<p><strong>' + p.prix + ' DH</strong></p>' +
                  '<button class="btn btn-dark" onclick="ajouter(' + p.id + ')">Ajouter au panier</button>' +
                '</div>' +
              '</div>' +
            '</div>';
  }
  document.getElementById("listeProduits").innerHTML = html;
}

function filtrer(cat) {
  if (cat == "Tous") {
    afficherProduits(produits);
  } else {
    afficherProduits(produits.filter(function(p) { return p.categorie == cat; }));
  }
  document.getElementById("titreCategorie").innerHTML = cat;
}


function chargerCategorie() {
  var cat = decodeURIComponent(location.hash.substring(1));
  if (cat == "") { cat = "Tous"; }
  filtrer(cat);
}


function afficherPanier() {
  var zone = document.getElementById("contenuPanier");
  if (!zone) { return; }
  var total = 0;
  if (panier.length == 0) {
    zone.innerHTML = '<p class="text-center">Votre panier est vide. <a href="produits.html">Voir les produits</a></p>';
  } else {
    var html = '<div class="table-responsive"><table class="table align-middle">' +
               '<tr><th>Produit</th><th>Prix</th><th>Quantité</th><th>Sous-total</th><th></th></tr>';
    for (var i = 0; i < panier.length; i++) {
      var p = panier[i];
      var sousTotal = p.prix * p.qte;
      total += sousTotal;
      html += '<tr>' +
                '<td><img src="' + p.image + '" width="50"> ' + p.nom + '</td>' +
                '<td>' + p.prix + ' DH</td>' +
                '<td>' +
                  '<button class="btn btn-sm btn-outline-dark" onclick="changerQte(' + i + ', -1)">-</button> ' +
                  p.qte + ' ' +
                  '<button class="btn btn-sm btn-outline-dark" onclick="changerQte(' + i + ', 1)">+</button>' +
                '</td>' +
                '<td>' + sousTotal + ' DH</td>' +
                '<td><button class="btn btn-sm btn-danger" onclick="supprimer(' + i + ')">X</button></td>' +
              '</tr>';
    }
    html += '</table></div>' +
            '<h4 class="text-end">Total : ' + total + ' DH</h4>' +
            '<div class="text-end">' +
              '<button class="btn btn-danger" onclick="viderPanier()">Vider</button> ' +
              '<button class="btn btn-success" onclick="commander()">Commander</button>' +
            '</div>';
    zone.innerHTML = html;
  }
}


function envoyer() {
  var nom = document.getElementById("nom").value;
  var email = document.getElementById("email").value;
  var msg = document.getElementById("msg").value;
  var rep = document.getElementById("reponse");
  if (nom == "" || email == "" || msg == "") {
    rep.innerHTML = "Veuillez remplir tous les champs.";
    rep.className = "mt-3 text-danger";
  } else {
    rep.innerHTML = "Merci " + nom + ", votre message a été envoyé !";
    rep.className = "mt-3 text-success";
  }
}


majCompteur();
if (document.getElementById("listeProduits")) {
  chargerCategorie();
  window.onhashchange = chargerCategorie;
}
afficherPanier();