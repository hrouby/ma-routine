import type { DayOfWeek, RoutineTask } from '../types';

let seq = 1;
function makeTask(
  id: string,
  title: string,
  category: 'lifestyle' | 'menage',
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly',
  extra?: { zone?: string; daysOfWeek?: DayOfWeek[] }
): RoutineTask {
  return {
    id,
    title,
    category,
    frequency,
    zone: extra?.zone,
    daysOfWeek: extra?.daysOfWeek,
    order: seq++,
  };
}

/**
 * Complete starter library faithfully digitized from the 4 paper routine pages:
 * 1) Planning Hebdomadaire (Lifestyle)
 * 2) Routine de Ménage Hebdomadaire
 * 3) Routine de Ménage Mensuelle
 * 4) Routine de Ménage Trimestrielle
 */
export const DEFAULT_TASKS: RoutineTask[] = [
  // ======================================================
  // LIFESTYLE — TÂCHES QUOTIDIENNES
  // ======================================================
  makeTask('ls-d-1', 'Douche', 'lifestyle', 'daily'),
  makeTask('ls-d-2', 'Routine peau matin', 'lifestyle', 'daily'),
  makeTask('ls-d-3', 'Routine peau soir', 'lifestyle', 'daily'),
  makeTask('ls-d-4', 'Dents matin', 'lifestyle', 'daily'),
  makeTask('ls-d-5', 'Dents soir', 'lifestyle', 'daily'),
  makeTask('ls-d-6', 'Petit déjeuner', 'lifestyle', 'daily'),
  makeTask('ls-d-7', "Boire 2L d'eau", 'lifestyle', 'daily'),
  makeTask('ls-d-8', 'Lire', 'lifestyle', 'daily'),

  // ======================================================
  // LIFESTYLE — HEBDOMADAIRE
  // ======================================================
  makeTask('ls-w-1', 'Préparer goûter semaine', 'lifestyle', 'weekly', { daysOfWeek: [1] }),
  makeTask('ls-w-2', 'Préparer petit-déj semaine', 'lifestyle', 'weekly', { daysOfWeek: [1] }),
  makeTask('ls-w-3', 'Courses du lundi à pied', 'lifestyle', 'weekly', { daysOfWeek: [1] }),
  makeTask('ls-w-4', 'Courir 30min', 'lifestyle', 'weekly', { daysOfWeek: [1, 2, 4, 5] }),
  makeTask('ls-w-5', 'Faire ménage', 'lifestyle', 'weekly', { daysOfWeek: [1, 2, 3, 4, 5, 6] }),
  makeTask('ls-w-6', 'Regarder un docu', 'lifestyle', 'weekly', { daysOfWeek: [1] }),
  makeTask('ls-w-7', 'Écouter la bible', 'lifestyle', 'weekly', { daysOfWeek: [1, 2, 4, 5] }),
  makeTask('ls-w-8', 'Établir menu semaine', 'lifestyle', 'weekly', { daysOfWeek: [1] }),
  makeTask('ls-w-9', 'Courses pour 3 jours', 'lifestyle', 'weekly', { daysOfWeek: [2, 5] }),
  makeTask('ls-w-10', 'Jouer à un jeu vidéo', 'lifestyle', 'weekly', { daysOfWeek: [2] }),
  makeTask('ls-w-11', 'Faire un masque visage', 'lifestyle', 'weekly', { daysOfWeek: [2] }),
  makeTask('ls-w-12', 'Manger avec Hadri', 'lifestyle', 'weekly', { daysOfWeek: [2] }),
  makeTask('ls-w-13', 'Préparer repas', 'lifestyle', 'weekly', { daysOfWeek: [2, 4] }),
  makeTask('ls-w-14', 'Profiter des enfants', 'lifestyle', 'weekly', { daysOfWeek: [3] }),
  makeTask('ls-w-15', 'Laver les cheveux', 'lifestyle', 'weekly', { daysOfWeek: [3, 6] }),
  makeTask('ls-w-16', 'Regarder un film', 'lifestyle', 'weekly', { daysOfWeek: [4] }),
  makeTask('ls-w-17', 'Allo Mamie', 'lifestyle', 'weekly', { daysOfWeek: [5] }),
  makeTask('ls-w-18', 'Préparer affaires semaine', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-19', 'Vérifier cartable', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-20', 'Planifier semaine', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-21', 'MàJ liste courses', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-22', 'Ranger maison en famille', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-23', 'Jeu en famille', 'lifestyle', 'weekly', { daysOfWeek: [7] }),
  makeTask('ls-w-24', 'Gratitude de la semaine', 'lifestyle', 'weekly', { daysOfWeek: [7] }),

  // ======================================================
  // MÉNAGE — TÂCHES QUOTIDIENNES
  // ======================================================
  makeTask('mn-d-1', 'Aérer les pièces', 'menage', 'daily'),
  makeTask('mn-d-2', 'Faire les lits', 'menage', 'daily'),
  makeTask('mn-d-3', 'Vider le lave-vaisselle', 'menage', 'daily'),
  makeTask('mn-d-4', 'Ranger le petit déjeuner', 'menage', 'daily'),
  makeTask('mn-d-5', "Lancer l'aspi robot", 'menage', 'daily'),
  makeTask('mn-d-6', 'Programmer une machine', 'menage', 'daily'),
  makeTask('mn-d-7', 'Sortir le linge sèche-linge', 'menage', 'daily'),
  makeTask('mn-d-8', 'Nettoyer vasque + toilettes', 'menage', 'daily'),

  // ======================================================
  // MÉNAGE — HEBDOMADAIRE
  // ======================================================
  // Lundi — Cuisine
  makeTask('mn-w-1', "Nettoyer l'évier", 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-2', 'Nettoyer la gazinière', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-3', 'Nettoyer micro-ondes', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-4', 'Nettoyer le frigo', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-5', 'Nettoyer les portes', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-6', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-7', 'Vitres', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),
  makeTask('mn-w-8', 'Poussière', 'menage', 'weekly', { zone: 'Cuisine', daysOfWeek: [1] }),

  // Mardi — Salon
  makeTask('mn-w-9', 'Ranger les jeux', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-10', 'Nettoyer le canapé', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-11', 'Nettoyer miroirs', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-12', 'Nettoyer sous le canapé', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-13', 'Sous les meubles', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-14', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-15', 'Vitres', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),
  makeTask('mn-w-16', 'Poussière', 'menage', 'weekly', { zone: 'Salon', daysOfWeek: [2] }),

  // Mercredi — Chambre parents
  makeTask('mn-w-17', 'Changer les draps', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),
  makeTask('mn-w-18', 'Aspirateur sous le lit', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),
  makeTask('mn-w-19', 'Nettoyer les miroirs', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),
  makeTask('mn-w-20', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),
  makeTask('mn-w-21', 'Vitres', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),
  makeTask('mn-w-22', 'Poussière', 'menage', 'weekly', { zone: 'Chambre parents', daysOfWeek: [3] }),

  // Jeudi — Les Salles de bains
  makeTask('mn-w-23', 'Nettoyer les éviers', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-24', 'Nettoyer douche/bain', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-25', 'Nettoyer les carreaux', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-26', 'Nettoyer les miroirs', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-27', 'Faire le sol', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-28', 'Trier/Nettoyer meubles', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-29', 'Vitres', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),
  makeTask('mn-w-30', 'Poussière', 'menage', 'weekly', { zone: 'Les Salles de bains', daysOfWeek: [4] }),

  // Vendredi — Chambres enfants
  makeTask('mn-w-31', 'Changer les draps', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),
  makeTask('mn-w-32', 'Ranger les vêtements', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),
  makeTask('mn-w-33', 'Nettoyer les bureaux', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),
  makeTask('mn-w-34', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),
  makeTask('mn-w-35', 'Vitres', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),
  makeTask('mn-w-36', 'Poussière', 'menage', 'weekly', { zone: 'Chambres enfants', daysOfWeek: [5] }),

  // Samedi — Buanderie
  makeTask('mn-w-37', "Nettoyer l'évier", 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-38', 'Nettoyer le sèche-linge', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-39', 'Nettoyer coin chats', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-40', 'Nettoyer le sol', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-41', 'Ranger les vêtements', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-42', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-43', 'Vitres', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),
  makeTask('mn-w-44', 'Poussière', 'menage', 'weekly', { zone: 'Buanderie', daysOfWeek: [6] }),

  // Dimanche — Bureau
  makeTask('mn-w-45', 'Nettoyer les bureaux', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-46', 'Ranger les papiers', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-47', "Ranger l'armoire", 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-48', 'Imprimer les plannings', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-49', 'Prévoir les repas', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-50', 'Trier les tiroirs', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-51', 'Vitres', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),
  makeTask('mn-w-52', 'Poussière', 'menage', 'weekly', { zone: 'Bureau', daysOfWeek: [7] }),

  // ======================================================
  // MÉNAGE — MENSUELLE
  // ======================================================
  // Cuisine
  makeTask('mn-m-1', 'Plinthes', 'menage', 'monthly', { zone: 'Cuisine' }),
  makeTask('mn-m-2', 'Nettoyer intérieur tiroirs', 'menage', 'monthly', { zone: 'Cuisine' }),
  makeTask('mn-m-3', 'Nettoyer tabourets', 'menage', 'monthly', { zone: 'Cuisine' }),
  makeTask('mn-m-4', 'Nettoyer lave-vaisselle', 'menage', 'monthly', { zone: 'Cuisine' }),
  makeTask('mn-m-5', 'Déboucheur évier', 'menage', 'monthly', { zone: 'Cuisine' }),
  makeTask('mn-m-6', 'Nettoyer dessous meubles', 'menage', 'monthly', { zone: 'Cuisine' }),

  // Salle de bain
  makeTask('mn-m-7', 'Nettoyer jeux', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-8', 'Vérifier brosse à dents', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-9', 'Nettoyer brosse à cheveux', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-10', 'Déboucheur évier douche', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-11', 'Nettoyer bondes', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-12', 'Nettoyer carrelage', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-13', 'Plinthes', 'menage', 'monthly', { zone: 'Salle de bain' }),
  makeTask('mn-m-14', 'Nettoyer sous les meubles', 'menage', 'monthly', { zone: 'Salle de bain' }),

  // Salon
  makeTask('mn-m-15', 'Trier les jeux', 'menage', 'monthly', { zone: 'Salon' }),
  makeTask('mn-m-16', 'Nettoyer la télé', 'menage', 'monthly', { zone: 'Salon' }),
  makeTask('mn-m-17', 'Ranger le tiroir de la table', 'menage', 'monthly', { zone: 'Salon' }),
  makeTask('mn-m-18', 'Nettoyer les chaises', 'menage', 'monthly', { zone: 'Salon' }),

  // Buanderie
  makeTask('mn-m-19', 'Nettoyer machine à laver', 'menage', 'monthly', { zone: 'Buanderie' }),
  makeTask('mn-m-20', 'Nettoyer sèche-linge', 'menage', 'monthly', { zone: 'Buanderie' }),

  // Voiture
  makeTask('mn-m-21', 'Nettoyer Zoé', 'menage', 'monthly', { zone: 'Voiture' }),
  makeTask('mn-m-22', 'Nettoyer Dacia', 'menage', 'monthly', { zone: 'Voiture' }),
  makeTask('mn-m-23', 'Ranger matos pro', 'menage', 'monthly', { zone: 'Voiture' }),
  makeTask('mn-m-24', 'Refaire matos Dacia', 'menage', 'monthly', { zone: 'Voiture' }),

  // ======================================================
  // MÉNAGE — TRIMESTRIELLE
  // ======================================================
  makeTask('mn-q-1', 'Laver les rideaux', 'menage', 'quarterly'),
  makeTask('mn-q-2', "Nettoyer porte d'entrée", 'menage', 'quarterly'),
  makeTask('mn-q-3', 'Nettoyer bordures fenêtres', 'menage', 'quarterly'),
  makeTask('mn-q-4', "Nettoyer l'extérieur", 'menage', 'quarterly'),
  makeTask('mn-q-5', 'Trier les vêtements', 'menage', 'quarterly'),
  makeTask('mn-q-6', 'Trier les chaussures', 'menage', 'quarterly'),
  makeTask('mn-q-7', "Ranger la chambre d'amis", 'menage', 'quarterly'),
  makeTask('mn-q-8', 'Trier les jeux des enfants', 'menage', 'quarterly'),
  makeTask('mn-q-9', 'Trier les papiers', 'menage', 'quarterly'),
  makeTask('mn-q-10', 'Faire sa compta', 'menage', 'quarterly'),
  makeTask('mn-q-11', 'Envoyer ses factures', 'menage', 'quarterly'),
  makeTask('mn-q-12', 'Trier ses mails', 'menage', 'quarterly'),
  makeTask('mn-q-13', 'Trier ordinateur', 'menage', 'quarterly'),
];
