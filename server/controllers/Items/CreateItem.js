import Item from '../../models/Item.js';

const createItem = async (req, res) => {
  try {
    // req.body has text fields; req.files holds uploaded images
    const itemData = req.body || {};

    // Build image URLs from uploaded files (if any)
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      const host = `${req.protocol}://${req.get('host')}`; // e.g., http://localhost:4000
      imageUrls = req.files.map(f => `${host}/uploads/items/${f.filename}`);
    }

    const newItem = new Item({
      ...itemData,
      img: imageUrls.length ? imageUrls : itemData.img || [],
    });

    await newItem.save();
    return res.status(200).json({ ok: true, msg: 'Item Created', item: newItem });
  } catch (error) {
    console.error('createItem error:', error);
    return res.status(500).json({ ok: false, msg: 'Server error' });
  }
};

export default createItem;
