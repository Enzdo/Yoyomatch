<template>
  <div class="max-w-3xl mx-auto py-12 px-4">
    <div class="text-center mb-12">
      <h1 class="text-3xl font-bold">Questions fréquentes</h1>
      <p class="text-gray-600 mt-2">Tout ce que vous devez savoir sur YoyoMatch</p>
    </div>

    <UAccordion :items="faqItems" />
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'FAQ - YoyoMatch',
})

const faqItems = [
  {
    label: 'Comment fonctionne YoyoMatch ?',
    content: 'YoyoMatch utilise un algorithme de compatibilité basé sur vos réponses à notre quiz de personnalité. Chaque mois (One Match) ou toutes les deux semaines (One Night), vous recevez un match compatible. Si vous acceptez tous les deux, vos informations sont révélées.',
  },
  {
    label: 'Pourquoi un seul match à la fois ?',
    content: 'Nous croyons en la qualité plutôt qu\'en la quantité. Un seul match vous permet de vous concentrer sur une personne et de vraiment prendre le temps de la découvrir, contrairement aux apps de swipe où l\'on passe d\'un profil à l\'autre.',
  },
  {
    label: 'Que se passe-t-il si je refuse mon match ?',
    content: 'Si vous refusez votre match, vous attendez la prochaine session. Cependant, si vous ET votre match refusez tous les deux, vous êtes tous les deux éligibles pour un "second round" avec un autre utilisateur dans la même situation.',
  },
  {
    label: 'Mes informations sont-elles protégées ?',
    content: 'Absolument. Votre identité reste totalement anonyme jusqu\'à ce que vous et votre match acceptiez mutuellement de vous révéler. Nous ne partageons jamais vos données avec des tiers.',
  },
  {
    label: 'Quelle est la différence entre One Match et One Night ?',
    content: 'One Match (29€/mois) est conçu pour ceux qui cherchent une relation sérieuse, avec 1 match par mois. One Night (19€/mois) est pour des rencontres plus casual, avec 1 match toutes les 2 semaines.',
  },
  {
    label: 'Puis-je annuler mon abonnement ?',
    content: 'Oui, vous pouvez annuler votre abonnement à tout moment depuis votre espace personnel. L\'annulation prend effet à la fin de la période en cours.',
  },
  {
    label: 'Comment fonctionne le quiz de personnalité ?',
    content: 'Notre quiz analyse plusieurs dimensions de votre personnalité : style de vie, valeurs, communication, attentes relationnelles, etc. Ces données sont utilisées par notre algorithme pour trouver des personnes vraiment compatibles avec vous.',
  },
  {
    label: 'Que sont les upsells (hôtel, conseils) ?',
    content: 'Après 5 sessions sans match accepté, nous vous proposons une nuit d\'hôtel offerte pour rencontrer votre prochain match. Nous proposons aussi des conseils amoureux personnalisés par email (10€) ou par appel (50€).',
  },
]
</script>
