const express = require('express');
const router = express.Router();
const placement = require('../models/Placement');
const placementcontroller = require('../Controllers/placementControllers');

router.post('/createPlacement', placementcontroller.createplacement);
router.post('/getsPlacement', placementcontroller.getplacementGetAll);
module.exports = router;