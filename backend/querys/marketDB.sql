CREATE EXTENSION IF NOT EXISTS unaccent;


CREATE TABLE beneficio (
    idbeneficio SERIAL PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    descripcion VARCHAR(200),
    imagen VARCHAR(500),
    ordenhome INTEGER NOT NULL,
    estado BOOLEAN NOT NULL DEFAULT TRUE
);

select * from beneficio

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

UPDATE marca
SET imagen = CASE LOWER(nombre)
    WHEN 'adidas'   THEN '/uploads/brands/adidas.png'
    WHEN 'apple'    THEN '/uploads/brands/apple.png'
    WHEN 'dell'     THEN '/uploads/brands/dell.png'
    WHEN 'hp'       THEN '/uploads/brands/hp.png'
    WHEN 'lenovo'   THEN '/uploads/brands/lenovo.png'
    WHEN 'lg'       THEN '/uploads/brands/lg.png'
    WHEN 'logitech' THEN '/uploads/brands/logitech.png'
    WHEN 'nike'     THEN '/uploads/brands/nike.png'
    WHEN 'philips'  THEN '/uploads/brands/philips.png'
    WHEN 'puma'     THEN '/uploads/brands/puma.png'
    WHEN 'samsung'  THEN '/uploads/brands/samsung.png'
    WHEN 'sony'     THEN '/uploads/brands/sony.png'
    WHEN 'xiaomi'   THEN '/uploads/brands/xiaomi.png'
END
WHERE LOWER(nombre) IN (
    'adidas',
    'apple',
    'dell',
    'hp',
    'lenovo',
    'lg',
    'logitech',
    'nike',
    'philips',
    'puma',
    'samsung',
    'sony',
    'xiaomi'
);

SELECT nombre, imagen
FROM marca
ORDER BY nombre ASC;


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
    s.nombre AS subcategoria,
    c.nombre AS categoria
FROM subcategoria s
INNER JOIN categoria c
    ON s.categoriaid = c.idcategoria
ORDER BY c.nombre, s.nombre;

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
	modelo VARCHAR(100) NULL,
    precio NUMERIC(10,2) NOT NULL,
    porcentajedescuento NUMERIC(5,2),
    estado BOOLEAN NOT NULL DEFAULT TRUE,
    fechaalta TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE atributo (
    id_atributo SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    tipo_dato VARCHAR(20) NOT NULL
);



INSERT INTO atributo (nombre, tipo_dato) VALUES

-- Características generales
('Color', 'texto'),
('Material', 'texto'),
('Peso', 'decimal'),
('Alto', 'decimal'),
('Ancho', 'decimal'),
('Largo', 'decimal'),
('Profundidad', 'decimal'),
('Diámetro', 'decimal'),
('Tamaño', 'texto'),
('Forma', 'texto'),

-- Dimensiones y capacidad
('Capacidad', 'decimal'),
('Volumen', 'decimal'),
('Espesor', 'decimal'),
('Longitud', 'decimal'),
('Superficie', 'decimal'),

-- Información comercial y presentación
('Contenido neto', 'texto'),
('Unidades por paquete', 'numero'),
('Cantidad por envase', 'numero'),
('Presentación', 'texto'),
('Origen', 'texto'),
('Garantía', 'texto'),

-- Indumentaria y accesorios
('Género', 'texto'),
('Talle', 'texto'),
('Edad recomendada', 'texto'),
('Estilo', 'texto'),
('Temporada', 'texto'),

-- Electrónica y tecnología
('Conectividad', 'texto'),
('Compatibilidad', 'texto'),
('Alimentación', 'texto'),
('Potencia', 'decimal'),
('Voltaje', 'decimal'),
('Frecuencia', 'decimal'),
('Resolución', 'texto'),

-- Características adicionales
('Acabado', 'texto'),
('Textura', 'texto'),
('Tipo de uso', 'texto'),
('Resistencia al agua', 'booleano'),
('Impermeable', 'booleano'),
('Recargable', 'booleano'),
('Incluye accesorios', 'booleano')
ON CONFLICT (nombre) DO NOTHING;




