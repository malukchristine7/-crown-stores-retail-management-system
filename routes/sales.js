const router = require('express').Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
router.use(requireAuth);

router.get('/', async (req,res,next) => {
  try {
    const [sales] = await db.query('SELECT s.*,COALESCE(c.name,"Walk-in customer") AS customer FROM sales s LEFT JOIN customers c ON c.id=s.customer_id ORDER BY s.created_at DESC LIMIT 100');
    const [products] = await db.query('SELECT id,name,sku,price,quantity FROM products WHERE quantity>0 ORDER BY name');
    res.render('sales', { title:'Sales', sales, products });
  } catch(err){ next(err); }
});

router.post('/', async (req,res,next) => {
  const conn = await db.getConnection();
  try {
    const productId = Number(req.body.product_id);
    const quantity = Number(req.body.quantity);
    const payment = ['Cash','Mobile Money','Card'].includes(req.body.payment_method) ? req.body.payment_method : 'Cash';
    if(!Number.isInteger(productId)||!Number.isInteger(quantity)||quantity<1) {
      req.flash('error','Choose a product and a valid quantity.'); return res.redirect('/sales');
    }
    await conn.beginTransaction();
    const [items] = await conn.execute('SELECT id,price,quantity FROM products WHERE id=? FOR UPDATE',[productId]);
    if(!items.length || items[0].quantity<quantity) throw new Error('Not enough stock available for this sale.');
    const unitPrice = Number(items[0].price), total = unitPrice*quantity;
    const [sale] = await conn.execute('INSERT INTO sales(total,payment_method,sold_by) VALUES(?,?,?)',[total,payment,req.session.user.id]);
    await conn.execute('INSERT INTO sale_items(sale_id,product_id,quantity,unit_price,subtotal) VALUES(?,?,?,?,?)',[sale.insertId,productId,quantity,unitPrice,total]);
    await conn.execute('UPDATE products SET quantity=quantity-? WHERE id=?',[quantity,productId]);
    await conn.commit();
    req.flash('success','Sale recorded and stock updated.'); res.redirect('/sales');
  } catch(err) {
    await conn.rollback();
    req.flash('error',err.message.includes('stock') ? err.message : 'Unable to record sale.');
    res.redirect('/sales');
  } finally { conn.release(); }
});
module.exports = router;
