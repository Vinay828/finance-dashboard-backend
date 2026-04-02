const router = require('express').Router();
const Record = require('../models/Record');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');

router.get('/', auth, authorize('admin', 'analyst'), async (req, res) => {
  try {
    const records = await Record.find({ isDeleted: false });

    const totalIncome = records
      .filter(r => r.type === 'income')
      .reduce((sum, r) => sum + r.amount, 0);

    const totalExpense = records
      .filter(r => r.type === 'expense')
      .reduce((sum, r) => sum + r.amount, 0);

    const netBalance = totalIncome - totalExpense;

    const categoryWise = await Record.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    const recentActivity = await Record.find({ isDeleted: false })
      .sort({ createdAt: -1 })
      .limit(5);

    const monthlyTrends = await Record.aggregate([
      { $match: { isDeleted: false } },
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id": 1 } }
    ]);

    res.json({
      totalIncome,
      totalExpense,
      netBalance,
      categoryWise,
      recentActivity,
      monthlyTrends
    });

  } catch (err) {
    res.status(500).json({ msg: "Error fetching dashboard data" });
  }
});

module.exports = router;