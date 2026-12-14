const themeSelect = document.querySelector("[data-theme-select]");

if (themeSelect) {
    const themeKey = "moroccan-history-theme";
    const themes = ["tradition", "bleu", "terre"];
    const isStorageRestriction = error => error instanceof DOMException
        && ["SecurityError", "QuotaExceededError"].includes(error.name);
    const updateTheme = theme => {
        document.documentElement.dataset.theme = theme;
        themeSelect.value = theme;

        const themeColor = document.querySelector('meta[name="theme-color"]');
        if (themeColor) {
            themeColor.content = getComputedStyle(document.documentElement)
                .getPropertyValue("--deep-green")
                .trim();
        }
    };

    let savedTheme = "tradition";
    try {
        const preference = localStorage.getItem(themeKey);
        if (themes.includes(preference)) {
            savedTheme = preference;
        }
    } catch (error) {
        if (!isStorageRestriction(error)) {
            throw error;
        }
        console.error("Impossible de lire la palette mémorisée.", error);
    }

    updateTheme(savedTheme);
    themeSelect.addEventListener("change", () => {
        const selectedTheme = themes.includes(themeSelect.value) ? themeSelect.value : "tradition";
        updateTheme(selectedTheme);

        try {
            localStorage.setItem(themeKey, selectedTheme);
        } catch (error) {
            if (!isStorageRestriction(error)) {
                throw error;
            }
            console.error("Impossible d’enregistrer la palette choisie.", error);
        }
    });
}

const historyDialog = document.querySelector("#history-modal");

if (historyDialog) {
    const modalDate = historyDialog.querySelector("[data-history-modal-date]");
    const modalTitle = historyDialog.querySelector("#history-modal-title");
    const modalDescription = historyDialog.querySelector("#history-modal-description");
    const modalDetails = historyDialog.querySelector("[data-history-modal-details]");
    const closeButtons = [...historyDialog.querySelectorAll("[data-history-modal-close]")];
    let activeTrigger = null;

    document.querySelectorAll(".timeline-date").forEach(button => {
        button.addEventListener("click", () => {
            const item = button.closest(".timeline-item");
            const title = item?.querySelector("h3");
            const description = item?.querySelector("div p");
            const details = item?.querySelector(".history-period-details");

            if (!item || !title || !description || !details) {
                throw new Error("Une période de la frise ne contient pas son contenu complet.");
            }

            activeTrigger = button;
            modalDate.textContent = button.textContent.replace(/\s+/g, " ").trim();
            modalTitle.textContent = title.textContent;
            modalDescription.textContent = description.textContent;
            modalDetails.replaceChildren(details.content.cloneNode(true));
            historyDialog.showModal();
        });
    });

    closeButtons.forEach(button => {
        button.addEventListener("click", () => historyDialog.close());
    });

    historyDialog.addEventListener("click", event => {
        if (event.target === historyDialog) {
            historyDialog.close();
        }
    });

    historyDialog.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            event.preventDefault();
            historyDialog.close();
        }
    });

    historyDialog.addEventListener("close", () => {
        if (activeTrigger?.isConnected) {
            activeTrigger.focus();
        }
        activeTrigger = null;
    });
}

const footballDialog = document.querySelector("#football-dialog");

