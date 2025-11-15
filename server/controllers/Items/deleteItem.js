import Item from '../../models/Item.js';
import fs from 'fs';
import path from 'path';

const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ ok: false, msg: 'Not found' });

    // Optional: delete local image files (if stored locally)
    if (item.img && item.img.length) {
      item.img.forEach(imgUrl => {
        try {
          if (imgUrl.startsWith('http')) {
            // local url like http://localhost:4000/uploads/items/filename
            const parts = imgUrl.split('/uploads/items/');
            if (parts[1]) {
              const filePath = path.join(process.cwd(), 'uploads', 'items', parts[1]);
              if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
            }
          }
        } catch (e) {
          console.warn('Could not delete file', e);
        }
      });
    }

    await item.deleteOne();
    return res.status(200).json({ ok: true, msg: 'Deleted' });
  } catch (err) {
    console.error('deleteItem error', err);
    return res.status(500).json({ ok: false, msg: 'Server error' });
  }
};
export default deleteItem;
