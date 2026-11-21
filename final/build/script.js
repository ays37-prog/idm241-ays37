/* MASTER LIST OF ALL SIX PRODUCTS */

const products = {

    "spoons": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/spoons.png"
    },

    "cat-bowls": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/cat-bowls.png"
    },

    "grass-dog": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/grass-dog.png"
    },

    "light-dog": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/light-dog.png"
    },

    "table": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/table.png"
    },

    "cat-mugs": {
        name: "PRODUCT NAME",
        description: "Add your product description here.",
        image: "images/cat-mugs.png"
    }

};



/* LOADS SAVED FAVORITES FROM THE BROWSER */

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];



/* LOADS SAVED CART ITEMS FROM THE BROWSER */

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];



/* SAVES THE CURRENT FAVORITES LIST */

function saveFavorites() {

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

}



/* SAVES THE CURRENT CART LIST */

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}



/* UPDATES BOTH NUMBERS IN THE NAVIGATION */

function updateNavCounters() {

    const favoritesCount =
        document.querySelector("#favoritesCount");

    const cartCount =
        document.querySelector("#cartCount");


    if (favoritesCount) {

        favoritesCount.textContent =
            favorites.length;

    }


    if (cartCount) {

        cartCount.textContent =
            cart.length;

    }

}



/* UPDATES COUNTERS WHEN ANY PAGE FIRST LOADS */

updateNavCounters();



/* CREATES A PRODUCT CARD FOR FAVORITES.HTML OR CART.HTML */

function createSavedProductCard(productId) {

    const product =
        products[productId];


    /* STOPS IF PRODUCT DOES NOT EXIST */

    if (!product) {
        return "";
    }



    /* CHECKS SAVED PRODUCT STATES */

    const productIsFavorite =
        favorites.includes(productId);

    const productIsInCart =
        cart.includes(productId);



    /* CHOOSES CORRECT HEART STATE */

    const favoriteButtonClass =
        productIsFavorite
            ? "favorite-toggle is-favorite"
            : "favorite-toggle";



    /* CHOOSES CORRECT BAG STATE */

    const bagButtonClass =
        productIsInCart
            ? "bag-button in-cart"
            : "bag-button";



    /* CREATES THE PRODUCT CARD */

    return `

        <article
            class="product-card saved-product-card"
            data-product-id="${productId}"
        >


            <!-- FAVORITE BUTTON -->

            <button
                class="${favoriteButtonClass}"
                type="button"
                aria-label="Favorite ${product.name}"
                aria-pressed="${productIsFavorite}"
            >


                <!-- NORMAL HEART -->

                <svg
                    class="product-heart"
                    viewBox="0 0 100 90"
                    aria-hidden="true"
                >

                    <path
                        d="M50 82
                           C44 76 12 55 7 32
                           C3 13 16 4 30 5
                           C40 5 47 11 50 18
                           C53 11 60 5 70 5
                           C84 4 97 13 93 32
                           C88 55 56 76 50 82Z"
                    />

                </svg>



                <!-- BROKEN HEART -->

                <svg
                    class="broken-heart"
                    viewBox="0 0 120 100"
                    aria-hidden="true"
                >

                    <path
                        class="broken-left"
                        d="M58 90
                           C47 80 14 59 9 34
                           C5 15 18 5 33 6
                           C45 6 53 14 59 24
                           L51 38
                           L59 49
                           L50 61
                           L58 90Z"
                    />


                    <path
                        class="broken-right"
                        d="M62 90
                           L70 61
                           L61 49
                           L69 38
                           L61 24
                           C67 14 75 6 87 6
                           C102 5 115 15 111 34
                           C106 59 73 80 62 90Z"
                    />

                </svg>

            </button>



            <!-- PRODUCT IMAGE -->

            <div class="product-image-area">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="product-image"
                >

            </div>



            <!-- PRODUCT INFORMATION -->

            <div class="product-info">

                <h2>
                    ${product.name}
                </h2>

                <p>
                    ${product.description}
                </p>

            </div>



            <!-- ADD OR REMOVE FROM BAG BUTTON -->

            <button
                class="${bagButtonClass}"
                type="button"
                aria-pressed="${productIsInCart}"
            >

                <span class="bag-button-layer add-layer">

                    <span class="button-arrow">
                        →
                    </span>

                    <span>
                        Add to Bag
                    </span>

                </span>


                <span class="bag-button-layer remove-layer">

                    <span class="button-arrow">
                        →
                    </span>

                    <span>
                        Remove from Bag
                    </span>

                </span>

            </button>

        </article>

    `;

}



/* BUILDS THE FAVORITES PAGE */