if (footballDialog) {
    const galleryDialog = document.querySelector("#football-gallery-dialog");
    const modalDate = footballDialog.querySelector("[data-football-dialog-date]");
    const modalTitle = footballDialog.querySelector("#football-dialog-title");
    const modalBody = footballDialog.querySelector("[data-football-dialog-body]");
    const closeButtons = [...footballDialog.querySelectorAll("[data-football-dialog-close]")];
    const galleryImage = galleryDialog?.querySelector("[data-football-gallery-image]");
    const galleryContext = galleryDialog?.querySelector("[data-football-gallery-context]");
    const galleryTitle = galleryDialog?.querySelector("#football-gallery-title");
    const galleryCaption = galleryDialog?.querySelector("#football-gallery-caption");
    const galleryCount = galleryDialog?.querySelector("[data-football-gallery-count]");
    const galleryStatus = galleryDialog?.querySelector("[data-football-gallery-status]");
    const galleryPrevious = galleryDialog?.querySelector("[data-football-gallery-previous]");
    const galleryNext = galleryDialog?.querySelector("[data-football-gallery-next]");
    const galleryZoomOut = galleryDialog?.querySelector("[data-football-gallery-zoom-out]");
    const galleryZoomReset = galleryDialog?.querySelector("[data-football-gallery-zoom-reset]");
    const galleryZoomIn = galleryDialog?.querySelector("[data-football-gallery-zoom-in]");
    const galleryCloseButtons = galleryDialog
        ? [...galleryDialog.querySelectorAll("[data-football-gallery-close]")]
        : [];
    let activeTrigger = null;
    let activeGalleryTrigger = null;
    let activeStoryId = null;
    let activeGalleryIndex = 0;
    let galleryZoom = 1;

    if (!modalDate || !modalTitle || !modalBody || closeButtons.length === 0
        || !galleryDialog || !galleryImage || !galleryContext || !galleryTitle
        || !galleryCaption || !galleryCount || !galleryStatus || !galleryPrevious
        || !galleryNext || !galleryZoomOut || !galleryZoomReset || !galleryZoomIn
        || galleryCloseButtons.length === 0) {
        throw new Error("La fiche du musée du football ne contient pas ses commandes complètes.");
    }

    const storyTemplates = [...document.querySelectorAll('template[id^="story-"]')];
    const galleryItems = storyTemplates.flatMap(template => {
        const storyTrigger = [...document.querySelectorAll("[data-football-story]")]
            .find(button => button.dataset.footballStory === template.id);
        const figures = [...template.content.querySelectorAll(".football-story-photo")];

        if (!storyTrigger || !storyTrigger.dataset.storyTitle || !storyTrigger.dataset.storyDate) {
            throw new Error(`La pièce ${template.id} ne possède pas ses informations de galerie.`);
        }

        return figures.map((figure, imageIndex) => {
            const image = figure.querySelector("img");
            const caption = figure.querySelector("figcaption");
            const src = image?.getAttribute("src");

            if (!image || !caption || !src || !image.alt) {
                throw new Error(`Une image de ${template.id} ne possède pas son texte alternatif ou sa légende.`);
            }

            return {
                storyId: template.id,
                imageIndex,
                title: storyTrigger.dataset.storyTitle,
                date: storyTrigger.dataset.storyDate,
                src: new URL(src, document.baseURI).href,
                alt: image.alt,
                caption
            };
        });
    });

    if (galleryItems.length === 0) {
        throw new Error("La galerie du musée ne contient aucune image.");
    }

    const updateGalleryZoom = () => {
        galleryImage.style.transform = `scale(${galleryZoom})`;
        galleryZoomOut.disabled = galleryZoom <= 1;
        galleryZoomIn.disabled = galleryZoom >= 3;
        galleryZoomReset.textContent = `${Math.round(galleryZoom * 100)} %`;
        galleryStatus.textContent = `Zoom : ${Math.round(galleryZoom * 100)} %`;
    };

    const showGalleryItem = index => {
        activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
        galleryZoom = 1;

        const item = galleryItems[activeGalleryIndex];
        galleryContext.textContent = `${item.date} · ${item.title}`;
        galleryTitle.textContent = item.title;
        galleryImage.src = item.src;
        galleryImage.alt = item.alt;
        galleryCaption.replaceChildren(item.caption.cloneNode(true));
        galleryCount.textContent = `${activeGalleryIndex + 1} / ${galleryItems.length}`;
        galleryStatus.textContent = "";
        updateGalleryZoom();
    };

    const openGallery = (storyId, imageIndex, trigger) => {
        const itemIndex = galleryItems.findIndex(item => (
            item.storyId === storyId && item.imageIndex === imageIndex
        ));

        if (itemIndex < 0) {
            throw new Error("L’image sélectionnée est absente de la galerie du musée.");
        }

        activeGalleryTrigger = trigger;
        showGalleryItem(itemIndex);
        galleryDialog.showModal();
    };

    document.querySelectorAll("[data-football-story]").forEach(button => {
        button.addEventListener("click", () => {
            const template = document.getElementById(button.dataset.footballStory);
            const title = button.dataset.storyTitle;
            const date = button.dataset.storyDate;

            if (!(template instanceof HTMLTemplateElement) || !title || !date) {
                throw new Error("Une pièce du musée ne contient pas sa fiche complète.");
            }

            activeTrigger = button;
            activeStoryId = template.id;
            modalDate.textContent = date;
            modalTitle.textContent = title;
            modalBody.replaceChildren(template.content.cloneNode(true));
            modalBody.querySelectorAll(".football-story-photo").forEach((figure, imageIndex) => {
                const image = figure.querySelector("img");
                const caption = figure.querySelector("figcaption");

                if (!image || !caption) {
                    throw new Error("Une image de la fiche ne contient pas sa légende.");
                }

                const galleryButton = document.createElement("button");
                galleryButton.type = "button";
                galleryButton.className = "football-gallery-open";
                galleryButton.dataset.footballGalleryOpen = String(imageIndex);
                galleryButton.textContent = "Agrandir et parcourir la galerie";
                galleryButton.setAttribute("aria-label", `Agrandir l’image : ${image.alt}`);
                figure.insertBefore(galleryButton, caption);
            });
            footballDialog.showModal();
        });
    });

    modalBody.addEventListener("click", event => {
        const target = event.target instanceof Element ? event.target : null;
        const galleryButton = target?.closest("[data-football-gallery-open]");

        if (!(galleryButton instanceof HTMLButtonElement)) {
            return;
        }

        openGallery(activeStoryId, Number(galleryButton.dataset.footballGalleryOpen), galleryButton);
    });

    closeButtons.forEach(button => {
        button.addEventListener("click", () => footballDialog.close());
    });

    footballDialog.addEventListener("click", event => {
        if (event.target === footballDialog) {
            footballDialog.close();
        }
    });

    footballDialog.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            event.preventDefault();
            footballDialog.close();
        }
    });

    galleryCloseButtons.forEach(button => {
        button.addEventListener("click", () => galleryDialog.close());
    });

    galleryPrevious.addEventListener("click", () => showGalleryItem(activeGalleryIndex - 1));
    galleryNext.addEventListener("click", () => showGalleryItem(activeGalleryIndex + 1));
    galleryZoomOut.addEventListener("click", () => {
        galleryZoom = Math.max(1, galleryZoom - 0.25);
        updateGalleryZoom();
    });
    galleryZoomIn.addEventListener("click", () => {
        galleryZoom = Math.min(3, galleryZoom + 0.25);
        updateGalleryZoom();
    });
    galleryZoomReset.addEventListener("click", () => {
        galleryZoom = 1;
        updateGalleryZoom();
    });

    galleryImage.addEventListener("error", () => {
        galleryStatus.textContent = "Cette image n’a pas pu être chargée.";
    });
    galleryImage.addEventListener("load", () => {
        galleryStatus.textContent = `Zoom : ${Math.round(galleryZoom * 100)} %`;
    });

    galleryDialog.addEventListener("click", event => {
        if (event.target === galleryDialog) {
            galleryDialog.close();
        }
    });

    galleryDialog.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            event.preventDefault();
            galleryDialog.close();
        } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            showGalleryItem(activeGalleryIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showGalleryItem(activeGalleryIndex + 1);
        } else if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            galleryZoom = Math.min(3, galleryZoom + 0.25);
            updateGalleryZoom();
        } else if (event.key === "-") {
            event.preventDefault();
            galleryZoom = Math.max(1, galleryZoom - 0.25);
            updateGalleryZoom();
        } else if (event.key === "0") {
            event.preventDefault();
            galleryZoom = 1;
            updateGalleryZoom();
        }
    });

    galleryDialog.addEventListener("close", () => {
        if (activeGalleryTrigger?.isConnected) {
            activeGalleryTrigger.focus();
        }
        activeGalleryTrigger = null;
    });

    footballDialog.addEventListener("close", () => {
        if (activeTrigger?.isConnected) {
            activeTrigger.focus();
        }
        activeTrigger = null;
        activeStoryId = null;
    });
}

