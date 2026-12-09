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
select * from categoria

CREATE TABLE marca (
    idmarca SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion VARCHAR(200),
    detalles VARCHAR(1000),
    imagen VARCHAR(500),
    estado BOOLEAN NOT NULL DEFAULT TRUE
);

select * from marca

SELECT *
FROM marca
ORDER BY idmarca;

INSERT INTO marca
(nombre, descripcion, detalles, imagen, estado)
VALUES
('HP', 'Marca de computadoras y tecnología.', NULL, NULL, TRUE),
('Samsung', 'Marca de electrónica y tecnología.', NULL, NULL, TRUE),
('Logitech', 'Marca de periféricos y accesorios.', NULL, NULL, TRUE),
('Sony', 'Marca de electrónica y entretenimiento.', NULL, NULL, TRUE),
('LG', 'Marca de electrónica y electrodomésticos.', NULL, NULL, TRUE),
('Philips', 'Marca de electrónica y productos para el hogar.', NULL, NULL, TRUE),
('Adidas', 'Marca de indumentaria y artículos deportivos.', NULL, NULL, TRUE),
('Nike', 'Marca de indumentaria y artículos deportivos.', NULL, NULL, TRUE),
('Puma', 'Marca de indumentaria y artículos deportivos.', NULL, NULL, TRUE),
('Lenovo', 'Marca de computadoras y tecnología.', NULL, NULL, TRUE),
('Dell', 'Marca de computadoras y tecnología.', NULL, NULL, TRUE),
('Apple', 'Marca de tecnología y dispositivos electrónicos.', NULL, NULL, TRUE),
('Xiaomi', 'Marca de tecnología y electrónica.', NULL, NULL, TRUE),
('Razer', 'Marca de periféricos y accesorios gaming.', NULL, NULL, TRUE),
('Garnier', 'Marca de productos de cuidado personal.', NULL, NULL, TRUE);

INSERT INTO marca (nombre, estado)
VALUES
('JBL', TRUE),
('Edifier', TRUE),
('Atma', TRUE),
('Novohome', TRUE),
('Acer', TRUE),
('Asus', TRUE)
ON CONFLICT (nombre) DO NOTHING;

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

SELECT
    s.idsubcategoria,
    s.codsubcategoria,
    s.nombre AS subcategoria,
    c.nombre AS categoria
FROM subcategoria s
INNER JOIN categoria c
    ON c.idcategoria = s.categoriaid
ORDER BY c.idcategoria, s.orden;

INSERT INTO subcategoria
(categoriaid, codsubcategoria, nombre, orden, estado, imagen)
VALUES
-- ELECTRÓNICA (ID 1)
(1, 'SUB00001', 'Auriculares', 1, TRUE, NULL),
(1, 'SUB00002', 'Parlantes', 2, TRUE, NULL),
(1, 'SUB00003', 'Televisores', 3, TRUE, NULL),
(1, 'SUB00004', 'Monitores', 4, TRUE, NULL),
(1, 'SUB00005', 'Consolas', 5, TRUE, NULL),

-- HOGAR (ID 2)
(2, 'SUB00006', 'Cocina', 1, TRUE, NULL),
(2, 'SUB00007', 'Decoración', 2, TRUE, NULL),
(2, 'SUB00008', 'Iluminación', 3, TRUE, NULL),
(2, 'SUB00009', 'Organización', 4, TRUE, NULL),
(2, 'SUB00010', 'Limpieza', 5, TRUE, NULL),

-- INDUMENTARIA (ID 3)
(3, 'SUB00011', 'Remeras', 1, TRUE, NULL),
(3, 'SUB00012', 'Pantalones', 2, TRUE, NULL),
(3, 'SUB00013', 'Calzado', 3, TRUE, NULL),
(3, 'SUB00014', 'Camperas', 4, TRUE, NULL),
(3, 'SUB00015', 'Accesorios de moda', 5, TRUE, NULL),

-- DEPORTES (ID 4)
(4, 'SUB00016', 'Fútbol', 1, TRUE, NULL),
(4, 'SUB00017', 'Fitness', 2, TRUE, NULL),
(4, 'SUB00018', 'Ciclismo', 3, TRUE, NULL),
(4, 'SUB00019', 'Camping', 4, TRUE, NULL),
(4, 'SUB00020', 'Natación', 5, TRUE, NULL),

-- BELLEZA (ID 5)
(5, 'SUB00021', 'Cuidado facial', 1, TRUE, NULL),
(5, 'SUB00022', 'Cuidado capilar', 2, TRUE, NULL),
(5, 'SUB00023', 'Maquillaje', 3, TRUE, NULL),
(5, 'SUB00024', 'Perfumería', 4, TRUE, NULL),
(5, 'SUB00025', 'Cuidado corporal', 5, TRUE, NULL);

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




SELECT
    s.idsubcategoria,
    s.nombre AS subcategoria,
    c.nombre AS categoria
FROM subcategoria s
JOIN categoria c ON c.idcategoria = s.categoriaid
ORDER BY c.idcategoria, s.orden;

SELECT idmarca, nombre
FROM marca
ORDER BY nombre;