function buildFavoritesPage() {

    const favoritesGrid =
        document.querySelector("#favoritesGrid");

    const favoritesEmpty =
        document.querySelector("#favoritesEmpty");


    /* STOPS IF WE ARE NOT ON FAVORITES.HTML */

    if (!favoritesGrid) {
        return;
    }



    /* CLEARS OLD CONTENT */

    favoritesGrid.innerHTML = "";



    /* SHOWS EMPTY MESSAGE */

    if (favorites.length === 0) {

        if (favoritesEmpty) {

            favoritesEmpty.style.display =
                "block";

        }

        return;

    }



    /* HIDES EMPTY MESSAGE */

    if (favoritesEmpty) {

        favoritesEmpty.style.display =
            "none";

    }



    /* CREATES EVERY FAVORITED CARD */

    favorites.forEach(function (productId) {

        favoritesGrid.insertAdjacentHTML(
            "beforeend",
            createSavedProductCard(productId)
        );

    });



    /* ACTIVATES ALL NEWLY CREATED CARDS */

    activateAllProductCards();

}



/* BUILDS THE CART PAGE */

function buildCartPage() {

    const cartGrid =
        document.querySelector("#cartGrid");

    const cartEmpty =
        document.querySelector("#cartEmpty");


    /* STOPS IF WE ARE NOT ON CART.HTML */

    if (!cartGrid) {
        return;
    }



    /* CLEARS OLD CONTENT */

    cartGrid.innerHTML = "";



    /* SHOWS EMPTY MESSAGE */

    if (cart.length === 0) {

        if (cartEmpty) {

            cartEmpty.style.display =
                "block";

        }

        return;

    }



    /* HIDES EMPTY MESSAGE */

    if (cartEmpty) {

        cartEmpty.style.display =
            "none";

    }



    /* CREATES EVERY CART CARD */

    cart.forEach(function (productId) {

        cartGrid.insertAdjacentHTML(
            "beforeend",
            createSavedProductCard(productId)
        );

    });



    /* ACTIVATES ALL NEWLY CREATED CARDS */

    activateAllProductCards();

}



/* ACTIVATES ONE PRODUCT CARD */

function activateProductCard(card) {


    /* PREVENTS SAME CARD FROM BEING ACTIVATED TWICE */

    if (card.dataset.activated === "true") {
        return;
    }


    card.dataset.activated =
        "true";



    /* GETS UNIQUE PRODUCT ID */

    const productId =
        card.dataset.productId;



    /* FINDS BUTTONS INSIDE THIS CARD */

    const favoriteButton =
        card.querySelector(".favorite-toggle");

    const bagButton =
        card.querySelector(".bag-button");



    /* STOPS IF CARD IS MISSING ITS BUTTONS */

    if (!favoriteButton || !bagButton) {
        return;
    }



    /* GETS CURRENT SAVED STATES */

    let isFavorite =
        favorites.includes(productId);

    let isInCart =
        cart.includes(productId);

    let isBreaking =
        false;



    /* RESTORES HEART APPEARANCE */

    if (isFavorite) {

        favoriteButton.classList.add(
            "is-favorite"
        );

        favoriteButton.setAttribute(
            "aria-pressed",
            "true"
        );

    }

    else {

        favoriteButton.classList.remove(
            "is-favorite"
        );

        favoriteButton.setAttribute(
            "aria-pressed",
            "false"
        );

    }



    /* RESTORES BAG BUTTON APPEARANCE */

    if (isInCart) {

        bagButton.classList.add(
            "in-cart"
        );

        bagButton.setAttribute(
            "aria-pressed",
            "true"
        );

    }

    else {

        bagButton.classList.remove(
            "in-cart"
        );

        bagButton.setAttribute(
            "aria-pressed",
            "false"
        );

    }



    /* FAVORITE BUTTON CLICK */

    favoriteButton.addEventListener(
        "click",
        function () {


            /* STOPS CLICKING DURING HEARTBREAK */

            if (isBreaking) {
                return;
            }



            /* FAVORITES PRODUCT */

            if (!isFavorite) {

                isFavorite = true;



                /* FILLS HEART BLUE */

                favoriteButton.classList.add(
                    "is-favorite"
                );



                /* RESTARTS POP ANIMATION */

                favoriteButton.classList.remove(
                    "favorite-pop"
                );

                void favoriteButton.offsetWidth;

                favoriteButton.classList.add(
                    "favorite-pop"
                );



                favoriteButton.setAttribute(
                    "aria-pressed",
                    "true"
                );



                /* ADDS PRODUCT TO FAVORITES */

                if (!favorites.includes(productId)) {

                    favorites.push(productId);

                }



                /* SAVES FAVORITES */

                saveFavorites();



                /* UPDATES NAV COUNTER */

                updateNavCounters();



                /* REMOVES POP CLASS */

                setTimeout(function () {

                    favoriteButton.classList.remove(
                        "favorite-pop"
                    );

                }, 550);

            }



            /* UNFAVORITES PRODUCT */

            else {

                isBreaking = true;



                /* REMOVES FILLED HEART */

                favoriteButton.classList.remove(
                    "is-favorite"
                );



                /* STARTS HEARTBREAK */

                favoriteButton.classList.add(
                    "is-breaking"
                );



                /* REMOVES PRODUCT FROM FAVORITES */

                favorites =
                    favorites.filter(function (id) {

                        return id !== productId;

                    });



                /* SAVES NEW FAVORITES */

                saveFavorites();



                /* UPDATES NAV COUNTER */

                updateNavCounters();



                favoriteButton.setAttribute(
                    "aria-pressed",
                    "false"
                );



                /* WAITS FOR HEARTBREAK TO FINISH */

                setTimeout(function () {

                    favoriteButton.classList.remove(
                        "is-breaking"
                    );

                    isFavorite = false;

                    isBreaking = false;



                    /*
                    IF USER IS CURRENTLY ON FAVORITES.HTML,
                    REMOVE THIS CARD AFTER THE ANIMATION
                    */

                    if (
                        document.querySelector(
                            "#favoritesGrid"
                        )
                    ) {

                        card.remove();

                        updateFavoritesEmptyMessage();

                    }

                }, 1000);

            }

        }
    );



    /* BAG BUTTON CLICK */

    bagButton.addEventListener(
        "click",
        function () {


            /* ADDS PRODUCT TO BAG */

            if (!isInCart) {

                isInCart = true;



                /* CHANGES BUTTON TO REMOVE STATE */

                bagButton.classList.add(
                    "in-cart"
                );



                bagButton.setAttribute(
                    "aria-pressed",
                    "true"
                );



                /* ADDS PRODUCT TO CART */

                if (!cart.includes(productId)) {

                    cart.push(productId);

                }



                /* SAVES CART */

                saveCart();



                /* UPDATES NAV COUNTER */

                updateNavCounters();

            }



            /* REMOVES PRODUCT FROM BAG */

            else {

                isInCart = false;



                /*
                IF WE ARE ON CART.HTML,
                LET THE BUTTON WIPE BACK FIRST
                */

                const onCartPage =
                    document.querySelector(
                        "#cartGrid"
                    );



                /* RETURNS BUTTON TO ADD STATE */

                bagButton.classList.remove(
                    "in-cart"
                );



                bagButton.setAttribute(
                    "aria-pressed",
                    "false"
                );



                /* REMOVES PRODUCT FROM CART */

                cart =
                    cart.filter(function (id) {

                        return id !== productId;

                    });



                /* SAVES CART */

                saveCart();



                /* UPDATES NAV COUNTER */

                updateNavCounters();



                /*
                IF USER IS ON CART PAGE,
                REMOVE CARD AFTER BUTTON TRANSITION
                */

                if (onCartPage) {

                    setTimeout(function () {

                        card.remove();

                        updateCartEmptyMessage();

                    }, 450);

                }

            }

        }
    );

}



