/** Modèles de la maquette. Les passages entre [crochets] sont à remplacer. */
export const MODELES_MAIL = [
  {
    slug: 'rendez-vous',
    nom: 'Demande de RDV',
    destinataire: 'Service de la vie étudiante',
    objet: 'Demande de rendez-vous – aide financière',
    corps: 'Bonjour Madame, Monsieur,\n\nJe suis [prénom nom], étudiant·e en BUT MMI 1re année (n° étudiant [12345678]). Je rencontre actuellement [des difficultés pour payer mon loyer] et je souhaiterais savoir quelles aides pourraient me correspondre.\n\nSeriez-vous disponible pour un rendez-vous [cette semaine] ?\n\nJe vous remercie par avance pour votre aide.\nBien cordialement,\n[Prénom Nom]',
  },
  {
    slug: 'absence',
    nom: 'Justifier une absence',
    destinataire: 'Secrétariat MMI',
    objet: 'Justificatif d’absence – [date]',
    corps: 'Bonjour Madame, Monsieur,\n\nJe suis [prénom nom], étudiant·e en BUT MMI 1re année, groupe [TD B]. J’ai été absent·e le [date] pour [raison]. Vous trouverez mon justificatif en pièce jointe.\n\nJe vais rattraper les cours manqués auprès de mes camarades.\n\nBien cordialement,\n[Prénom Nom]',
  },
  {
    slug: 'relance',
    nom: 'Relancer un dossier',
    destinataire: 'Service bourses du CROUS',
    objet: 'Relance – dossier [numéro]',
    corps: 'Bonjour,\n\nJ’ai déposé mon dossier [numéro] le [date] et je n’ai pas encore reçu de réponse. Pourriez-vous m’indiquer où en est son traitement et s’il manque une pièce ?\n\nJe vous remercie par avance.\nBien cordialement,\n[Prénom Nom]',
  },
  {
    slug: 'attestation',
    nom: 'Demander une attestation',
    destinataire: 'Scolarité de l’IUT',
    objet: 'Demande de certificat de scolarité',
    corps: 'Bonjour,\n\nJe suis [prénom nom], étudiant·e en BUT MMI 1re année (n° étudiant [12345678]). Pourriez-vous m’envoyer un certificat de scolarité pour [ma demande d’APL] ?\n\nJe vous remercie par avance.\nBien cordialement,\n[Prénom Nom]',
  },
]