CREATE TABLE producto_atributo (
    id_producto_atributo SERIAL PRIMARY KEY,
    id_producto INT NOT NULL,
    id_atributo INT NULL,
    nombre VARCHAR(100) NOT NULL,
    valor TEXT NOT NULL,

    CONSTRAINT fk_producto_atributo_producto
        FOREIGN KEY (id_producto)
        REFERENCES producto(idproducto),

    CONSTRAINT fk_producto_atributo_atributo
        FOREIGN KEY (id_atributo)
        REFERENCES atributo(id_atributo)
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





BEGIN;

-- ==========================================
-- MARKETYA - CARGA INICIAL DE 15 PRODUCTOS
-- ==========================================

-- Verificar que existan las marcas necesarias.
DO $$
BEGIN
    IF EXISTS (
        SELECT nombre
        FROM (VALUES
            ('JBL'), ('Samsung'), ('Philips'),
            ('Novohome'), ('Adidas'), ('Nike'),
            ('Garnier')
        ) AS requeridas(nombre)
        WHERE NOT EXISTS (
            SELECT 1
            FROM marca m
            WHERE LOWER(m.nombre) = LOWER(requeridas.nombre)
        )
    ) THEN
        RAISE EXCEPTION
        'Falta alguna marca requerida. Revisar la tabla marca.';
    END IF;

    IF EXISTS (
        SELECT nombre
        FROM (VALUES
            ('Auriculares'), ('Parlantes'), ('Monitores'),
            ('Cocina'), ('Iluminación'), ('Calzado'),
            ('Fútbol'), ('Cuidado facial'), ('Cuidado capilar')
        ) AS requeridas(nombre)
        WHERE NOT EXISTS (
            SELECT 1
            FROM subcategoria s
            WHERE LOWER(s.nombre) = LOWER(requeridas.nombre)
        )
    ) THEN
        RAISE EXCEPTION
        'Falta alguna subcategoría requerida.';
    END IF;
END $$;

WITH datos AS (

    VALUES

    -- ELECTRÓNICA

    ('PRO00001', 'Auriculares JBL Wave Beam 2 TWS',
     'Auriculares inalámbricos JBL con Bluetooth.',
     'Diseño in-ear, conexión Bluetooth y estuche de carga.',
     94939.00, 39.00, 'Auriculares', 'JBL', 12),

    ('PRO00002', 'Monitor Samsung S3 24 pulgadas',
     'Monitor Samsung de 24 pulgadas para uso diario y gaming.',
     'Resolución Full HD, panel IPS y frecuencia de 100 Hz.',
     170999.00, 31.00, 'Monitores', 'Samsung', 8),

    ('PRO00003', 'Parlante JBL Boombox 3',
     'Parlante portátil JBL con sonido potente.',
     'Conectividad Bluetooth, resistencia IP67 y batería de larga duración.',
     785699.00, 44.00, 'Parlantes', 'JBL', 5),

    -- HOGAR

    ('PRO00004', 'Freidora de aire Novohome 8.5 L',
     'Freidora de aire digital para preparar diferentes comidas.',
     'Capacidad de 8.5 litros, panel táctil y 12 funciones.',
     99999.00, 50.00, 'Cocina', 'Novohome', 10),

    ('PRO00005', 'Freidora de aire Philips HD9255/30',
     'Freidora de aire Philips Serie 5000.',
     'Tecnología Rapid Air para cocinar con menos aceite.',
     217509.00, 0.00, 'Cocina', 'Philips', 6),

    ('PRO00006', 'Lámpara LED Philips 14W E27',
     'Lámpara LED Philips de bajo consumo.',
     'Potencia de 14W, luz fría y rosca E27.',
     3442.40, 0.00, 'Iluminación', 'Philips', 15),

    -- INDUMENTARIA

    ('PRO00007', 'Zapatillas Adidas VL Court 3.0',
     'Zapatillas Adidas de estilo urbano.',
     'Diseño casual para uso cotidiano. Modelo VL Court 3.0.',
     129999.00, 0.00, 'Calzado', 'Adidas', 9),

    ('PRO00008', 'Zapatillas Adidas Run 76/26',
     'Zapatillas Adidas de estilo deportivo.',
     'Modelo Run 76/26 para uso diario.',
     82104.00, 36.00, 'Calzado', 'Adidas', 11),

    ('PRO00009', 'Zapatillas Adidas Lite Racer 4.0',
     'Zapatillas Adidas livianas de diseño deportivo.',
     'Modelo Lite Racer 4.0 para uso cotidiano.',
     99999.00, 0.00, 'Calzado', 'Adidas', 7),

    -- DEPORTES

    ('PRO00010', 'Botines Nike Tiempo Legend 10 Club',
     'Botines Nike para fútbol.',
     'Modelo Tiempo Legend 10 Club para césped natural.',
     71999.00, 40.00, 'Fútbol', 'Nike', 10),

    ('PRO00011', 'Botines Nike Mercurial Vapor 16 Club',
     'Botines Nike de diseño deportivo.',
     'Modelo Mercurial Vapor 16 Club para fútbol.',
     96599.00, 31.00, 'Fútbol', 'Nike', 8),

    ('PRO00012', 'Pelota Adidas Fútbol AFA26',
     'Pelota Adidas para fútbol.',
     'Modelo AFA26, tamaño 4.',
     79999.00, 0.00, 'Fútbol', 'Adidas', 12),

    -- BELLEZA

    ('PRO00013', 'Hidratante Garnier Toque Seco',
     'Crema hidratante facial antiimperfecciones.',
     'Con ácido salicílico. Presentación de 85 ml.',
     17610.00, 23.00, 'Cuidado facial', 'Garnier', 15),

    ('PRO00014', 'Kit Garnier Fructis Probióticos',
     'Kit de cuidado capilar Garnier.',
     'Incluye shampoo, acondicionador y crema.',
     16182.00, 40.00, 'Cuidado capilar', 'Garnier', 10),

    ('PRO00015', 'Gel Limpiador Garnier Antiimperfecciones',
     'Gel limpiador facial Garnier.',
     'Con ácido salicílico. Presentación de 250 ml.',
     23402.00, 6.00, 'Cuidado facial', 'Garnier', 9)

),

insertados AS (

    INSERT INTO producto (
        codproducto,
        subcategoriaid,
        marcaid,
        nombre,
        descripcion,
        detalles,
        precio,
        porcentajedescuento,
        estado
    )

    SELECT
        d.column1,
        s.idsubcategoria,
        m.idmarca,
        d.column2,
        d.column3,
        d.column4,
        d.column5,
        d.column6,
        TRUE

    FROM datos d

    INNER JOIN subcategoria s
        ON LOWER(s.nombre) = LOWER(d.column7)

    INNER JOIN marca m
        ON LOWER(m.nombre) = LOWER(d.column8)

    RETURNING idproducto, codproducto

)

INSERT INTO stock (
    productoid,
    cantidaddisponible
)

SELECT
    i.idproducto,
    d.column9

FROM insertados i

INNER JOIN datos d
    ON d.column1 = i.codproducto;

COMMIT;


SELECT
    p.idproducto,
    p.codproducto,
    p.nombre,
    c.nombre AS categoria,
    s.nombre AS subcategoria,
    m.nombre AS marca,
    p.precio,
    p.porcentajedescuento,
    st.cantidaddisponible AS stock
FROM producto p
INNER JOIN subcategoria s
    ON p.subcategoriaid = s.idsubcategoria
INNER JOIN categoria c
    ON s.categoriaid = c.idcategoria
INNER JOIN marca m
    ON p.marcaid = m.idmarca
INNER JOIN stock st
    ON p.idproducto = st.productoid
ORDER BY p.idproducto;