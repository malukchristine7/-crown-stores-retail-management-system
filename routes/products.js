const router = require('express').Router();
const db = require('../config/db');
const { requireAuth } = require('../middleware/auth');
router.use(requireAuth);

router.get('/', async (req,res,next) => {
  try {
    const [products] = await db.query('SELECT * FROM products ORDER BY created_at DESC');
    res.render('products', { title:'Products', products });
  } catch(err){ next(err); }
});
router.post('/', async (req,res,next) => {
  try {
    const {name,sku,category,price,quantity,reorder_level} = req.body;
    if (!name || !sku || !category || Number(price)<0 || Number(quantity)<0) {
      req.flash('error','Enter valid product details.'); return res.redirect('/products');
    }
    await db.execute('INSERT INTO products(name,sku,category,price,quantity,reorder_level) VALUES(?,?,?,?,?,?)',
      [name.trim(),sku.trim(),category.trim(),Number(price),Number(quantity),Number(reorder_level)||5]);
    req.flash('success','Product added successfully.'); res.redirect('/products');
  } catch(err){ if(err.code==='ER_DUP_ENTRY'){req.flash('error','That SKU already exists.');return res.redirect('/products');} next(err); }
});
router.post('/:id/delete', async (req,res,next) => {
  try {
    await db.execute('DELETE FROM products WHERE id=?',[req.params.id]);
    req.flash('success','Product deleted.'); res.redirect('/products');
  } catch(err){ next(err); }
});
module.exports = router;
