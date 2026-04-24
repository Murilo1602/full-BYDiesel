CREATE TABLE produtos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    imagem VARCHAR(255),
    preco DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(100),
    marca VARCHAR(100)
);

INSERT INTO produtos (nome, imagem, preco, categoria, marca) VALUES
('Santo Antônio Cromado', 'https://www.pickupville.com.br/wp-content/uploads/2021/03/4.jpg', 2000,00, 'Estética externa', 'Keko'),
('Estribo Lateral Personalizado', 'https://www.pickupville.com.br/wp-content/uploads/2021/03/3-1.jpg', 1500,00, 'Estética externa', 'Keko'),
('Espaçador de Roda', 'https://http2.mlstatic.com/D_NQ_NP_765037-MLB85161137076_052025-O.webp', 1500,00, 'Rodas/Estética', 'Diesel Off Road'),
('Ponteira de Escapamento Esportiva', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5ONO_xyqrA89kzK6iUQmM_fCcHGHvyEnbUzI0JIUvoxuIYcFr', 600,00, 'Estética/Performance Leve', 'Diesel Off Road'),
('Farol LED', 'https://www.dieselhead.com.br/cdn/shop/files/D_NQ_NP_988855-MLB83411822906_042025-O.webp?v=1770159981&width=713', 1000,00, 'Iluminação Estética', 'Philips'),
('Capota maritima', 'https://ekeko.vtexassets.com/arquivos/ids/166824/1.jpg?v=638962143387800000', 1500,00, 'Estética externa', 'Keko'),
('Grade Frontal Esportiva', 'https://http2.mlstatic.com/D_NQ_NP_981903-MLB74966697156_032024-O.webp', 1500,00, 'Estética frontal', 'Importada/Original'),
('Roda Off-road Aro 22', 'https://cdn.awsli.com.br/2500x2500/2679/2679159/produto/328133498/12345---2025-01-29t140634-099-0rrzo11ysv.jpg', 13000,00, 'Rodas', 'Diesel Off Road'),
('Kit Lift', 'https://ozjimny.com/cdn/shop/products/Tough_Dog_Lift_Kit_5715e900-3dc2-417c-804c-e6172f6422b4.jpg?v=1579178318', 4000,00, 'Suspensão', 'Tough Dog'),
('Pneu Mud Terrain', 'https://images.openai.com/thumbnails/url/Q7IuwXicDcnbEkJAAADQL3KJ2JhpGquhGdOFaoenhqUlWosV21f1O_1Nndfz_ZScs8FWlILiXjBe5BLPqCaTgae8wjJun8pQtoxVlGy69f9s55BbPj6r8Yho6s6PgmjHFR0vriis-7sJoHTEVb2EgdB1kfsAREaMeodYEkDudYzedXTZBdRjHswXZRJ2XNP5DXp7ZDwhtqZsSpPeJ31ITeNUDlsMxsZU51ULRPciP5G_PqM', 1700,00, 'Pneus', 'BFGoodrich'),
