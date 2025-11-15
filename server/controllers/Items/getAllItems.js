import Item from '../../models/Item.js';

const getAllItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    return res.status(200).json({ ok: true, items });
  } catch (err) {
    console.error('getAllItems error', err);
    return res.status(500).json({ ok: false, msg: 'Server error' });
  }
};

export default getAllItems;
