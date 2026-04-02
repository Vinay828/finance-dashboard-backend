const router = require('express').Router();
const Record = require('../models/Record');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.post('/', auth, authorize('admin'), async (req, res) => {
  try {
    const { amount, type, category, date } = req.body;

    if (!amount || !type || !category || !date) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const record = await Record.create(req.body);
    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: "Error creating record" });
  }
});

router.get('/', auth, authorize('admin', 'analyst', 'viewer'), async (req, res) => {
  try {
    const {
      page = 1,
      limit = 5,
      search,
      type,
      category,
      startDate,
      endDate
    } = req.query;

    let filter = { isDeleted: false };

    if (type) filter.type = type;

    if (category) filter.category = category;

    if (search) {
      filter.category = { $regex: search, $options: 'i' };
    }

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const records = await Record.find(filter)
      .sort({ createdAt: -1 }) // latest first
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(records);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching records" });
  }
});


router.put('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(record);
  } catch (err) {
    res.status(500).json({ msg: "Error updating record" });
  }
});


router.delete('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    await Record.findByIdAndUpdate(req.params.id, {
      isDeleted: true
    });

    res.json({ msg: "Record soft deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting record" });
  }
});

module.exports = router;