const dogController = require('../controllers/dogController');
const { Router } = require('express');
const router = Router();
const { requireAuth } = require('../middlewares/requireAuth');

router.post('/register',requireAuth, dogController.dog_registration);
router.post('/adopt', requireAuth, dogController.dog_adoption);
router.delete('/remove', requireAuth, dogController.dog_remove);
router.get('/registered', requireAuth, dogController.dog_list_registered);
router.get('/adopted', requireAuth, dogController.dog_list_adopted);

module.exports = router;