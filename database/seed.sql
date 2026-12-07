-- ConectaDoa · dados de exemplo
-- Rodar depois do schema.sql. A ordem segue as chaves estrangeiras.

SET NAMES utf8mb4;
USE conectadoa;

-- Usuário de demonstração
-- e-mail: voluntario@exemplo.com senha: conectadoa123
-- O banco guarda só o hash bcrypt da senha, nunca a senha.
INSERT INTO usuario (nome, email, senha_hash) VALUES
  ('Voluntário Demo', 'voluntario@exemplo.com',
   '$2b$10$.fpEintN0TaHZEpSlMJXa.VMU7FMbEs/Pg8deFdxz1Ou3ml4cTdnK');

INSERT INTO categoria (nome) VALUES ('Alimento'), ('Higiene'), ('Vestuário');

INSERT INTO item (id_categoria, nome, unidade) VALUES
  (1, 'Arroz 5 kg', 'pacote'),
  (1, 'Feijão 1 kg', 'pacote'),
  (1, 'Óleo de soja 900 ml', 'garrafa'),
  (1, 'Leite em pó 400 g', 'lata'),
  (1, 'Macarrão 500 g', 'pacote'),
  (2, 'Sabonete', 'unidade'),
  (2, 'Creme dental', 'unidade'),
  (2, 'Fralda infantil', 'pacote'),
  (2, 'Absorvente', 'pacote'),
  (3, 'Agasalho', 'peça'),
  (3, 'Calça', 'peça'),
  (3, 'Cobertor', 'unidade');

INSERT INTO doador (nome, email, telefone) VALUES
  ('Ana Souza', 'ana.souza@exemplo.com', '(11) 98765-4321'),
  ('Carlos Lima', 'carlos.lima@exemplo.com', NULL),
  ('Escola Estadual Monte Azul', 'contato@monteazul.exemplo.com', '(11) 3344-5566'),
  ('Mariana Costa', NULL, '(11) 91234-5678');

INSERT INTO doacao (id_doador, data_doacao, observacao) VALUES
  (1, '2026-10-05', NULL),
  (3, '2026-10-15', 'Arrecadação da festa junina da escola'),
  (2, '2026-10-22', NULL);

INSERT INTO doacao_item (id_doacao, id_item, quantidade) VALUES
  (1, 1, 2),
  (1, 2, 3),
  (2, 1, 10),
  (2, 4, 6),
  (2, 7, 12),
  (3, 10, 4),
  (3, 12, 2);
