const cities = {
    "Tanger": [-5.81, 35.77],
    "Tétouan": [-5.37, 35.57],
    "Chefchaouen": [-5.27, 35.17],
    "Oujda": [-1.91, 34.68],
    "Nador": [-2.94, 35.17],
    "Fès": [-4.99, 34.03],
    "Meknès": [-5.55, 33.89],
    "Taza": [-4.01, 34.22],
    "Rabat": [-6.84, 34.02],
    "Salé": [-6.80, 34.03],
    "Kénitra": [-6.58, 34.26],
    "Béni Mellal": [-6.35, 32.34],
    "Khénifra": [-5.67, 32.94],
    "Casablanca": [-7.59, 33.57],
    "El Jadida": [-8.50, 33.23],
    "Settat": [-7.62, 33.00],
    "Marrakech": [-7.98, 31.63],
    "Safi": [-9.24, 32.30],
    "Essaouira": [-9.77, 31.51],
    "Errachidia": [-4.43, 31.93],
    "Ouarzazate": [-6.91, 30.92],
    "Zagora": [-5.84, 30.33],
    "Agadir": [-9.60, 30.43],
    "Taroudant": [-8.88, 30.47],
    "Taliouine": [-8.18, 30.53],
    "Guelmim": [-10.06, 28.99],
    "Sidi Ifni": [-10.17, 29.38],
    "Laâyoune": [-13.20, 27.15],
    "Es-Semara": [-11.10, 26.74],
    "Dakhla": [-15.96, 23.70],
    "Aousserd": [-14.33, 22.55]
};

const foodPhotos = {
    tagine: {
        src: "../images/food-tagine.jpg",
        alt: "Tajine marocain au poulet, citrons confits et olives",
        caption: "Tajine au poulet, citrons confits et olives",
        artist: "Foodista",
        license: "CC BY 2.0",
        href: "https://commons.wikimedia.org/wiki/File:Moroccan_food-Chicken_tagine_with_preserved_lemons_and_olives-01.jpg"
    },
    pastilla: {
        src: "../images/food-pastilla.jpg",
        alt: "Pastilla marocaine photographiée à Casablanca",
        caption: "Pastilla · spécialité également préparée à Casablanca",
        artist: "Mounir Neddi",
        license: "CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:Pastilla_from_Souk_Jmiaa_in_Casablanca_14.jpg"
    },
    couscous: {
        src: "../images/food-tanjia-couscous.jpg",
        alt: "Tanjia et couscous marocains aux fruits",
        caption: "Tanjia et couscous marocains",
        artist: "HaJunkiyada",
        license: "CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:Liat_Portal_for_Foodie_Disorder_-_Moroccan_Tanjia_and_Couscous_with_Fried_Fruit.jpg"
    },
    tea: {
        src: "../images/food-mint-tea.jpg",
        alt: "Thé à la menthe marocain servi dans des verres",
        caption: "Thé à la menthe · un geste d’hospitalité",
        artist: "Sarkar Sayantan",
        license: "CC BY-SA 4.0",
        href: "https://commons.wikimedia.org/wiki/File:Moroccan_Mint_Tea_-_1.jpg"
    }
};

const map = document.querySelector(".morocco-map");
const directory = document.querySelector(".region-directory");
const cityTitle = document.querySelector("#selected-city-title");
const cityPrompt = document.querySelector(".selected-city-prompt");
const cityContent = document.querySelector(".selected-city-content");
const cityPhoto = document.querySelector(".selected-city-photo");
const cityImage = document.querySelector(".selected-city-image");
const cityPhotoCaption = document.querySelector(".selected-city-photo-caption");
const cityFood = document.querySelector(".selected-city-food");
const cityFoodImage = document.querySelector(".selected-city-food-image");
const cityFoodCaption = document.querySelector(".selected-city-food-caption");
const cityFoodCredit = document.querySelector(".selected-city-food-credit");
const destinationCards = [...document.querySelectorAll(".destination-card")];
const citySearch = document.querySelector(".city-search");
const cityIndex = document.querySelector(".map-city-index");

const featuredCityPhotos = {
    "Fès": {
        src: "../images/moroccan-zellige-fes.jpg",
        alt: "Mosaïque traditionnelle de zellige à Fès",
        caption: "Zellige traditionnel · Fès"
    },
    "Rabat": {
        src: "../images/rabat-medina.jpg",
        alt: "Architecture de la médina de Rabat",
        caption: "Architecture de la médina · Rabat"
    },
    "Essaouira": {
        src: "../images/essaouira-medina.jpg",
        alt: "Ruelles de la médina d’Essaouira",
        caption: "Médina historique · Essaouira"
    },
    "Safi": {
        src: "../images/moroccan-pottery.jpg",
        alt: "Poteries artisanales marocaines, un savoir-faire présent à Safi",
        caption: "Poterie artisanale marocaine · Safi"
    }
};

