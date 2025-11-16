const express = require("express");
const app = express();

app.use(express.static("public"));
app.use(express.json());

// API Test
app.get("/api/mesaj", (req, res) => {
    res.json({ mesaj: "API çalıştı!" });
});

// Basit bakiye verisi (RAM'de tutulur)
let bakiyeler = {};

// Bakiye yükleme
app.post("/api/bakiye-yukle", (req, res) => {
    const { kullanici, miktar } = req.body;

    if (!bakiyeler[kullanici]) bakiyeler[kullanici] = 0;

    bakiyeler[kullanici] += miktar;

    res.json({ bakiye: bakiyeler[kullanici] });
});

// Sunucu
app.listen(3000, () =>
    console.log("Sunucu çalışıyor: http://localhost:3000")
);
