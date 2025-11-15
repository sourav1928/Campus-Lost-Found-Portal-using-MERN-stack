import Item from '../../models/Item.js';

const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Item.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ ok: false, msg: 'Not found' });
    return res.status(200).json({ ok: true, item: updated });
  } catch (err) {
    console.error('updateItem error', err);
    return res.status(500).json({ ok: false, msg: 'Server error' });
  }
};
export default updateItem;