/* ACTIVATES EVERY PRODUCT CARD CURRENTLY ON THE PAGE */

function activateAllProductCards() {

    const cards =
        document.querySelectorAll(
            ".product-card"
        );


    cards.forEach(function (card) {

        activateProductCard(card);

    });

}



/* SHOWS EMPTY FAVORITES MESSAGE WHEN LAST FAVORITE IS REMOVED */

function updateFavoritesEmptyMessage() {

    const favoritesEmpty =
        document.querySelector(
            "#favoritesEmpty"
        );


    if (!favoritesEmpty) {
        return;
    }


    if (favorites.length === 0) {

        favoritesEmpty.style.display =
            "block";

    }

    else {

        favoritesEmpty.style.display =
            "none";

    }

}



/* SHOWS EMPTY CART MESSAGE WHEN LAST CART ITEM IS REMOVED */

function updateCartEmptyMessage() {

    const cartEmpty =
        document.querySelector(
            "#cartEmpty"
        );


    if (!cartEmpty) {
        return;
    }


    if (cart.length === 0) {

        cartEmpty.style.display =
            "block";

    }

    else {

        cartEmpty.style.display =
            "none";

    }

}



/* ACTIVATES THE SIX EXISTING CARDS ON INDEX.HTML */

activateAllProductCards();



/* BUILDS FAVORITES.HTML IF THAT IS THE CURRENT PAGE */

buildFavoritesPage();



/* BUILDS CART.HTML IF THAT IS THE CURRENT PAGE */

buildCartPage();



/* FINDS FAVORITES AND MY BAG NAVIGATION LINKS */

const navPageButtons =
    document.querySelectorAll(
        ".nav-page-button"
    );



/* ADDS THE NAVIGATION ICON BOUNCE BEFORE CHANGING PAGE */

navPageButtons.forEach(function (navButton) {

    navButton.addEventListener(
        "click",
        function (event) {


            /* STOPS PAGE FROM CHANGING IMMEDIATELY */

            event.preventDefault();



            /* FINDS THE PAGE TO OPEN */

            const destination =
                navButton.getAttribute(
                    "href"
                );



            /* STARTS NAV ICON BOUNCE */

            navButton.classList.add(
                "nav-clicked"
            );



            /* OPENS PAGE AFTER BOUNCE */

            setTimeout(function () {

                window.location.href =
                    destination;

            }, 450);

        }
    );

});