const router = require('express').Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const [[products]] = await db.query('SELECT COUNT(*) AS count FROM products');
    const [[stock]] = await db.query('SELECT COALESCE(SUM(quantity),0) AS count FROM products');
    const [[lowStock]] = await db.query('SELECT COUNT(*) AS count FROM products WHERE quantity <= reorder_level');
    const [[today]] = await db.query('SELECT COUNT(*) AS count, COALESCE(SUM(total),0) AS revenue FROM sales WHERE DATE(created_at)=CURDATE()');
    const [recent] = await db.query('SELECT s.id,s.total,s.payment_method,s.created_at,COALESCE(c.name,"Walk-in customer") AS customer FROM sales s LEFT JOIN customers c ON c.id=s.customer_id ORDER BY s.created_at DESC LIMIT 6');
    res.render('dashboard', { title: 'Dashboard', stats: { products: products.count, stock: stock.count, lowStock: lowStock.count, sales: today.count, revenue: today.revenue }, recent });
  } catch (err) { next(err); }
});
module.exports = router;
