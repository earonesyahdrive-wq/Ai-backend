import express from "express";

const app = express();

app.use(express.json());

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.post("/api/analisa", async (req, res) => {

    try {

        const data = req.body;

        const prompt = `
Analisa inovasi berikut:

Judul: ${data.judul}
Kategori: ${data.kategori}
Unit Kerja: ${data.unitKerja}
Latar Belakang: ${data.latarBelakang}
Deskripsi: ${data.deskripsi}

Berikan JSON dengan format:

{
 "ringkasan":"",
 "saran":"",
 "kendala":"",
 "risiko":"",
 "regulasi":"",
 "dasar_hukum":"",
 "prediksi":"",
 "skor":""
}
`;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                })
            }
        );

        const result = await response.json();

        res.json(result);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(3000, () => {
    console.log("Server running");
});