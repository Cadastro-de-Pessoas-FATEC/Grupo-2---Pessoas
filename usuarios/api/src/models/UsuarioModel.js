const { sql, Conectar } = require('../config/database');

const UsuarioModel = {
    async listarTodos() {
        const cn = await Conectar();
        const resultado = await cn.request().query(`
            SELECT
                u.id_usuario,
                u.nome,
                u.email,
                u.telefone,
                e.cep,
                e.logradouro,
                e.numero,
                e.complemento,
                e.bairro,
                e.cidade,
                e.uf
            FROM dbo.USUARIO u
            INNER JOIN dbo.ENDERECO e ON u.id_usuario = e.id_usuario;
        `);
        return resultado.recordset;
    },

    async buscarPorId(id) {
        const cn = await Conectar();
        const resultado = await cn.request()
            .input('id', sql.Int, id)
            .query(`
                SELECT 
                    u.id_usuario,
                    u.nome AS nomePerfil,
                    u.email,
                    u.telefone,
                    e.cep,
                    e.logradouro AS endereco,
                    e.numero,
                    e.complemento,
                    e.bairro,
                    e.cidade,
                    e.uf AS estado
                FROM dbo.USUARIO u 
                INNER JOIN dbo.ENDERECO e ON u.id_usuario = e.id_usuario
                WHERE u.id_usuario = @id;
            `);
        return resultado.recordset[0];
    },

    async criar(dados) {
        const cn = await Conectar();
        const resultado = await cn.request()
            .input("nome", sql.VarChar(100), dados.nome)
            .input("cpf", sql.VarChar(18), dados.cpf)
            .input("dataNasc", sql.Date, dados.dataNasc)
            .input("telefone", sql.VarChar(20), dados.telefone)
            .input("email", sql.VarChar(100), dados.email)
            .input("senha", sql.VarChar(255), dados.senha)
            .input("cep", sql.VarChar(10), dados.cep)
            .input("endereco", sql.VarChar(120), dados.endereco)
            .input("numero", sql.VarChar(10), dados.numero)
            .input("bairro", sql.VarChar(60), dados.bairro)
            .input("estado", sql.Char(2), dados.estado)
            .input("cidade", sql.VarChar(60), dados.cidade)
            .input("complemento", sql.VarChar(60), dados.complemento)
            .query(`
                DECLARE @idUsuario INT;

                INSERT INTO USUARIO (nome, email, telefone, senha, cpf_cnpj, data_nasc)
                VALUES (@nome, @email, @telefone, @senha, @cpf, @dataNasc);

                SET @idUsuario = SCOPE_IDENTITY();

                INSERT INTO ENDERECO (id_usuario, cep, logradouro, numero, complemento, bairro, cidade, uf)
                OUTPUT INSERTED.*
                VALUES (@idUsuario, @cep, @endereco, @numero, @complemento, @bairro, @cidade, @estado);
            `);
        return resultado.recordset[0];
    },

    async atualizar(id, dados) {
        const cn = await Conectar();
        const resultado = await cn.request()
            .input('id', sql.Int, id)
            .input('nome', sql.VarChar(100), dados.nome)
            .input('telefone', sql.VarChar(20), dados.telefone)
            .input('cep', sql.VarChar(10), dados.cep)
            .input('endereco', sql.VarChar(120), dados.endereco)
            .input('numero', sql.VarChar(10), dados.numero)
            .input('complemento', sql.VarChar(60), dados.complemento)
            .input('bairro', sql.VarChar(60), dados.bairro)
            .input('cidade', sql.VarChar(60), dados.cidade)
            .input('estado', sql.Char(2), dados.estado)
            .query(`
                UPDATE USUARIO
                SET nome = @nome, telefone = @telefone
                WHERE id_usuario = @id;

                UPDATE ENDERECO
                SET cep = @cep, logradouro = @endereco, numero = @numero,
                    complemento = @complemento, bairro = @bairro, cidade = @cidade, uf = @estado
                WHERE id_usuario = @id;

                SELECT @@ROWCOUNT AS afetados;
            `);
        return resultado.recordset[0].afetados > 0;
    },

    async deletar(id) {
        const cn = await Conectar();
        const resultado = await cn.request()
            .input('id', sql.Int, id)
            .query(`
                DELETE FROM ENDERECO WHERE id_usuario = @id;
                DELETE FROM USUARIO WHERE id_usuario = @id;
                SELECT @@ROWCOUNT AS afetados;
            `);
        return resultado.recordset[0].afetados > 0;
    }
};

module.exports = UsuarioModel;