if (map && directory && cityTitle && cityPrompt && cityContent) {
    const project = ([longitude, latitude]) => ({
        x: 34 + ((longitude + 17.4) / 16.5) * 630,
        y: 28 + ((36 - latitude) / 15.2) * 585
    });

    const outline = [
        [-5.8, 35.9], [-5.4, 35.8], [-5.1, 35.5], [-4.7, 35.2],
        [-3.8, 35.2], [-2.9, 35.25], [-2.7, 35.1], [-2, 35.1], [-1.5, 34.8],
        [-1.7, 33.9], [-2.2, 33], [-2.8, 31.5], [-3.5, 30],
        [-4.1, 28.5], [-4.6, 27.5], [-8.67, 27.3], [-8.67, 20.8],
        [-16.8, 20.8], [-17.1, 22], [-16.8, 23.4], [-16, 23.7],
        [-15, 26], [-13.2, 27.15], [-11.5, 28], [-10.2, 29.35], [-10, 30.5],
        [-9.9, 31.5], [-9.6, 32], [-9.3, 33.2], [-9, 34],
        [-8.1, 34.8], [-7, 35.2], [-6.3, 35.3], [-6, 35.8]
    ];
    const outlinePath = `${outline.map((point, index) => {
        const { x, y } = project(point);
        return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ")} Z`;

    map.querySelector(".map-country").setAttribute("d", outlinePath);
    map.querySelector(".map-country-pattern").setAttribute("d", outlinePath);
    map.querySelector(".map-outline").setAttribute("d", outlinePath);

    const markers = map.querySelector(".map-markers");
    const cityCards = [...directory.querySelectorAll(".city-card")];
    const markersByCity = new Map();
    const svgNamespace = "http://www.w3.org/2000/svg";
    const occupiedLabels = [];
    const labelPriority = [
        "Casablanca", "Rabat", "Fès", "Marrakech", "Tanger", "Agadir", "Dakhla",
        "Essaouira", "Oujda", "Laâyoune", "Tétouan", "Chefchaouen", "Meknès"
    ];

    const cityIndexButtons = new Map();
    const normalizeCityName = name => name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    for (const card of cityCards) {
        const name = card.querySelector(".city-name").textContent.trim();
        const regionName = card.closest(".region-group").querySelector(".region-heading h2").textContent.trim();
        const button = document.createElement("button");
        button.className = "city-index-button";
        button.type = "button";
        button.textContent = name;
        button.setAttribute("aria-label", `${name} · ${regionName}`);
        button.setAttribute("aria-pressed", "false");
        button.addEventListener("click", () => {
            showCity(card);
            cityTitle.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
        cityIndex?.append(button);
        cityIndexButtons.set(name, button);
    }

    const placeLabel = (name, x, y) => {
        const textWidth = Math.max(34, name.length * 5.7);
        const labelWidth = textWidth + 10;
        const candidates = [
            [12, -9, "start"], [-12, -9, "end"], [12, 14, "start"], [-12, 14, "end"],
            [0, -21, "middle"], [0, 21, "middle"], [20, 2, "start"], [-20, 2, "end"]
        ];
        let bestPlacement = null;
        let leastOverlap = Infinity;

        for (const [offsetX, offsetY, anchor] of candidates) {
            const labelX = x + offsetX;
            const baseline = y + offsetY;
            const left = anchor === "start" ? labelX : anchor === "end" ? labelX - labelWidth : labelX - labelWidth / 2;
            const rectangle = { left, right: left + labelWidth, top: baseline - 12, bottom: baseline + 4 };
            const withinMap = rectangle.left >= 8 && rectangle.right <= 692 && rectangle.top >= 8 && rectangle.bottom <= 642;
            const overlap = occupiedLabels.reduce((total, other) => {
                const width = Math.max(0, Math.min(rectangle.right + 3, other.right) - Math.max(rectangle.left - 3, other.left));
                const height = Math.max(0, Math.min(rectangle.bottom + 3, other.bottom) - Math.max(rectangle.top - 3, other.top));
                return total + width * height;
            }, 0);
            if (withinMap && overlap < leastOverlap) {
                leastOverlap = overlap;
                bestPlacement = { x: labelX, y: baseline, anchor, rectangle };
                if (overlap === 0) {
                    break;
                }
            }
        }

        if (bestPlacement) {
            occupiedLabels.push(bestPlacement.rectangle);
            return bestPlacement;
        }

        return null;
    };

    const showCity = (card, keepDirectoryOpen = true) => {
        const name = card.querySelector(".city-name").textContent.trim();
        const region = card.querySelector(".city-region").textContent.trim();

        cityTitle.textContent = name;
        cityPrompt.textContent = region;
        cityContent.replaceChildren(...[...card.querySelector(".city-details").children].map(
            paragraph => paragraph.cloneNode(true)
        ));

        const photo = featuredCityPhotos[name];
        if (cityPhoto && cityImage && cityPhotoCaption) {
            cityPhoto.hidden = !photo;
            if (photo) {
                cityImage.src = photo.src;
                cityImage.alt = photo.alt;
                cityPhotoCaption.textContent = photo.caption;
            }
        }

        const foodDescription = [...card.querySelector(".city-details").children]
            .find(paragraph => paragraph.textContent.includes("À goûter"));
        const foodText = foodDescription?.textContent ?? "";
        let foodPhoto = foodPhotos.tea;
        if (/pastilla/i.test(foodText)) {
            foodPhoto = foodPhotos.pastilla;
        } else if (/tanjia|couscous/i.test(foodText)) {
            foodPhoto = foodPhotos.couscous;
        } else if (/tajine|tagine/i.test(foodText)) {
            foodPhoto = foodPhotos.tagine;
        } else if (/poisson|sardine|fruits? de mer|hu[iî]tres?/i.test(foodText)) {
            foodPhoto = foodPhotos.tea;
        } else if (/miel|olive|pâtisser|amande|safran|huile d’argan|dattes?|pain/i.test(foodText)) {
            foodPhoto = foodPhotos.couscous;
        }

        if (cityFood && cityFoodImage && cityFoodCaption && cityFoodCredit) {
            cityFood.hidden = false;
            cityFoodImage.src = foodPhoto.src;
            cityFoodImage.alt = foodPhoto.alt;
            cityFoodCaption.textContent = foodPhoto.caption;
            cityFoodCredit.href = foodPhoto.href;
            cityFoodCredit.textContent = `${foodPhoto.artist} · ${foodPhoto.license}`;
        }

        for (const destinationCard of destinationCards) {
            destinationCard.setAttribute("aria-pressed", String(destinationCard.dataset.city === name));
        }

        for (const [cityName, button] of cityIndexButtons) {
            button.setAttribute("aria-pressed", String(cityName === name));
        }

        for (const [marker, markerCard] of markersByCity) {
            const isSelected = markerCard === card;
            marker.classList.toggle("is-selected", isSelected);
            marker.setAttribute("aria-pressed", String(isSelected));
        }

        for (const otherCard of cityCards) {
            if (otherCard !== card) {
                otherCard.open = false;
            }
        }
        if (keepDirectoryOpen) {
            card.open = true;
        }
    };

    const orderedCards = [...cityCards].sort((first, second) => {
        const firstName = first.querySelector(".city-name").textContent.trim();
        const secondName = second.querySelector(".city-name").textContent.trim();
        const firstPriority = labelPriority.indexOf(firstName);
        const secondPriority = labelPriority.indexOf(secondName);
        return (firstPriority === -1 ? 99 : firstPriority) - (secondPriority === -1 ? 99 : secondPriority);
    });

    for (const card of orderedCards) {
        const name = card.querySelector(".city-name").textContent.trim();
        const coordinates = cities[name];
        if (!coordinates) {
            console.error(`Missing map coordinates for ${name}.`);
            continue;
        }

        const { x, y } = project(coordinates);
        const marker = document.createElementNS(svgNamespace, "g");
        marker.classList.add("city-marker");
        marker.setAttribute("role", "button");
        marker.setAttribute("tabindex", "0");
        marker.setAttribute("aria-label", `Afficher les informations de ${name}`);
        marker.setAttribute("aria-pressed", "false");
        marker.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);

        const hitArea = document.createElementNS(svgNamespace, "circle");
        hitArea.classList.add("city-marker-hit");
        hitArea.setAttribute("r", "17");

        const dot = document.createElementNS(svgNamespace, "circle");
        dot.classList.add("city-marker-dot");
        dot.setAttribute("r", "6");

        const labelPosition = placeLabel(name, x, y);
        if (labelPosition) {
            const label = document.createElementNS(svgNamespace, "text");
            label.classList.add("city-marker-label");
            label.setAttribute("x", (labelPosition.x - x).toFixed(1));
            label.setAttribute("y", (labelPosition.y - y).toFixed(1));
            label.setAttribute("text-anchor", labelPosition.anchor);
            label.textContent = name;
            marker.append(hitArea, dot, label);
        } else {
            marker.append(hitArea, dot);
        }

        const title = document.createElementNS(svgNamespace, "title");
        title.textContent = name;
        marker.append(title);
        marker.addEventListener("click", () => showCity(card));
        marker.addEventListener("keydown", event => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                showCity(card);
            }
        });
        markers.append(marker);
        markersByCity.set(marker, card);

        card.querySelector("summary").addEventListener("click", () => {
            showCity(card, false);
        });

    }

    citySearch?.addEventListener("input", () => {
    const query = normalizeCityName(citySearch.value.trim());
        for (const [name, button] of cityIndexButtons) {
        button.hidden = query !== "" && !normalizeCityName(name).includes(query);
        }
    });

    for (const destinationCard of destinationCards) {
        const cityName = destinationCard.dataset.city;
        const card = cityCards.find(
            cityCard => cityCard.querySelector(".city-name").textContent.trim() === cityName
        );

        if (!card) {
            console.error(`Missing city details for destination photo ${cityName}.`);
            continue;
        }

        destinationCard.addEventListener("click", () => showCity(card));
    }

    if (cityCards.length !== Object.keys(cities).length) {
        console.error("The city list and map coordinates do not match.");
    }
}
