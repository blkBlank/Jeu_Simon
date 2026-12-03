var sequence = []; // le schéma ou pattern ou séquence
var sequence_utilisateur = []; // boutons cliqués par le joueur
var vague = 0; // numéro de la vague
var colors = ["rouge", "jaune", "bleu", "vert"];
var isGameOn = false; // jeu on ou off

// génère une séquence
function creation_sequence() {
  sequence.push(colors[Math.floor(Math.random() * 4)]); // add couleur à la fin de la séquence
}

// pour jouer la séquence
function sequence_ordi() {
  bouton_off(); // off boutons pendant lecture séquence
  var i = 0;
  var interval = setInterval(function() {
    clignottement(sequence[i]); // clignoter bouton correspondant
    i += 1; //couleur suivante
    if (i >= sequence.length) { // vérifie si couleurs séquence jouées
      clearInterval(interval); // stop lecture séquence
      bouton_on(); // réactive boutons lecture séquence
    }
  }, 1000); // temps entre clignotement (1 seconde)
}

// faire clignoter un bouton
function clignottement(color) {
  var bouton = document.getElementById(color);
  bouton.style.opacity = "0.5";
  setTimeout(function() {
    bouton.style.opacity = "1";
  }, 500); // durée faible opacité bouton(0,5 seconde)
}

// pour activer les boutons
function bouton_on() {
  document.querySelectorAll(".bd, .bg").forEach(function(bouton) { // forEach pour savoir quand bouton clicker
    bouton.disabled = false;
  });
}

//  pour désactiver les boutons
function bouton_off() {
  document.querySelectorAll(".bd, .bg").forEach(function(bouton) {
    bouton.disabled = true;
  });
}

// pour démarrer jeu
function start_game() {
  isGameOn = true; // indique jeu en cours
  sequence = [];
  vague = -1;
  prochaine_vague(); // passe à la première vague
}

//pour passer vague suivante
function prochaine_vague() {
  vague += 1;
  document.getElementById("score").innerText = "score = " + vague;
  creation_sequence();
  sequence_ordi();
}

// pour vérif séquence utilisateur
function verif_sequence(color) {
  sequence_utilisateur.push(color); // add couleur cliquée utilisateur à fin séquence utilisateur
  if (sequence_utilisateur[sequence_utilisateur.length - 1] !== sequence[sequence_utilisateur.length - 1]) { // vérif la couleur est correcte
    alert("Mauvaise réponse, réessayez.");
    sequence_utilisateur = [];
    sequence_ordi(); // rrejoue la séquence
  } else { // si couleur correcte
    if (sequence_utilisateur.length === sequence.length) {
      sequence_utilisateur = [];
      setTimeout(prochaine_vague, 1000); // passe vague suivante après 1sec
    }
  }
}

// démarage
document.getElementById("start").addEventListener("click", function() {
  if (!isGameOn) {
    start_game();
  }
});

document.querySelectorAll(".bd, .bg").forEach(function(bouton) {
  bouton.addEventListener("click", function() {
    if (isGameOn) { // vérif jeu en cours
      var color = this.id; // récup couleur bouton cliqué
      clignottement(color); // fait clignoter bouton cliqué
      verif_sequence(color); // vérif séquence user
    }
  });
});
