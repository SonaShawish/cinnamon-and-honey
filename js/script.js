
/* ========================================
   CINNAMON & HONEY CAFÉ
   WEBSITE JAVASCRIPT
======================================== */

"use strict";

/* ========================================
   01. FEATURED COFFEE
======================================== */

const coffeeCards = document.querySelectorAll(".coffee-card");
const featuredCoffee = document.querySelector(".coffee-card");

if (featuredCoffee) {
    featuredCoffee.classList.add("featured-coffee");

    const signatureLabel = document.createElement("span");

    signatureLabel.textContent = "Our Signature Coffee";
    signatureLabel.classList.add("signature-label");

    featuredCoffee.appendChild(signatureLabel);
}


/* ========================================
   02. COFFEE MENU FILTERS
======================================== */

const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove("active");
            filterButton.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        coffeeCards.forEach((card) => {

            const matchesCategory =
                selectedCategory === "all" ||
                selectedCategory === card.dataset.category;

            card.classList.toggle("is-hidden", !matchesCategory);

        });

    });

});


/* ========================================
   03. MOBILE NAVIGATION
======================================== */

const mobileMenuButton =
    document.getElementById("mobile-menu-button");

const navigationLinks =
    document.getElementById("navigation-links");

if (mobileMenuButton && navigationLinks) {

    const mobileMenuIcon = mobileMenuButton.querySelector("i");

    function closeMobileNavigation() {

        navigationLinks.classList.remove("menu-open");

        mobileMenuButton.setAttribute("aria-expanded", "false");

        if (mobileMenuIcon) {
            mobileMenuIcon.classList.remove("fa-xmark");
            mobileMenuIcon.classList.add("fa-bars");
        }

    }

    mobileMenuButton.addEventListener("click", () => {

        const menuIsOpen =
            navigationLinks.classList.toggle("menu-open");

        mobileMenuButton.setAttribute(
            "aria-expanded", String(menuIsOpen)
        );

        if (mobileMenuIcon) {
            mobileMenuIcon.classList.toggle("fa-bars", !menuIsOpen);
            mobileMenuIcon.classList.toggle("fa-xmark", menuIsOpen);
        }

    });

    navigationLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", closeMobileNavigation);

    });

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            navigationLinks.classList.contains("menu-open")
        ) {
            closeMobileNavigation();
            mobileMenuButton.focus();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileNavigation();
        }

    });

}


/* ========================================
   04. GALLERY LIGHTBOX
======================================== */

const galleryPhotos =
    document.querySelectorAll(".gallery-item img");

const galleryLightbox =
    document.getElementById("gallery-lightbox");

const lightboxImage =
    document.getElementById("lightbox-image");

const lightboxCaption =
    document.getElementById("lightbox-caption");

const lightboxCounter =
    document.getElementById("lightbox-counter");

const lightboxCloseButton =
    document.getElementById("lightbox-close");

const lightboxPreviousButton =
    document.getElementById("lightbox-prev");

const lightboxNextButton =
    document.getElementById("lightbox-next");

if (
    galleryPhotos.length &&
    galleryLightbox &&
    lightboxImage &&
    lightboxCaption &&
    lightboxCounter &&
    lightboxCloseButton &&
    lightboxPreviousButton &&
    lightboxNextButton
) {

    let currentGalleryIndex = 0;
    let lastGalleryButton = null;

    function displayGalleryImage(index) {

        const selectedImage = galleryPhotos[index];

        lightboxImage.src =
            selectedImage.currentSrc || selectedImage.src;

        lightboxImage.alt = selectedImage.alt;

        lightboxCaption.textContent = selectedImage.alt;

        lightboxCounter.textContent =
            `${index + 1} / ${galleryPhotos.length}`;

    }

    function openGalleryLightbox(index) {

        currentGalleryIndex = index;

        displayGalleryImage(currentGalleryIndex);

        galleryLightbox.showModal();

        document.body.classList.add("lightbox-open");

        lightboxCloseButton.focus();

    }

    function closeGalleryLightbox() {
        galleryLightbox.close();
    }

    function showPreviousGalleryImage() {

        currentGalleryIndex =
            (currentGalleryIndex - 1 + galleryPhotos.length) %
            galleryPhotos.length;

        displayGalleryImage(currentGalleryIndex);

    }

    function showNextGalleryImage() {

        currentGalleryIndex =
            (currentGalleryIndex + 1) % galleryPhotos.length;

        displayGalleryImage(currentGalleryIndex);

    }

    galleryPhotos.forEach((photo, index) => {

        const galleryButton = document.createElement("button");

        galleryButton.type = "button";

        galleryButton.classList.add("gallery-image-button");

        galleryButton.setAttribute(
            "aria-label", `Enlarge image: ${photo.alt}`
        );

        photo.parentNode.insertBefore(galleryButton, photo);

        galleryButton.appendChild(photo);

        galleryButton.addEventListener("click", () => {

            lastGalleryButton = galleryButton;

            openGalleryLightbox(index);

        });

    });

    lightboxCloseButton.addEventListener(
        "click", closeGalleryLightbox
    );

    lightboxPreviousButton.addEventListener(
        "click", showPreviousGalleryImage
    );

    lightboxNextButton.addEventListener(
        "click", showNextGalleryImage
    );

    galleryLightbox.addEventListener("keydown", (event) => {

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            showPreviousGalleryImage();

        } else if (event.key === "ArrowRight") {

            event.preventDefault();
            showNextGalleryImage();

        }

    });

    galleryLightbox.addEventListener("click", (event) => {

        if (event.target === galleryLightbox) {
            closeGalleryLightbox();
        }

    });

    galleryLightbox.addEventListener("close", () => {

        document.body.classList.remove("lightbox-open");

        if (lastGalleryButton) {
            lastGalleryButton.focus();
        }

    });

}