const carousel = document.querySelector(".hero-carousel");

if (carousel) {
    const slides = [...carousel.querySelectorAll(".hero-slide")];
    const regionLabel = carousel.querySelector("[data-carousel-region]");
    const caption = carousel.querySelector("[data-carousel-caption]");
    const count = carousel.querySelector("[data-carousel-count]");
    const indicators = [...carousel.querySelectorAll("[data-carousel-indicator]")];
    const previousButton = carousel.querySelector("[data-carousel-previous]");
    const nextButton = carousel.querySelector("[data-carousel-next]");
    let activeIndex = 0;

    const showSlide = index => {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            slide.hidden = slideIndex !== activeIndex;
        });

        const activeSlide = slides[activeIndex];
        regionLabel.textContent = activeSlide.dataset.region;
        caption.textContent = activeSlide.dataset.caption;
        count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

        indicators.forEach((indicator, indicatorIndex) => {
            indicator.setAttribute("aria-pressed", String(indicatorIndex === activeIndex));
        });
    };

    previousButton.addEventListener("click", () => showSlide(activeIndex - 1));
    nextButton.addEventListener("click", () => showSlide(activeIndex + 1));

    indicators.forEach(indicator => {
        indicator.addEventListener("click", () => showSlide(Number(indicator.dataset.carouselIndicator)));
    });

    carousel.addEventListener("keydown", event => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showSlide(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showSlide(activeIndex + 1);
        }
    });

    showSlide(activeIndex);
}