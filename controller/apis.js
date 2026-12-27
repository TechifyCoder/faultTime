import express from 'express';
import db from './db.js';

const router = express.Router();


router.post('/apis', async (req, res) => {
    try {
        const { name, urls, method = 'GET' } = req.body;

            

        if (!urls || urls.trim().length === 0) {
            return res.json({ message: 'please enter URL' });
        } else if (!urls.startsWith("https://") || !urls.statrtswith("http://")) {
            return res.json({
                message: "Please Enter Valid URL starts with (https:// ) OR (http://)"
            })
        }

        const allowed = ['GET', 'POST','PUT','PATCH','DELETE'];
        if (!allowed.includes(method)) {
            return res.status(400).json({
                message: 'Inavlid Method'
            })
        }
        const finalData = { name, urls, method };

        return res.status(200).json({
            success: true,
            message: "All condition passes",
            data: finalData,
        })

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
})


export default router;