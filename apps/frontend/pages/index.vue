<template>
  <div class="overflow-x-hidden">
    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden bg-white dark:bg-gray-900">
      <!-- Background Elements -->
      <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div class="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-pink-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div class="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 1s;"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="text-center lg:text-left space-y-8 animate-fade-in-up">
            <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 dark:bg-pink-900/30 border border-pink-100 dark:border-pink-800 text-pink-600 dark:text-pink-300 text-sm font-medium animate-bounce-subtle">
              <span class="relative flex h-2 w-2">
                <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                <span class="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
              </span>
              N°1 du Matching éthique en France
            </div>
            
            <h1 class="text-5xl lg:text-7xl font-black text-gray-900 dark:text-white leading-tight tracking-tight">
              Arrêtez de swiper.<br/>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 animate-gradient-x">Commencez à aimer.</span>
            </h1>
            
            <p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              YoyoMatch remplace le hasard par la science. Un seul match par session, choisi sur mesure pour vous. Moins de bruit, plus de vraies connexions.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <UButton 
                to="/signup" 
                size="xl" 
                color="pink" 
                class="rounded-full px-8 py-4 font-bold text-lg shadow-lg shadow-pink-500/30 hover:shadow-pink-500/50 hover:scale-105 transition-all duration-300"
              >
                Trouver mon match
                <UIcon name="i-heroicons-arrow-right" class="ml-2 w-5 h-5" />
              </UButton>
              <UButton 
                to="#how-it-works" 
                size="xl" 
                variant="ghost" 
                color="gray" 
                class="rounded-full px-8 py-4 font-bold text-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                Découvrir le concept
              </UButton>
            </div>

            <div class="flex items-center justify-center lg:justify-start gap-4 pt-6 text-sm text-gray-500 dark:text-gray-400">
               <div class="flex -space-x-2">
                 <img class="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-gray-900" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt=""/>
                 <img class="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-gray-900" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka" alt=""/>
                 <img class="inline-block h-8 w-8 rounded-full ring-2 ring-white dark:ring-gray-900" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Milo" alt=""/>
               </div>
               <p>Rejoignez +10,000 célibataires heureux</p>
            </div>
          </div>

          <div class="relative hidden lg:block animate-float">
             <!-- Abstract Phone Mockup or Illustration -->
             <div class="relative w-[350px] mx-auto">
                <div class="absolute inset-0 bg-gradient-to-tr from-pink-500 to-purple-600 rounded-[3rem] blur-2xl opacity-40 transform rotate-6 scale-105"></div>
                <div class="relative bg-white dark:bg-gray-900 border-[8px] border-gray-900 dark:border-gray-700 rounded-[2.5rem] shadow-2xl overflow-hidden aspect-[9/19]">
                   <!-- Screen Content -->
                   <div class="h-full bg-gray-50 dark:bg-gray-800 flex flex-col">
                      <!-- Fake Header -->
                      <div class="h-14 bg-white dark:bg-gray-900 border-b dark:border-gray-800 flex items-center justify-between px-4">
                         <div class="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-500">
                           <UIcon name="i-heroicons-user" class="w-5 h-5" />
                         </div>
                         <div class="font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">YoyoMatch</div>
                         <UIcon name="i-heroicons-bell" class="w-6 h-6 text-gray-400" />
                      </div>
                      
                      <!-- Fake Match Card -->
                      <div class="flex-1 p-4 flex items-center justify-center">
                         <div class="w-full bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-pink-100 dark:border-pink-900/50">
                            <div class="h-48 bg-gradient-to-br from-pink-400 to-purple-500 flex items-end p-4 relative">
                               <div class="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg text-white text-xs font-bold">
                                  98% Compatible
                               </div>
                               <div class="text-white">
                                  <h3 class="text-xl font-bold">Sophie, 28</h3>
                                  <p class="text-sm opacity-90">Paris • Architecte</p>
                               </div>
                            </div>
                            <div class="p-4 space-y-3">
                               <div class="flex gap-2">
                                  <span class="px-2 py-1 bg-pink-50 dark:bg-pink-900/30 text-pink-600 text-xs rounded-md">Voyage</span>
                                  <span class="px-2 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-600 text-xs rounded-md">Art</span>
                               </div>
                               <p class="text-sm text-gray-500 italic">"Je cherche quelqu'un pour partager mes aventures..."</p>
                               <div class="flex gap-3 pt-2">
                                  <div class="flex-1 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-400">
                                     <UIcon name="i-heroicons-x-mark" class="w-6 h-6" />
                                  </div>
                                  <div class="flex-1 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-pink-500/30">
                                     <UIcon name="i-heroicons-heart" class="w-6 h-6" />
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats / Social Proof -->
    <section class="py-10 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             <div>
                <div class="text-3xl font-black text-gray-900 dark:text-white">10k+</div>
                <div class="text-sm text-gray-500">Utilisateurs actifs</div>
             </div>
             <div>
                <div class="text-3xl font-black text-pink-500">85%</div>
                <div class="text-sm text-gray-500">Taux de réponse</div>
             </div>
             <div>
                <div class="text-3xl font-black text-purple-500">1.2k</div>
                <div class="text-sm text-gray-500">Couples formés</div>
             </div>
             <div>
                <div class="text-3xl font-black text-gray-900 dark:text-white">4.9/5</div>
                <div class="text-sm text-gray-500">Note moyenne</div>
             </div>
          </div>
       </div>
    </section>

    <!-- How it works -->
    <section id="how-it-works" class="py-24 bg-gray-50 dark:bg-gray-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <h2 class="text-pink-500 font-bold tracking-wide uppercase text-sm mb-2">Fonctionnement</h2>
          <h3 class="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-4">
            L'amour n'est pas un jeu de hasard
          </h3>
          <p class="text-lg text-gray-600 dark:text-gray-400">
            Fini le swipe infini. Nous avons conçu un processus simple pour vous concentrer sur l'essentiel.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8 relative">
           <!-- Connecting Line (Desktop) -->
           <div class="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 dark:from-gray-700 dark:via-gray-700 dark:to-gray-700 z-0"></div>

           <!-- Step 1 -->
           <div class="relative z-10 text-center group">
              <div class="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 border border-gray-100 dark:border-gray-700">
                 <span class="text-4xl">📝</span>
                 <div class="absolute -top-3 -right-3 w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
              </div>
              <h4 class="text-xl font-bold mb-3">Le Quiz Psychologique</h4>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                 Répondez à des questions profondes sur vos valeurs, votre style de vie et vos attentes.
              </p>
           </div>

           <!-- Step 2 -->
           <div class="relative z-10 text-center group">
              <div class="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 border border-gray-100 dark:border-gray-700">
                 <span class="text-4xl">🤖</span>
                 <div class="absolute -top-3 -right-3 w-8 h-8 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
              </div>
              <h4 class="text-xl font-bold mb-3">L'Analyse IA</h4>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                 Notre algorithme compare votre profil avec des milliers d'autres pour trouver LA perle rare.
              </p>
           </div>

           <!-- Step 3 -->
           <div class="relative z-10 text-center group">
              <div class="w-24 h-24 mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-xl flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-300 border border-gray-100 dark:border-gray-700">
                 <span class="text-4xl">💌</span>
                 <div class="absolute -top-3 -right-3 w-8 h-8 bg-indigo-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
              </div>
              <h4 class="text-xl font-bold mb-3">La Rencontre</h4>
              <p class="text-gray-600 dark:text-gray-400 leading-relaxed">
                 Recevez un seul profil compatible. Discutez, apprenez à vous connaître, sans distraction.
              </p>
           </div>
        </div>
      </div>
    </section>

    <!-- Value Props (Grid) -->
    <section class="py-24 bg-white dark:bg-gray-900">
       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 class="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white mb-6">
                   Pourquoi <span class="gradient-text">YoyoMatch</span> est différent ?
                </h2>
                <div class="space-y-8">
                   <div class="flex gap-4">
                      <div class="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 flex-shrink-0">
                         <UIcon name="i-heroicons-shield-check" class="w-7 h-7" />
                      </div>
                      <div>
                         <h4 class="text-xl font-bold mb-2">100% Vérifié & Sécurisé</h4>
                         <p class="text-gray-600 dark:text-gray-400">Chaque profil est vérifié manuellement. Fini les faux profils et les brouteurs.</p>
                      </div>
                   </div>
                   
                   <div class="flex gap-4">
                      <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 flex-shrink-0">
                         <UIcon name="i-heroicons-clock" class="w-7 h-7" />
                      </div>
                      <div>
                         <h4 class="text-xl font-bold mb-2">Slow Dating</h4>
                         <p class="text-gray-600 dark:text-gray-400">Prenez le temps. Nous privilégions la qualité des échanges à la quantité de matchs.</p>
                      </div>
                   </div>

                   <div class="flex gap-4">
                      <div class="w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 flex-shrink-0">
                         <UIcon name="i-heroicons-sparkles" class="w-7 h-7" />
                      </div>
                      <div>
                         <h4 class="text-xl font-bold mb-2">Algorithme Éthique</h4>
                         <p class="text-gray-600 dark:text-gray-400">Pas de rétention d'attention. Notre but est que vous quittiez l'application, en couple.</p>
                      </div>
                   </div>
                </div>
             </div>
             <div class="relative">
                <div class="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl transform rotate-3 opacity-20 blur-xl"></div>
                <img 
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80" 
                  alt="Happy couple" 
                  class="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full"
                />
                <!-- Floating Card -->
                <div class="absolute bottom-8 -left-8 bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 animate-bounce-slow hidden md:block">
                   <div class="flex items-center gap-3">
                      <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                         <UIcon name="i-heroicons-chat-bubble-left-right" class="w-5 h-5" />
                      </div>
                      <div>
                         <div class="text-xs text-gray-500">Nouveau message</div>
                         <div class="font-bold">C'est un match ! 🎉</div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </section>

    <!-- Testimonials -->
    <section class="py-24 bg-gray-50 dark:bg-gray-800/50">
       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 class="text-3xl font-black text-center mb-16">Ils ont trouvé l'amour</h2>
          <div class="grid md:grid-cols-3 gap-8">
             <UCard class="hover:shadow-lg transition-shadow duration-300">
                <div class="flex items-center gap-4 mb-4">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Julie" class="w-12 h-12 rounded-full bg-gray-100" />
                   <div>
                      <div class="font-bold">Julie & Marc</div>
                      <div class="text-xs text-gray-500">En couple depuis 6 mois</div>
                   </div>
                </div>
                <p class="text-gray-600 dark:text-gray-300 italic">"J'étais sceptique sur le concept d'un seul match, mais ça change tout. On prend vraiment le temps de s'intéresser à l'autre."</p>
                <div class="mt-4 flex text-yellow-400">
                   <UIcon name="i-heroicons-star" class="w-5 h-5" v-for="i in 5" :key="i" />
                </div>
             </UCard>
             
             <UCard class="hover:shadow-lg transition-shadow duration-300">
                <div class="flex items-center gap-4 mb-4">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas" class="w-12 h-12 rounded-full bg-gray-100" />
                   <div>
                      <div class="font-bold">Thomas, 29 ans</div>
                      <div class="text-xs text-gray-500">Utilisateur One Night</div>
                   </div>
                </div>
                <p class="text-gray-600 dark:text-gray-300 italic">"L'interface est super fluide et l'algo tape souvent juste. Pas de perte de temps, c'est efficace."</p>
                <div class="mt-4 flex text-yellow-400">
                   <UIcon name="i-heroicons-star" class="w-5 h-5" v-for="i in 5" :key="i" />
                </div>
             </UCard>

             <UCard class="hover:shadow-lg transition-shadow duration-300">
                <div class="flex items-center gap-4 mb-4">
                   <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" class="w-12 h-12 rounded-full bg-gray-100" />
                   <div>
                      <div class="font-bold">Sarah, 34 ans</div>
                      <div class="text-xs text-gray-500">Utilisatrice One Match</div>
                   </div>
                </div>
                <p class="text-gray-600 dark:text-gray-300 italic">"Enfin une application qui ne me fait pas sentir comme un produit dans un catalogue. Merci YoyoMatch !"</p>
                <div class="mt-4 flex text-yellow-400">
                   <UIcon name="i-heroicons-star" class="w-5 h-5" v-for="i in 5" :key="i" />
                </div>
             </UCard>
          </div>
       </div>
    </section>

    <!-- Final CTA -->
    <section class="py-24 relative overflow-hidden">
       <div class="absolute inset-0 bg-gradient-to-br from-pink-600 to-purple-700"></div>
       <!-- Patterns -->
       <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
       
       <div class="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 class="text-4xl lg:text-5xl font-black text-white mb-6">
             Votre âme sœur n'attend que vous
          </h2>
          <p class="text-xl text-pink-100 mb-10 max-w-2xl mx-auto">
             Ne laissez plus le hasard décider de votre vie sentimentale. Prenez les choses en main dès aujourd'hui.
          </p>
          <UButton 
             to="/signup" 
             size="xl" 
             color="white" 
             class="rounded-full px-12 py-5 font-bold text-pink-600 text-lg hover:scale-105 transition-transform shadow-2xl"
          >
             Je m'inscris gratuitement
          </UButton>
          <p class="mt-4 text-sm text-pink-200 opacity-80">Pas de carte bancaire requise à l'inscription</p>
       </div>
    </section>

    <!-- Footer -->
    <footer class="bg-white dark:bg-gray-950 py-12 border-t border-gray-100 dark:border-gray-800">
       <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid md:grid-cols-4 gap-8">
             <div class="col-span-1 md:col-span-1">
                <span class="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600">
                  YoyoMatch
                </span>
                <p class="mt-4 text-gray-500 text-sm">
                   La plateforme de rencontre nouvelle génération. Plus humaine, plus intelligente, plus vraie.
                </p>
             </div>
             
             <div>
                <h4 class="font-bold mb-4">Produit</h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                   <li><NuxtLink to="/pricing" class="hover:text-pink-500">Tarifs</NuxtLink></li>
                   <li><NuxtLink to="#how-it-works" class="hover:text-pink-500">Comment ça marche</NuxtLink></li>
                   <li><NuxtLink to="/quiz" class="hover:text-pink-500">Le Quiz</NuxtLink></li>
                </ul>
             </div>

             <div>
                <h4 class="font-bold mb-4">Légal</h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                   <li><NuxtLink to="/privacy" class="hover:text-pink-500">Confidentialité</NuxtLink></li>
                   <li><NuxtLink to="/terms" class="hover:text-pink-500">Conditions d'utilisation</NuxtLink></li>
                   <li><NuxtLink to="/legal" class="hover:text-pink-500">Mentions légales</NuxtLink></li>
                </ul>
             </div>

             <div>
                <h4 class="font-bold mb-4">Contact</h4>
                <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                   <li>support@yoyomatch.com</li>
                   <li>Paris, France</li>
                   <li class="flex gap-4 mt-4">
                      <UIcon name="i-simple-icons-instagram" class="w-5 h-5 hover:text-pink-500 cursor-pointer" />
                      <UIcon name="i-simple-icons-twitter" class="w-5 h-5 hover:text-blue-400 cursor-pointer" />
                      <UIcon name="i-simple-icons-tiktok" class="w-5 h-5 hover:text-black dark:hover:text-white cursor-pointer" />
                   </li>
                </ul>
             </div>
          </div>
          <div class="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-sm text-gray-500">
             &copy; {{ new Date().getFullYear() }} YoyoMatch. Tous droits réservés.
          </div>
       </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'YoyoMatch - Trouvez l\'amour de votre vie',
  meta: [
    { name: 'description', content: 'YoyoMatch est la première application de rencontre slow-dating. Un match par mois, sélectionné par notre IA pour une compatibilité maximale.' }
  ]
})
</script>

<style scoped>
.gradient-text {
  @apply bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-600;
}

.animate-pulse-slow {
  animation: pulse 8s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.animate-bounce-slow {
  animation: bounce 3s infinite;
}

.animate-bounce-subtle {
    animation: bounceSubtle 2s infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-20px); }
}

@keyframes bounceSubtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.animate-fade-in-up {
    animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
