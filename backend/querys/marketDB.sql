CREATE TABLE beneficio (
    idbeneficio SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(200),
    imagen VARCHAR(500),
    ordenhome INTEGER NOT NULL,
    estado BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE categoria (
    idcategoria SERIAL PRIMARY KEY,
    codcategoria VARCHAR(8) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    mostrarenhome BOOLEAN NOT NULL DEFAULT TRUE,
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    ordenhome INTEGER,
    imagen VARCHAR(500)
);



CREATE TABLE marca (
    idmarca SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(200),
    detalles VARCHAR(1000),
    imagen VARCHAR(500),
    estado BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE subcategoria (
    idsubcategoria SERIAL PRIMARY KEY,
    categoriaid INTEGER NOT NULL
        REFERENCES categoria(idcategoria),
    codsubcategoria VARCHAR(8) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    orden INTEGER,
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    imagen VARCHAR(500)
);

select * from subcategoria

CREATE TABLE producto (
    idproducto SERIAL PRIMARY KEY,
    subcategoriaid INTEGER NOT NULL
        REFERENCES subcategoria(idsubcategoria),
    marcaid INTEGER NOT NULL
        REFERENCES marca(idmarca),
    codproducto VARCHAR(8) NOT NULL UNIQUE,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(200),
    detalles VARCHAR(500),
    precio NUMERIC(10,2) NOT NULL,
    porcentajedescuento NUMERIC(5,2),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fechaalta TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

select * from producto

CREATE TABLE imagenproducto (
    idimagen SERIAL PRIMARY KEY,
    productoid INTEGER NOT NULL
        REFERENCES producto(idproducto),
    ruta VARCHAR(500) NOT NULL,
    orden INTEGER,
    estado BOOLEAN NOT NULL DEFAULT TRUE
);

select * from imagenproducto

CREATE TABLE stock (
    idstock SERIAL PRIMARY KEY,
    productoid INTEGER NOT NULL UNIQUE
        REFERENCES producto(idproducto),
    cantidaddisponible INTEGER DEFAULT 0
);

select * from stock


CREATE TABLE seccionhome (
    idseccion SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    ordenhome INTEGER NOT NULL,
    mostrarenhome BOOLEAN NOT NULL DEFAULT TRUE,
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    grupohome VARCHAR(30) NOT NULL DEFAULT 'PRODUCTOS'
);

select * from seccionhome 