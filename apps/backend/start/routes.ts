/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
*/

import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const AuthController = () => import('#controllers/auth_controller')
const ProfileController = () => import('#controllers/profile_controller')
const QuizController = () => import('#controllers/quiz_controller')
const MatchController = () => import('#controllers/match_controller')
const PaymentController = () => import('#controllers/payment_controller')
const ChatController = () => import('#controllers/chat_controller')
const AdminController = () => import('#controllers/admin_controller')

/*
|--------------------------------------------------------------------------
| Health check
|--------------------------------------------------------------------------
*/
router.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

/*
|--------------------------------------------------------------------------
| Auth routes
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.post('/signup', [AuthController, 'signup'])
  router.post('/login', [AuthController, 'login'])
  router.post('/logout', [AuthController, 'logout'])
  router.post('/verify', [AuthController, 'verify'])
  router.post('/forgot-password', [AuthController, 'forgotPassword'])
  router.post('/reset-password', [AuthController, 'resetPassword'])
  router.get('/me', [AuthController, 'me']) // No middleware - controller handles auth
  router.post('/refresh', [AuthController, 'refresh'])
}).prefix('/auth')

/*
|--------------------------------------------------------------------------
| Profile routes (authenticated)
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.get('/', [ProfileController, 'show'])
  router.get('/:userId', [ProfileController, 'showUser'])
  router.post('/', [ProfileController, 'store'])
  router.put('/', [ProfileController, 'update'])
  router.post('/photo', [ProfileController, 'uploadPhoto'])
  router.post('/gallery-photo', [ProfileController, 'uploadGalleryPhoto'])
}).prefix('/profile').use(middleware.auth())

/*
|--------------------------------------------------------------------------
| Quiz routes (authenticated)
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.get('/questions', [QuizController, 'questions'])
  router.post('/submit', [QuizController, 'submit'])
  router.get('/results', [QuizController, 'results'])
}).prefix('/quiz').use(middleware.auth())

/*
|--------------------------------------------------------------------------
| Match routes (authenticated)
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.get('/current', [MatchController, 'current'])
  router.post('/respond', [MatchController, 'respond'])
  router.post('/find', [MatchController, 'find'])
  router.get('/history', [MatchController, 'history'])
  router.get('/:matchId/reveal', [MatchController, 'reveal'])
}).prefix('/match').use(middleware.auth())

/*
|--------------------------------------------------------------------------
| Chat routes (authenticated)
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.get('/conversations', [ChatController, 'conversations'])
  router.get('/:conversationId', [ChatController, 'messages'])
  router.post('/:conversationId/send', [ChatController, 'send'])
  router.post('/:conversationId/answer-icebreaker', [ChatController, 'answerIcebreaker'])
}).prefix('/chat').use(middleware.auth())

/*
|--------------------------------------------------------------------------
| Payment routes
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.post('/create-session', [PaymentController, 'createSession']).use(middleware.auth())
  router.post('/webhook', [PaymentController, 'webhook']) // No auth - Stripe webhook
  router.get('/history', [PaymentController, 'history']).use(middleware.auth())
}).prefix('/payment')

/*
|--------------------------------------------------------------------------
| Admin routes
|--------------------------------------------------------------------------
*/
router.group(() => {
  router.get('/stats', [AdminController, 'stats'])
  router.get('/users', [AdminController, 'users'])
  router.post('/users/:id/toggle-role', [AdminController, 'toggleRole'])
}).prefix('/admin').use([middleware.auth(), middleware.admin()])

