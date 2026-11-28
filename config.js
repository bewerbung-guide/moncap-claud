/* =========================================================================
   MON CAP — Fichier de configuration
   Modifiez uniquement les valeurs entre guillemets. Aucune autre connaissance
   technique n'est nécessaire.
   ========================================================================= */
window.MONCAP_CONFIG = {
  brand: "MON CAP",

  /* Nom de domaine (utilisé pour les liens de partage) */
  domain: "https://moncap.ma",

  /* Numéro WhatsApp au format international, SANS "+", SANS "0" initial, SANS espaces.
     Exemple : 0723701697 au Maroc  ->  "212723701697" */
  whatsappNumber: "212723701697",
  /* Numéro tel qu'il s'affiche sur le site */
  whatsappDisplay: "+212 7 23 70 16 97",

  /* Ouvrir WhatsApp automatiquement après validation du formulaire.
     Un bouton « Ouvrir WhatsApp » reste toujours affiché en secours. */
  autoOpenWhatsApp: true,

  email: "moncap@gmail.com",
  instagramHandle: "@moncap.ma",
  instagramUrl: "https://www.instagram.com/moncap.ma/",

  /* Langue par défaut : "fr", "ar", "dar" (darija) ou "en" */
  defaultLang: "fr",

  /* Tarifs : laissez null pour afficher « Sur devis ».
     Pour afficher un prix, indiquez un nombre, ex. cv_classic: 250
     Le site affichera alors « À partir de 250 MAD ». */
  currency: "MAD",
  prices: {
    dossier_ma: null,
    dossier_de: null,
    dossier_ca: null,
    dossier_fr: null,
    dossier_it: null,
    dossier_es: null,
    dossier_eu: null,
    cv_classic: null,
    cv_ats: null,
    cv_intl: null,
    letter: null,
    requests: null,
    email: null,
    linkedin: null,
    pfe: null
  },

  /* Informations commerciales et légales.
     À compléter AVANT publication : tant qu'un champ est vide, le site
     affiche « À compléter » dans les pages légales. */
  legal: {
    companyName: "",      // Raison sociale ou nom de l'entrepreneur
    legalForm: "",        // Ex. : Auto-entrepreneur, SARL AU...
    address: "",          // Adresse du siège ou de domiciliation
    ice: "",              // Identifiant Commun de l'Entreprise
    rc: "",               // Registre de commerce (si applicable)
    taxId: "",            // Identifiant fiscal (IF)
    publisher: "",        // Responsable de la publication
    host: "",             // Hébergeur du site (nom, adresse)
    paymentMethods: "",   // Moyens de paiement acceptés
    revisionPolicy: "",   // Nombre de révisions incluses / conditions
    lastUpdate: ""        // Date de dernière mise à jour des pages légales
  }
};