/* ========================================
   05. BACK-TO-TOP BUTTON
======================================== */

const backToTopButton =
    document.getElementById("back-to-top");

if (backToTopButton) {

    function updateBackToTopButton() {

        backToTopButton.hidden = window.scrollY <= 400;

    }

    window.addEventListener(
        "scroll",
        updateBackToTopButton,
        { passive: true }
    );

    backToTopButton.addEventListener("click", () => {

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });

    });

    updateBackToTopButton();

}


/* ========================================
   06. CONTACT FORM VALIDATION
======================================== */

const contactForm =
    document.getElementById("contact-form");

const fullNameField =
    document.getElementById("full-name");

const emailField =
    document.getElementById("email");

const subjectField =
    document.getElementById("subject");

const messageField =
    document.getElementById("message");

const messageCounter =
    document.getElementById("message-counter");

const formFeedback =
    document.getElementById("form-feedback");

const nameError =
    document.getElementById("name-error");

const emailError =
    document.getElementById("email-error");

const subjectError =
    document.getElementById("subject-error");

const messageError =
    document.getElementById("message-error");

if (
    contactForm &&
    fullNameField &&
    emailField &&
    subjectField &&
    messageField &&
    messageCounter &&
    formFeedback &&
    nameError &&
    emailError &&
    subjectError &&
    messageError
) {

    /* Character Counter */

    function updateCharacterCounter() {

        const count = messageField.value.length;
        const limit = messageField.maxLength;

        messageCounter.textContent =
            `${count} / ${limit} characters`;

        messageCounter.classList.toggle(
            "near-limit", count >= limit * 0.9
        );

    }

    messageField.addEventListener(
        "input", updateCharacterCounter
    );

    updateCharacterCounter();


    /* Validation Messages */

    function showFieldError(field, errorElement, message) {

        field.classList.add("invalid");
        field.classList.remove("valid");

        field.setAttribute("aria-invalid", "true");

        errorElement.textContent = message;

        return false;

    }

    function clearFieldError(field, errorElement) {

        field.classList.remove("invalid");
        field.classList.add("valid");

        field.setAttribute("aria-invalid", "false");

        errorElement.textContent = "";

        return true;

    }


    /* Validate Full Name */

    function validateFullName() {

        if (!fullNameField.value.trim()) {

            return showFieldError(
                fullNameField,
                nameError,
                "Please enter your full name."
            );

        }

        return clearFieldError(fullNameField, nameError);

    }


    /* Validate Email */

    function validateEmail() {

        if (!emailField.value.trim()) {

            return showFieldError(
                emailField,
                emailError,
                "Please enter your email address."
            );

        }

        if (emailField.validity.typeMismatch) {

            return showFieldError(
                emailField,
                emailError,
                "Please enter a valid email address."
            );

        }

        return clearFieldError(emailField, emailError);

    }


    /* Validate Subject */

    function validateSubject() {

        const subject = subjectField.value.trim();

        if (!subject) {

            return showFieldError(
                subjectField,
                subjectError,
                "Please enter a subject."
            );

        }

        if (subject.length < 3) {

            return showFieldError(
                subjectField,
                subjectError,
                "Subject must contain at least 3 characters."
            );

        }

        return clearFieldError(subjectField, subjectError);

    }


    /* Validate Message */

    function validateMessage() {

        const message = messageField.value.trim();

        if (!message) {

            return showFieldError(
                messageField,
                messageError,
                "Please enter your message."
            );

        }

        if (message.length < 10) {

            return showFieldError(
                messageField,
                messageError,
                "Your message must contain at least 10 characters."
            );

        }

        if (messageField.value.length > 500) {

            return showFieldError(
                messageField,
                messageError,
                "Your message cannot exceed 500 characters."
            );

        }

        return clearFieldError(messageField, messageError);

    }


    /* Live Field Validation */

    const formFields = [
        { field: fullNameField, validate: validateFullName },
        { field: emailField, validate: validateEmail },
        { field: subjectField, validate: validateSubject },
        { field: messageField, validate: validateMessage }
    ];

    formFields.forEach(({ field, validate }) => {

        field.addEventListener("blur", validate);

        field.addEventListener("input", () => {

            if (field.classList.contains("invalid")) {
                validate();
            }

        });

    });


    /* Clear Previous Feedback */

    contactForm.addEventListener("input", () => {

        formFeedback.textContent = "";

        formFeedback.classList.remove("success", "error");

    });


    /* Contact Form Submission */

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const validationResults =
            formFields.map(({ validate }) => validate());

        const formIsValid =
            validationResults.every(Boolean);

        formFeedback.classList.remove("success", "error");

        if (formIsValid) {

            formFeedback.textContent =
                "Thank you! Your form passed validation. This is a demonstration, and no message has been sent.";

            formFeedback.classList.add("success");

            contactForm.reset();

            updateCharacterCounter();

            formFields.forEach(({ field }) => {

                field.classList.remove("valid", "invalid");

                field.removeAttribute("aria-invalid");

            });

        } else {

            formFeedback.textContent =
                "Please correct the highlighted fields and try again.";

            formFeedback.classList.add("error");

            const firstInvalidField =
                contactForm.querySelector(".invalid");

            if (firstInvalidField) {
                firstInvalidField.focus();
            }

        }

    });

    /* Enable Submission After Initialization */

    const submitButton =
        contactForm.querySelector('button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = false;
    }

}
