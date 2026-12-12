
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Georgia', serif;
    scroll-behavior: smooth;
}

body {
    background: #fffaf5;
    color: #3d2929;
}

/* Navbar */
header {
    background: #fff;
    padding: 20px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
    box-shadow: 0 2px 10px #00000010;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo {
    font-size: 30px;
    color: #773c4c;
}

.logo span {
    color: #c89b55;
}

.nav-links {
    display: flex;
    gap: 30px;
    list-style: none;
}

.nav-links a {
    text-decoration: none;
    color: #3d2929;
    font-size: 16px;
}

.nav-links a:hover {
    color: #bd7890;
}

.cart {
    font-weight: bold;
}

/* Hero */
.hero {
    min-height: 550px;
    display: flex;
    align-items: center;
    padding: 60px 10%;
    background:
    linear-gradient(90deg, #fffaf5 25%, #fffaf5bb 60%, transparent),
    url("https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1600")
    center/cover;
}

.hero-content {
    max-width: 500px;
}

.tagline {
    color: #b17a54;
    letter-spacing: 4px;
    font-size: 13px;
    margin-bottom: 15px;
    font-weight: bold;
}

.hero h1 {
    font-size: 55px;
    margin-bottom: 20px;
    color: #663b46;
}

.hero p {
    line-height: 1.8;
    margin-bottom: 25px;
}

.btn {
    display: inline-block;
    background: #874c60;
    color: white;
    text-decoration: none;
    padding: 14px 28px;
    border-radius: 4px;
}

.btn:hover {
    background: #bd7890;
}

/* About */
.about {
    padding: 90px 15%;
    text-align: center;
}

.about h2, .collection h2, .contact h2 {
    font-size: 35px;
    margin-bottom: 20px;
    color: #773c4c;
}

.about p:last-child {
    line-height: 1.9;
}

/* Collection */
.collection {
    padding: 70px 8%;
    text-align: center;
    background: #f8eee9;
}

#search {
    width: 300px;
    padding: 13px;
    margin: 20px;
    border: 1px solid #d7b9b0;
    border-radius: 5px;
    outline: none;
}

.products {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 25px;
    margin-top: 35px;
}

.product-card {
    background: white;
    padding: 15px;
    border-radius: 8px;
    transition: 0.3s;
}

.product-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 8px 20px #00000015;
}

.product-card img {
    width: 100%;
    height: 230px;
    object-fit: cover;
    border-radius: 5px;
}

.product-card h3 {
    margin: 15px 0 10px;
}

.product-card p {
    color: #a46b42;
    font-weight: bold;
    margin-bottom: 15px;
}

.product-card button {
    background: #874c60;
    color: white;
    border: none;
    padding: 12px 20px;
    cursor: pointer;
    border-radius: 4px;
}

.product-card button:hover {
    background: #bd7890;
}

/* Contact */
.contact {
    text-align: center;
    padding: 80px 20px;
}

.contact p {
    margin-bottom: 25px;
}

/* Footer */
footer {
    background: #663b46;
    color: white;
    text-align: center;
    padding: 30px;
    line-height: 2;
}

/* Responsive */
@media (max-width: 900px) {
    .products {
        grid-template-columns: repeat(2, 1fr);
    }

    .hero h1 {
        font-size: 40px;
    }
}

@media (max-width: 600px) {
    .navbar {
        flex-direction: column;
        gap: 15px;
    }

    .nav-links {
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
    }

    .products {
        grid-template-columns: 1fr;
    }

    .hero {
        min-height: 450px;
        background-position: center;
    }

    .hero h1 {
        font-size: 35px;
    }

    #search {
        width: 90%;
    }
}
