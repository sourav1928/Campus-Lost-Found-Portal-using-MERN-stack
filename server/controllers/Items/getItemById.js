import Item from '../../models/Item.js';

const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id).lean();
    if (!item) return res.status(404).json({ ok: false, msg: 'Not found' });
    return res.status(200).json({ ok: true, item });
  } catch (err) {
    console.error('getItemById error', err);
    return res.status(500).json({ ok: false, msg: 'Server error' });
  }
};

export default getItemById;
