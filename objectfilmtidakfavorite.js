const tidakFavoriteFilms = [
    {
        judul: "Makmum",
        tahun: 2019,
        favorit: false,
        genre: ["Horor"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "KKN di Desa Penari",
        tahun: 2022,
        favorit: false,
        genre: ["Horor", "Misteri"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Siksa Kubur",
        tahun: 2024,
        favorit: false,
        genre: ["Horor", "Religi"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Danur",
        tahun: 2017,
        favorit: false,
        genre: ["Horor"],
        detail: {
            negara: "Indonesia"
        }
    },
    {
        judul: "Ivanna",
        tahun: 2022,
        favorit: false,
        genre: ["Horor"],
        detail: {
            negara: "Indonesia"
        }
    }
];

for (let i = 0; i < tidakFavoriteFilms.length; i++) {
    console.log("===== FILM " + (i + 1) + " =====");

    for (let key in tidakFavoriteFilms[i]) {
        console.log(key + " : ", tidakFavoriteFilms[i][key]);
    }

    console.log("------------------");
}